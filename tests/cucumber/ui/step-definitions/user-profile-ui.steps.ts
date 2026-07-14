import { Given, When, Then } from '@cucumber/cucumber';
import { expect, request } from '@playwright/test';
import { BloggerUIWorld } from '../support/world.js';
import { config } from '../../support/config.js';

Given('I am on the profile page', async function (this: BloggerUIWorld) {
  await this.navigateTo('/profile');
});

Given('I have created blog posts', async function (this: BloggerUIWorld) {
  const authContext = await request.newContext({
    baseURL: config.baseURL,
    extraHTTPHeaders: { Authorization: `Bearer ${this.accessToken}`, 'Content-Type': 'application/json' },
  });
  await authContext.post(config.endpoints.blogs, {
    data: { title: 'Profile Test Blog 1', content: 'Content for profile test.' },
  });
  await authContext.dispose();
});

When('I navigate to the profile page', async function (this: BloggerUIWorld) {
  await this.navigateTo('/profile');
});

When('I navigate to the profile page directly', async function (this: BloggerUIWorld) {
  await this.navigateTo('/profile');
  await this.page.waitForLoadState('networkidle');
});

When('I update my first name to {string}', async function (this: BloggerUIWorld, firstName: string) {
  const firstNameInput = this.page.locator('input[formcontrolname="firstName"], input[name="firstName"]');
  await firstNameInput.first().clear();
  await firstNameInput.first().fill(firstName);
});

When('I save the profile changes', async function (this: BloggerUIWorld) {
  const saveBtn = this.page.locator('button:has-text("Save"), button:has-text("Update"), button[type="submit"]');
  await saveBtn.first().click();
  await this.page.waitForLoadState('networkidle');
});

Then('I should see my profile information', async function (this: BloggerUIWorld) {
  const profileSection = this.page.locator('[class*="profile"], form, [class*="user-info"]');
  await expect(profileSection.first()).toBeVisible();
});

Then('I should see my first name', async function (this: BloggerUIWorld) {
  const firstName = this.page.locator(`input[formcontrolname="firstName"], input[name="firstName"], text=${this.testUser.firstName}`);
  await expect(firstName.first()).toBeVisible();
});

Then('I should see my last name', async function (this: BloggerUIWorld) {
  const lastName = this.page.locator(`input[formcontrolname="lastName"], input[name="lastName"], text=${this.testUser.lastName}`);
  await expect(lastName.first()).toBeVisible();
});

Then('I should see my email', async function (this: BloggerUIWorld) {
  const email = this.page.locator(`input[formcontrolname="email"], input[name="email"], text=${this.testUser.email}`);
  await expect(email.first()).toBeVisible();
});

Then('I should see the updated first name {string}', async function (this: BloggerUIWorld, firstName: string) {
  const input = this.page.locator('input[formcontrolname="firstName"], input[name="firstName"]');
  await expect(input.first()).toHaveValue(firstName);
});

Then('I should see a success message', async function (this: BloggerUIWorld) {
  const success = this.page.locator('[class*="success"], .toast-success, [class*="snack"], .mat-snack-bar-container, text=updated, text=saved');
  await expect(success.first()).toBeVisible({ timeout: 5000 });
});

Then('I should see my blog posts listed', async function (this: BloggerUIWorld) {
  const blogItems = this.page.locator('[class*="blog"], mat-card, .card, article');
  await expect(blogItems.first()).toBeVisible({ timeout: 5000 });
});
