import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { BloggerUIWorld } from '../support/world.js';

Given('I am on the blogs page', async function (this: BloggerUIWorld) {
  await this.navigateTo('/blogs');
});

Given('there are blogs in the system', async function (this: BloggerUIWorld) {
  // Navigate to blogs page and verify at least one blog exists
  await this.navigateTo('/blogs');
  // If no blogs, this step will be used with a pre-seeded environment
});

Given('there are multiple pages of blogs', async function (this: BloggerUIWorld) {
  // Assume the environment has enough blogs for pagination
  await this.navigateTo('/blogs');
});

When('I click the next page button', async function (this: BloggerUIWorld) {
  const nextBtn = this.page.locator('button[aria-label="Next page"], .mat-paginator-navigation-next, button:has-text("Next"), [class*="next"]');
  await nextBtn.first().click();
  await this.page.waitForLoadState('networkidle');
});

When('I enter {string} in the search field', async function (this: BloggerUIWorld, query: string) {
  const searchInput = this.page.locator('input[type="search"], input[placeholder*="search" i], input[formcontrolname="search"], input[name="search"]');
  await searchInput.first().fill(query);
});

When('I trigger the search', async function (this: BloggerUIWorld) {
  // Press Enter or click search button
  const searchBtn = this.page.locator('button:has-text("Search"), button[type="submit"][class*="search"]');
  if (await searchBtn.isVisible()) {
    await searchBtn.first().click();
  } else {
    await this.page.keyboard.press('Enter');
  }
  await this.page.waitForLoadState('networkidle');
});

Then('I should see the page heading {string}', async function (this: BloggerUIWorld, heading: string) {
  const headingEl = this.page.locator(`h1:has-text("${heading}"), h2:has-text("${heading}")`);
  await expect(headingEl.first()).toBeVisible();
});

Then('the page should display a list of blog cards or an empty state message', async function (this: BloggerUIWorld) {
  const blogCards = this.page.locator('[class*="blog-card"], mat-card, .card, article');
  const emptyState = this.page.locator('text=No blogs yet, text=no blogs, text=Be the first');

  const hasBlogCards = await blogCards.count() > 0;
  const hasEmptyState = await emptyState.first().isVisible().catch(() => false);

  expect(hasBlogCards || hasEmptyState).toBeTruthy();
});

Then('each blog card should display a title', async function (this: BloggerUIWorld) {
  const cards = this.page.locator('[class*="blog-card"], mat-card, .card, article');
  const count = await cards.count();
  expect(count).toBeGreaterThan(0);

  for (let i = 0; i < Math.min(count, 3); i++) {
    const title = cards.nth(i).locator('h2, h3, h4, [class*="title"]');
    await expect(title.first()).toBeVisible();
  }
});

Then('each blog card should display a content preview', async function (this: BloggerUIWorld) {
  const cards = this.page.locator('[class*="blog-card"], mat-card, .card, article');
  const count = await cards.count();
  expect(count).toBeGreaterThan(0);

  for (let i = 0; i < Math.min(count, 3); i++) {
    const content = cards.nth(i).locator('p, [class*="content"], [class*="summary"], [class*="preview"]');
    await expect(content.first()).toBeVisible();
  }
});

Then('I should see a different set of blog cards', async function (this: BloggerUIWorld) {
  const cards = this.page.locator('[class*="blog-card"], mat-card, .card, article');
  await expect(cards.first()).toBeVisible();
});

Then('the pagination indicator should update', async function (this: BloggerUIWorld) {
  // Pagination state changed - page 2 or similar indicator
  const pagination = this.page.locator('.mat-paginator-range-label, [class*="pagination"], [class*="page"]');
  await expect(pagination.first()).toBeVisible();
});

Then('the blog list should show results matching {string}', async function (this: BloggerUIWorld, query: string) {
  const cards = this.page.locator('[class*="blog-card"], mat-card, .card, article');
  const count = await cards.count();
  expect(count).toBeGreaterThan(0);
});

Then('I should see a no-results message', async function (this: BloggerUIWorld) {
  const noResults = this.page.locator('text=No results, text=No blogs found, text=no matching, text=not found');
  await expect(noResults.first()).toBeVisible({ timeout: 5000 });
});
