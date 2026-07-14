import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { BloggerUIWorld } from '../support/world.js';

Then('I should see the navigation bar', async function (this: BloggerUIWorld) {
  const nav = this.page.locator('nav, nb-layout-header, header, [class*="navbar"], [class*="header"]');
  await expect(nav.first()).toBeVisible();
});

Then('the navigation bar should contain the app logo or title', async function (this: BloggerUIWorld) {
  const logo = this.page.locator('a:has-text("Blogger"), img[alt*="logo" i], [class*="logo"], [class*="brand"]');
  await expect(logo.first()).toBeVisible();
});

Then('I should see a {string} link in the navigation', async function (this: BloggerUIWorld, linkText: string) {
  const link = this.page.locator(`nav a:has-text("${linkText}"), header a:has-text("${linkText}"), nb-layout-header a:has-text("${linkText}"), a:has-text("${linkText}")`);
  await expect(link.first()).toBeVisible();
});

Then('I should see a {string} button in the navigation', async function (this: BloggerUIWorld, buttonText: string) {
  const button = this.page.locator(`nav button:has-text("${buttonText}"), header button:has-text("${buttonText}"), button:has-text("${buttonText}")`);
  await expect(button.first()).toBeVisible();
});

When('I navigate to {string}', async function (this: BloggerUIWorld, path: string) {
  await this.navigateTo(path);
});

Then('I should see the 404 not found page', async function (this: BloggerUIWorld) {
  const notFound = this.page.locator('text=404, text=not found, text=Not Found, text=Page not found');
  await expect(notFound.first()).toBeVisible();
});

Then('I should see a link to go back to blogs', async function (this: BloggerUIWorld) {
  const link = this.page.locator('a[href*="blogs"], a:has-text("Back to Blogs"), a:has-text("Home"), a:has-text("Go Back")');
  await expect(link.first()).toBeVisible();
});
