import { When, Then } from '@cucumber/cucumber';
import { BloggerWorld } from '../support/world.js';
import { config } from '../../support/config.js';
import { expect } from '@playwright/test';

// ── Profile Fetch ──

When('I fetch my profile', async function (this: BloggerWorld) {
  const res = await this.api.get(config.endpoints.userProfile);
  this.response = { status: res.status(), body: await res.json().catch(() => ({})), headers: res.headers() };
});

When('I fetch my profile without authentication', async function (this: BloggerWorld) {
  // Use the unauthenticated context explicitly
  const res = await this.apiContext.get(config.endpoints.userProfile);
  this.response = { status: res.status(), body: await res.json().catch(() => ({})), headers: res.headers() };
});

// ── Profile Update ──

When(
  'I update my profile with first name {string} and last name {string}',
  async function (this: BloggerWorld, firstName: string, lastName: string) {
    const res = await this.api.put(config.endpoints.userProfile, {
      data: { firstName, lastName, email: this.testUser.email },
    });
    this.response = { status: res.status(), body: await res.json().catch(() => ({})), headers: res.headers() };
  }
);

When('I update my profile with a new email address', async function (this: BloggerWorld) {
  const newEmail = `updated_${this.uniqueId()}@example.com`;
  this.storedData.newEmail = newEmail;
  const res = await this.api.put(config.endpoints.userProfile, {
    data: {
      firstName: this.testUser.firstName,
      lastName: this.testUser.lastName,
      email: newEmail,
    },
  });
  this.response = { status: res.status(), body: await res.json().catch(() => ({})), headers: res.headers() };
});

When('I update my profile with empty fields', async function (this: BloggerWorld) {
  const res = await this.api.put(config.endpoints.userProfile, {
    data: { firstName: '', lastName: '', email: '' },
  });
  this.response = { status: res.status(), body: await res.json().catch(() => ({})), headers: res.headers() };
});

// ── Profile Assertions ──

Then('the profile should have my first name', function (this: BloggerWorld) {
  expect(this.response.body.firstName).toBe(this.testUser.firstName);
});

Then('the profile should have my last name', function (this: BloggerWorld) {
  expect(this.response.body.lastName).toBe(this.testUser.lastName);
});

Then('the profile should have my email', function (this: BloggerWorld) {
  expect(this.response.body.email).toBe(this.testUser.email);
});

Then('the profile should have my username', function (this: BloggerWorld) {
  expect(this.response.body.username).toBe(this.testUser.username);
});

Then('the profile should have role {string}', function (this: BloggerWorld, role: string) {
  expect(this.response.body.roles).toBe(role);
});

Then('the profile should have first name {string}', function (this: BloggerWorld, name: string) {
  expect(this.response.body.firstName).toBe(name);
});

Then('the profile should have last name {string}', function (this: BloggerWorld, name: string) {
  expect(this.response.body.lastName).toBe(name);
});

Then('the profile email should be updated', function (this: BloggerWorld) {
  expect(this.response.body.email).toBe(this.storedData.newEmail);
});
