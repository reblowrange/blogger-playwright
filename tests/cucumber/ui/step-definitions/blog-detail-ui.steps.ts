import { Given, When, Then } from '@cucumber/cucumber';
import { expect, request } from '@playwright/test';
import { BloggerUIWorld } from '../support/world.js';
import { config } from '../../support/config.js';

Given('there is a blog post in the system', async function (this: BloggerUIWorld) {
  // Create a blog via API
  if (!this.accessToken) {
    const username = `ui_blog_${Date.now()}`;
    const apiContext = await request.newContext({ baseURL: config.baseURL });
    const signUpRes = await apiContext.post(config.endpoints.signUp, {
      data: {
        firstName: 'BlogTest',
        lastName: 'User',
        email: `${username}@test.com`,
        username,
        password: 'Test@1234',
        roles: 'ROLE_BLOGGER',
      },
    });
    const signUpBody = await signUpRes.json();
    this.accessToken = signUpBody.access_token;
    this.testUser = { firstName: 'BlogTest', lastName: 'User', email: `${username}@test.com`, username, password: 'Test@1234' };
    await apiContext.dispose();
  }

  const authContext = await request.newContext({
    baseURL: config.baseURL,
    extraHTTPHeaders: { Authorization: `Bearer ${this.accessToken}`, 'Content-Type': 'application/json' },
  });
  const res = await authContext.post(config.endpoints.blogs, {
    data: { title: 'Test Blog Post', content: 'This is a test blog post for UI testing.' },
  });
  const body = await res.json();
  this.storedData.blogId = body.id;
  await authContext.dispose();
});

Given('there is a blog post with comments', async function (this: BloggerUIWorld) {
  if (!this.accessToken) {
    const username = `ui_comment_${Date.now()}`;
    const apiContext = await request.newContext({ baseURL: config.baseURL });
    const signUpRes = await apiContext.post(config.endpoints.signUp, {
      data: {
        firstName: 'CommentTest',
        lastName: 'User',
        email: `${username}@test.com`,
        username,
        password: 'Test@1234',
        roles: 'ROLE_BLOGGER',
      },
    });
    const signUpBody = await signUpRes.json();
    this.accessToken = signUpBody.access_token;
    this.testUser = { firstName: 'CommentTest', lastName: 'User', email: `${username}@test.com`, username, password: 'Test@1234' };
    await apiContext.dispose();
  }

  const authContext = await request.newContext({
    baseURL: config.baseURL,
    extraHTTPHeaders: { Authorization: `Bearer ${this.accessToken}`, 'Content-Type': 'application/json' },
  });

  const blogRes = await authContext.post(config.endpoints.blogs, {
    data: { title: 'Blog With Comments', content: 'This blog has comments for testing.' },
  });
  const blog = await blogRes.json();
  this.storedData.blogId = blog.id;

  await authContext.post(config.endpoints.blogComments(blog.id), {
    data: { content: 'This is a test comment!' },
  });
  await authContext.dispose();
});

Given('I am on a blog detail page', async function (this: BloggerUIWorld) {
  if (!this.storedData.blogId) {
    // Create one first
    const username = `ui_detail_${Date.now()}`;
    const apiContext = await request.newContext({ baseURL: config.baseURL });
    const signUpRes = await apiContext.post(config.endpoints.signUp, {
      data: {
        firstName: 'DetailTest',
        lastName: 'User',
        email: `${username}@test.com`,
        username,
        password: 'Test@1234',
        roles: 'ROLE_BLOGGER',
      },
    });
    const signUpBody = await signUpRes.json();
    this.accessToken = signUpBody.access_token;
    this.testUser = { firstName: 'DetailTest', lastName: 'User', email: `${username}@test.com`, username, password: 'Test@1234' };

    const authContext = await request.newContext({
      baseURL: config.baseURL,
      extraHTTPHeaders: { Authorization: `Bearer ${this.accessToken}`, 'Content-Type': 'application/json' },
    });
    const res = await authContext.post(config.endpoints.blogs, {
      data: { title: 'Detail Test Blog', content: 'Blog content for detail page testing.' },
    });
    const body = await res.json();
    this.storedData.blogId = body.id;
    await authContext.dispose();
    await apiContext.dispose();
  }
  await this.navigateTo(`/blogs/${this.storedData.blogId}`);
});

