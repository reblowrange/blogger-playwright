import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { BloggerUIWorld } from '../support/world.js';
import { config } from '../../support/config.js';
import { request } from '@playwright/test';

const generateUsername = () => `ui_user_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;

Given('I am on the registration page', async function (this: BloggerUIWorld) {
  await this.navigateTo('/get-in');
  // Click on register tab/link if needed
  const registerLink = this.page.locator('a[href*="register"], button:has-text("Sign Up"), a:has-text("Sign Up"), a:has-text("Register")');
  if (await registerLink.isVisible()) {
    await registerLink.first().click();
    await this.page.waitForURL('**/register**');
  }
});

Given('I am on the login page', async function (this: BloggerUIWorld) {
  await this.navigateTo('/get-in');
});

Given('a registered user exists', async function (this: BloggerUIWorld) {
  const username = generateUsername();
  this.testUser = {
    firstName: 'UITest',
    lastName: 'User',
    email: `${username}@test.com`,
    username,
    password: 'Test@1234',
  };

  // Register via API for speed
  const apiContext = await request.newContext({ baseURL: config.baseURL });
  const res = await apiContext.post(config.endpoints.signUp, {
    data: { ...this.testUser, roles: 'ROLE_BLOGGER' },
  });
  const body = await res.json();
  if (body.access_token) {
    this.accessToken = body.access_token;
  }
  await apiContext.dispose();
});

Given('I am logged in', async function (this: BloggerUIWorld) {
  if (!this.testUser.username) {
    const username = generateUsername();
    this.testUser = {
      firstName: 'UITest',
      lastName: 'User',
      email: `${username}@test.com`,
      username,
      password: 'Test@1234',
    };

    const apiContext = await request.newContext({ baseURL: config.baseURL });
    const res = await apiContext.post(config.endpoints.signUp, {
      data: { ...this.testUser, roles: 'ROLE_BLOGGER' },
    });
    const body = await res.json();
    if (body.access_token) {
      this.accessToken = body.access_token;
    }
    await apiContext.dispose();
  }

  // Login via UI
  await this.navigateTo('/get-in');
  await this.page.fill('input[name="username"], input[formcontrolname="username"], input[placeholder*="username" i]', this.testUser.username);
  await this.page.fill('input[name="password"], input[formcontrolname="password"], input[type="password"]', this.testUser.password);
  await this.page.click('button[type="submit"], button:has-text("Sign In"), button:has-text("Login")');
  await this.page.waitForURL('**/blogs**');
  this.isLoggedIn = true;
});

Given('I am not logged in', async function (this: BloggerUIWorld) {
  // Ensure clean state - no auth tokens
  await this.context.clearCookies();
});

When('I fill in the registration form with valid details', async function (this: BloggerUIWorld) {
  const username = generateUsername();
  this.testUser = {
    firstName: 'UITest',
    lastName: 'Registration',
    email: `${username}@test.com`,
    username,
    password: 'Secure@123',
  };

  await this.page.fill('input[formcontrolname="firstName"], input[name="firstName"]', this.testUser.firstName);
  await this.page.fill('input[formcontrolname="lastName"], input[name="lastName"]', this.testUser.lastName);
  await this.page.fill('input[formcontrolname="email"], input[name="email"]', this.testUser.email);
  await this.page.fill('input[formcontrolname="username"], input[name="username"]', this.testUser.username);
  await this.page.fill('input[formcontrolname="password"], input[name="password"], input[type="password"]', this.testUser.password);
});

When('I fill in the registration form with username {string}', async function (this: BloggerUIWorld, username: string) {
  this.testUser = {
    firstName: 'Test',
    lastName: 'User',
    email: `${username}@test.com`,
    username,
    password: 'Secure@123',
  };

  await this.page.fill('input[formcontrolname="firstName"], input[name="firstName"]', this.testUser.firstName);
  await this.page.fill('input[formcontrolname="lastName"], input[name="lastName"]', this.testUser.lastName);
  await this.page.fill('input[formcontrolname="email"], input[name="email"]', this.testUser.email);
  await this.page.fill('input[formcontrolname="username"], input[name="username"]', this.testUser.username);
  await this.page.fill('input[formcontrolname="password"], input[name="password"], input[type="password"]', this.testUser.password);
});

When('I submit the registration form', async function (this: BloggerUIWorld) {
  await this.page.click('button[type="submit"], button:has-text("Register"), button:has-text("Sign Up")');
});

When('I submit the registration form without filling any fields', async function (this: BloggerUIWorld) {
  await this.page.click('button[type="submit"], button:has-text("Register"), button:has-text("Sign Up")');
});

When('I enter valid credentials', async function (this: BloggerUIWorld) {
  await this.page.fill('input[name="username"], input[formcontrolname="username"], input[placeholder*="username" i]', this.testUser.username);
  await this.page.fill('input[name="password"], input[formcontrolname="password"], input[type="password"]', this.testUser.password);
});

When('I enter the username and an incorrect password', async function (this: BloggerUIWorld) {
  await this.page.fill('input[name="username"], input[formcontrolname="username"], input[placeholder*="username" i]', this.testUser.username);
  await this.page.fill('input[name="password"], input[formcontrolname="password"], input[type="password"]', 'WrongPass!99');
});

When('I enter a non-existent username and any password', async function (this: BloggerUIWorld) {
  await this.page.fill('input[name="username"], input[formcontrolname="username"], input[placeholder*="username" i]', 'ghost_user_not_real');
  await this.page.fill('input[name="password"], input[formcontrolname="password"], input[type="password"]', 'anything');
});

When('I click the sign in button', async function (this: BloggerUIWorld) {
  await this.page.click('button[type="submit"], button:has-text("Sign In"), button:has-text("Login")');
});

When('I click the logout button', async function (this: BloggerUIWorld) {
  await this.page.click('button:has-text("Logout"), a:has-text("Logout"), button:has-text("Sign Out")');
});

Then('I should be redirected to the blogs page', async function (this: BloggerUIWorld) {
  await this.page.waitForURL('**/blogs**');
  expect(this.page.url()).toContain('/blogs');
});

Then('I should see a logged-in navigation state', async function (this: BloggerUIWorld) {
  const logoutBtn = this.page.locator('button:has-text("Logout"), a:has-text("Logout"), button:has-text("Sign Out")');
  await expect(logoutBtn.first()).toBeVisible();
});

Then('I should see validation error messages', async function (this: BloggerUIWorld) {
  const errors = this.page.locator('.error, .mat-error, .invalid-feedback, [class*="error"], mat-error');
  await expect(errors.first()).toBeVisible({ timeout: 5000 });
});

Then('I should remain on the registration page', async function (this: BloggerUIWorld) {
  expect(this.page.url()).toContain('register');
});

Then('I should see a username validation error', async function (this: BloggerUIWorld) {
  const error = this.page.locator('.error, .mat-error, mat-error, [class*="error"]');
  await expect(error.first()).toBeVisible({ timeout: 5000 });
});

Then('I should see a login error message', async function (this: BloggerUIWorld) {
  const error = this.page.locator('.error, .mat-error, mat-error, [class*="error"], .alert-danger, [class*="alert"]');
  await expect(error.first()).toBeVisible({ timeout: 5000 });
});

Then('I should remain on the login page', async function (this: BloggerUIWorld) {
  expect(this.page.url()).toContain('get-in');
});

Then('I should see the guest navigation state', async function (this: BloggerUIWorld) {
  const signInLink = this.page.locator('a:has-text("Sign In"), button:has-text("Sign In"), a:has-text("Login")');
  await expect(signInLink.first()).toBeVisible();
});

Then('I should be redirected to the login page', async function (this: BloggerUIWorld) {
  await this.page.waitForURL('**/get-in**');
  expect(this.page.url()).toContain('get-in');
});
