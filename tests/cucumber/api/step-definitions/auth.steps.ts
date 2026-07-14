import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { BloggerWorld } from '../support/world.js';
import { config } from '../../support/config.js';
import { expect } from '@playwright/test';

// ── Registration Steps ──

Given('I am a new user with valid registration details', function (this: BloggerWorld) {
  const id = this.uniqueId();
  const u = config.testUsers.registration;
  this.testUser = {
    firstName: u.firstName,
    lastName: u.lastName,
    email: `sarah_${id}@example.com`,
    username: `sarah_${id}`,
    password: u.password,
    roles: u.roles,
  };
});

Given('I am a new user with the following details:', function (this: BloggerWorld, table: DataTable) {
  const row = table.hashes()[0];
  this.testUser = {
    firstName: row.firstName,
    lastName: row.lastName,
    email: row.email,
    username: row.username,
    password: row.password,
    roles: row.roles || 'ROLE_BLOGGER',
  };
});

When('I register on the platform', async function (this: BloggerWorld) {
  await this.registerUser();
});

Then('the response should contain an access token', function (this: BloggerWorld) {
  expect(this.response.body.access_token).toBeTruthy();
});

Then('the response should contain my full name', function (this: BloggerWorld) {
  expect(this.response.body.full_name).toBe(
    `${this.testUser.firstName} ${this.testUser.lastName}`
  );
});

Then('the response should contain my username', function (this: BloggerWorld) {
  expect(this.response.body.username).toBe(this.testUser.username);
});

Then('the response should contain my email', function (this: BloggerWorld) {
  expect(this.response.body.email).toBe(this.testUser.email);
});

Then('the response should have role {string}', function (this: BloggerWorld, role: string) {
  expect(this.response.body.roles).toBe(role);
});

// ── Sign-In Steps ──

Given('a registered user exists on the platform', async function (this: BloggerWorld) {
  const id = this.uniqueId();
  const u = config.testUsers.signIn;
  this.testUser = {
    firstName: u.firstName,
    lastName: u.lastName,
    email: `login_${id}@example.com`,
    username: `login_${id}`,
    password: u.password,
    roles: u.roles,
  };
  await this.registerUser();
});

When('I sign in with valid credentials', async function (this: BloggerWorld) {
  await this.signIn(this.testUser.username, this.testUser.password);
});

When('I sign in with username and password {string}', async function (this: BloggerWorld, password: string) {
  await this.signIn(this.testUser.username, password);
});

When(
  'I sign in with username {string} and password {string}',
  async function (this: BloggerWorld, username: string, password: string) {
    await this.signIn(username, password);
  }
);

// ── Token Refresh Steps ──

When('I request a token refresh without authorization', async function (this: BloggerWorld) {
  const res = await this.apiContext.post(config.endpoints.refreshToken);
  this.response = { status: res.status(), body: await res.json().catch(() => ({})), headers: res.headers() };
});

When('I request a token refresh with token {string}', async function (this: BloggerWorld, token: string) {
  const res = await this.apiContext.post(config.endpoints.refreshToken, {
    headers: { Authorization: `Bearer ${token}` },
  });
  this.response = { status: res.status(), body: await res.json().catch(() => ({})), headers: res.headers() };
});

Then('I should receive a {int} or {int} status code', function (this: BloggerWorld, code1: number, code2: number) {
  expect([code1, code2]).toContain(this.response.status);
});