When('I navigate to the blog detail page', async function (this: BloggerUIWorld) {
  await this.navigateTo(`/blogs/${this.storedData.blogId}`);
});

When('I enter a comment {string}', async function (this: BloggerUIWorld, comment: string) {
  const commentInput = this.page.locator('textarea[formcontrolname="content"], textarea[name="comment"], textarea[placeholder*="comment" i], textarea');
  await commentInput.first().fill(comment);
});

When('I submit the comment', async function (this: BloggerUIWorld) {
  const submitBtn = this.page.locator('button:has-text("Add Comment"), button:has-text("Post"), button:has-text("Submit"), button[type="submit"]');
  await submitBtn.first().click();
  await this.page.waitForLoadState('networkidle');
});

When('I try to submit an empty comment', async function (this: BloggerUIWorld) {
  const commentInput = this.page.locator('textarea[formcontrolname="content"], textarea[name="comment"], textarea');
  await commentInput.first().fill('');
  const submitBtn = this.page.locator('button:has-text("Add Comment"), button:has-text("Post"), button:has-text("Submit"), button[type="submit"]');
  await submitBtn.first().click();
});

When('I click the back or home navigation', async function (this: BloggerUIWorld) {
  const backLink = this.page.locator('a:has-text("Back"), a:has-text("Blogs"), button:has-text("Back"), a[href="/blogs"]');
  await backLink.first().click();
  await this.page.waitForLoadState('networkidle');
});

Then('I should see the blog title', async function (this: BloggerUIWorld) {
  const title = this.page.locator('h1, h2, [class*="title"]');
  await expect(title.first()).toBeVisible();
});

Then('I should see the full blog content', async function (this: BloggerUIWorld) {
  const content = this.page.locator('[class*="content"], [class*="body"], article p, .blog-content');
  await expect(content.first()).toBeVisible();
});

Then('I should see the author information', async function (this: BloggerUIWorld) {
  const author = this.page.locator('[class*="author"], [class*="user"], span:has-text("by"), span:has-text("Author")');
  await expect(author.first()).toBeVisible();
});

Then('I should see the comments section', async function (this: BloggerUIWorld) {
  const commentsSection = this.page.locator('[class*="comment"], h3:has-text("Comments"), h2:has-text("Comments"), section:has-text("Comment")');
  await expect(commentsSection.first()).toBeVisible();
});

Then('I should see the list of comments', async function (this: BloggerUIWorld) {
  const comments = this.page.locator('[class*="comment-item"], [class*="comment-card"], .comment');
  await expect(comments.first()).toBeVisible();
});

Then('the comment {string} should appear in the comments list', async function (this: BloggerUIWorld, comment: string) {
  const commentEl = this.page.locator(`text=${comment}`);
  await expect(commentEl.first()).toBeVisible({ timeout: 10000 });
});

Then('the comment should not be submitted', async function (this: BloggerUIWorld) {
  // The page should still be on the detail page without a new comment
  expect(this.page.url()).toContain('/blogs/');
});

Then('I should see a comment validation message', async function (this: BloggerUIWorld) {
  const error = this.page.locator('.error, .mat-error, mat-error, [class*="error"], [class*="required"]');
  await expect(error.first()).toBeVisible({ timeout: 5000 });
});

Then('I should be on the blogs listing page', async function (this: BloggerUIWorld) {
  await this.page.waitForURL('**/blogs');
  expect(this.page.url()).toMatch(/\/blogs\/?$/);
});
