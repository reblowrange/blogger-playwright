import { Given, When, Then } from '@cucumber/cucumber';
import { expect, request } from '@playwright/test';
import { BloggerUIWorld } from '../support/world.js';
import { config } from '../../support/config.js';

Given('I am on the create blog page', async function (this: BloggerUIWorld) {
  await this.navigateTo('/blogs/create');
});

Given('I have created a blog post {string}', async function (this: BloggerUIWorld, title: string) {
  const authContext = await request.newContext({
    baseURL: config.baseURL,
    extraHTTPHeaders: { Authorization: `Bearer ${this.accessToken}`, 'Content-Type': 'application/json' },
  });
  const res = await authContext.post(config.endpoints.blogs, {
    data: { title, content: `Content of ${title}` },
  });
  const body = await res.json();
  this.storedData.blogId = body.id;
  await authContext.dispose();
});

When('I navigate to the create blog page directly', async function (this: BloggerUIWorld) {
  await this.navigateTo('/blogs/create');
  await this.page.waitForLoadState('networkidle');
});

When('I navigate to the edit blog page directly', async function (this: BloggerUIWorld) {
  await this.navigateTo(`/blogs/edit/${this.storedData.blogId}`);
  await this.page.waitForLoadState('networkidle');
});

When('I navigate to edit the blog', async function (this: BloggerUIWorld) {
  await this.navigateTo(`/blogs/edit/${this.storedData.blogId}`);
});

When('I fill in the blog title {string}', async function (this: BloggerUIWorld, title: string) {
  const titleInput = this.page.locator('input[formcontrolname="title"], input[name="title"], input[placeholder*="title" i]');
  await titleInput.first().fill(title);
});

When('I fill in the blog content:', async function (this: BloggerUIWorld, content: string) {
  const contentInput = this.page.locator('textarea[formcontrolname="content"], textarea[name="content"], textarea[placeholder*="content" i], textarea');
  await contentInput.first().fill(content.trim());
});

When('I submit the blog form', async function (this: BloggerUIWorld) {
  const submitBtn = this.page.locator('button[type="submit"], button:has-text("Create"), button:has-text("Save"), button:has-text("Publish")');
  await submitBtn.first().click();
  await this.page.waitForLoadState('networkidle');
});

When('I update the blog title to {string}', async function (this: BloggerUIWorld, title: string) {
  const titleInput = this.page.locator('input[formcontrolname="title"], input[name="title"], input[placeholder*="title" i]');
  await titleInput.first().clear();
  await titleInput.first().fill(title);
});

When('I click the delete button', async function (this: BloggerUIWorld) {
  const deleteBtn = this.page.locator('button:has-text("Delete"), button[class*="delete"], button[color="warn"]');
  await deleteBtn.first().click();
});

When('I confirm the deletion', async function (this: BloggerUIWorld) {
  const confirmBtn = this.page.locator('button:has-text("Confirm"), button:has-text("Yes"), button:has-text("OK"), .mat-dialog-actions button:has-text("Delete")');
  if (await confirmBtn.first().isVisible()) {
    await confirmBtn.first().click();
    await this.page.waitForLoadState('networkidle');
  }
});

Then('I should be redirected to the blog detail page', async function (this: BloggerUIWorld) {
  await this.page.waitForURL('**/blogs/**');
  expect(this.page.url()).toMatch(/\/blogs\/\d+/);
});

Then('I should see the blog title {string}', async function (this: BloggerUIWorld, title: string) {
  const titleEl = this.page.locator(`h1:has-text("${title}"), h2:has-text("${title}"), [class*="title"]:has-text("${title}")`);
  await expect(titleEl.first()).toBeVisible({ timeout: 10000 });
});

Then('I should see a title validation error', async function (this: BloggerUIWorld) {
  const error = this.page.locator('.error, .mat-error, mat-error, [class*="error"]');
  await expect(error.first()).toBeVisible({ timeout: 5000 });
});

Then('I should remain on the create blog page', async function (this: BloggerUIWorld) {
  expect(this.page.url()).toContain('/blogs/create');
});

Then('I should see the updated blog title {string}', async function (this: BloggerUIWorld, title: string) {
  const titleEl = this.page.locator(`h1:has-text("${title}"), h2:has-text("${title}"), [class*="title"]:has-text("${title}")`);
  await expect(titleEl.first()).toBeVisible({ timeout: 10000 });
});

Then('the blog {string} should no longer appear in the list', async function (this: BloggerUIWorld, title: string) {
  await this.page.waitForLoadState('networkidle');
  const blogEl = this.page.locator(`text=${title}`);
  await expect(blogEl).toHaveCount(0);
});
