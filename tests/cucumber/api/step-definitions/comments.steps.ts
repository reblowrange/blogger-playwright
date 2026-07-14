import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { BloggerWorld } from '../support/world.js';
import { config } from '../../support/config.js';
import { expect } from '@playwright/test';

// ── Comment Creation ──

When(
  'I add a comment {string} to the blog',
  async function (this: BloggerWorld, comment: string) {
    const res = await this.api.post(config.endpoints.blogComments(this.blogId), {
      data: { comment },
    });
    const body = await res.json().catch(() => ({}));
    this.response = { status: res.status(), body, headers: res.headers() };
    if (res.status() === 201 && body.id) {
      this.commentId = body.id;
      this.commentIds.push(body.id);
    }
  }
);

When(
  'I add a comment {string} to blog with id {int}',
  async function (this: BloggerWorld, comment: string, blogId: number) {
    const res = await this.api.post(config.endpoints.blogComments(blogId), {
      data: { comment },
    });
    this.response = { status: res.status(), body: await res.json().catch(() => ({})), headers: res.headers() };
  }
);

Given(
  'I have added a comment {string} to the blog',
  async function (this: BloggerWorld, comment: string) {
    const res = await this.api.post(config.endpoints.blogComments(this.blogId), {
      data: { comment },
    });
    expect(res.status()).toBe(201);
    const body = await res.json();
    this.commentId = body.id;
    this.commentIds.push(body.id);
  }
);

Given(
  'I have added the following comments to the blog:',
  async function (this: BloggerWorld, table: DataTable) {
    this.commentIds = [];
    for (const row of table.hashes()) {
      const res = await this.api.post(config.endpoints.blogComments(this.blogId), {
        data: { comment: row.comment },
      });
      if (res.status() === 201) {
        const body = await res.json();
        this.commentIds.push(body.id);
        this.commentId = body.id;
      }
    }
  }
);

// ── Comment Fetch ──

When('I fetch comments for the blog', async function (this: BloggerWorld) {
  const res = await this.api.get(config.endpoints.blogComments(this.blogId));
  this.response = { status: res.status(), body: await res.json(), headers: res.headers() };
});

When('I fetch the comment by its id', async function (this: BloggerWorld) {
  const res = await this.api.get(config.endpoints.commentById(this.commentId));
  this.response = { status: res.status(), body: await res.json().catch(() => ({})), headers: res.headers() };
});

When('I fetch comment with id {int}', async function (this: BloggerWorld, id: number) {
  const res = await this.api.get(config.endpoints.commentById(id));
  this.response = { status: res.status(), body: await res.json().catch(() => ({})), headers: res.headers() };
});

// ── Comment Delete ──

When('I delete the comment', async function (this: BloggerWorld) {
  const res = await this.api.delete(config.endpoints.commentById(this.commentId));
  this.response = { status: res.status(), body: {}, headers: res.headers() };
});

When('I delete comment with id {int}', async function (this: BloggerWorld, id: number) {
  const res = await this.api.delete(config.endpoints.commentById(id));
  this.response = { status: res.status(), body: {}, headers: res.headers() };
});

// ── Comment Assertions ──

Then(
  'the comment response should have text {string}',
  function (this: BloggerWorld, text: string) {
    expect(this.response.body.comment).toBe(text);
  }
);

Then('the comment response should have a valid id', function (this: BloggerWorld) {
  expect(this.response.body.id).toBeDefined();
  expect(typeof this.response.body.id).toBe('number');
});

Then('the comment response should have a creation date', function (this: BloggerWorld) {
  expect(this.response.body.createdOn).toBeTruthy();
});

Then('the comment response should have a created by field', function (this: BloggerWorld) {
  expect(this.response.body.createdBy).toBeTruthy();
});

Then(
  'the response should be a list with at least {int} comments',
  function (this: BloggerWorld, count: number) {
    expect(Array.isArray(this.response.body)).toBeTruthy();
    expect(this.response.body.length).toBeGreaterThanOrEqual(count);
  }
);

Then(
  'the blog should have {int} embedded comments',
  function (this: BloggerWorld, count: number) {
    expect(this.response.body.comments).toBeDefined();
    expect(this.response.body.comments.length).toBe(count);
  }
);
