import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { BloggerWorld } from '../support/world.js';
import { config } from '../../support/config.js';
import { expect } from '@playwright/test';

// ── Shared Auth Background Step ──

Given('I am an authenticated blogger', async function (this: BloggerWorld) {
  const id = this.uniqueId();
  const u = config.testUsers.default;
  this.testUser = {
    firstName: u.firstName,
    lastName: u.lastName,
    email: `blogger_${id}@example.com`,
    username: `blogger_${id}`,
    password: u.password,
    roles: u.roles,
  };
  await this.registerUser();
});

// ── Shared Status Code Step ──

Then('I should receive a {int} status code', function (this: BloggerWorld, status: number) {
  expect(this.response.status).toBe(status);
});

// ── Blog Creation ──

When(
  'I create a blog with title {string} and content:',
  async function (this: BloggerWorld, title: string, content: string) {
    const res = await this.api.post(config.endpoints.blogs, {
      data: { title, blog: content.trim() },
    });
    const body = await res.json().catch(() => ({}));
    this.response = { status: res.status(), body, headers: res.headers() };
    if (res.status() === 201 && body.id) {
      this.blogId = body.id;
      this.blogIds.push(body.id);
    }
  }
);

When(
  'I create a blog with title {string} and content {string}',
  async function (this: BloggerWorld, title: string, content: string) {
    const res = await this.api.post(config.endpoints.blogs, {
      data: { title, blog: content },
    });
    const body = await res.json().catch(() => ({}));
    this.response = { status: res.status(), body, headers: res.headers() };
    if (res.status() === 201 && body.id) {
      this.blogId = body.id;
      this.blogIds.push(body.id);
    }
  }
);

Given(
  'I have created a blog with title {string} and content {string}',
  async function (this: BloggerWorld, title: string, content: string) {
    const res = await this.api.post(config.endpoints.blogs, {
      data: { title, blog: content },
    });
    expect(res.status()).toBe(201);
    const body = await res.json();
    this.blogId = body.id;
    this.blogIds.push(body.id);
  }
);

Given('I have created the following blogs:', async function (this: BloggerWorld, table: DataTable) {
  for (const row of table.hashes()) {
    const res = await this.api.post(config.endpoints.blogs, {
      data: { title: row.title, blog: row.content },
    });
    if (res.status() === 201) {
      const body = await res.json();
      this.blogIds.push(body.id);
    }
  }
});

Given('I have created {int} blogs for pagination', async function (this: BloggerWorld, count: number) {
  for (let i = 1; i <= count; i++) {
    const res = await this.api.post(config.endpoints.blogs, {
      data: {
        title: `Pagination Blog #${i}`,
        blog: `Content for pagination test blog number ${i}.`,
      },
    });
    if (res.status() === 201) {
      this.blogIds.push((await res.json()).id);
    }
  }
});

// ── Blog Fetch ──

When('I fetch the blog by its id', async function (this: BloggerWorld) {
  const res = await this.api.get(config.endpoints.blogById(this.blogId));
  this.response = { status: res.status(), body: await res.json().catch(() => ({})), headers: res.headers() };
});

When('I fetch blog with id {int}', async function (this: BloggerWorld, id: number) {
  const res = await this.api.get(config.endpoints.blogById(id));
  this.response = { status: res.status(), body: await res.json().catch(() => ({})), headers: res.headers() };
});

When('I fetch all blogs', async function (this: BloggerWorld) {
  const res = await this.api.get(config.endpoints.blogs);
  this.response = { status: res.status(), body: await res.json(), headers: res.headers() };
});

When('I fetch blogs by my username', async function (this: BloggerWorld) {
  const res = await this.api.get(config.endpoints.blogsByUser(this.testUser.username));
  this.response = { status: res.status(), body: await res.json(), headers: res.headers() };
});

// ── Blog Update ──

When(
  'I update the blog with title {string} and content {string}',
  async function (this: BloggerWorld, title: string, content: string) {
    const res = await this.api.put(config.endpoints.blogById(this.blogId), {
      data: { title, blog: content },
    });
    this.response = { status: res.status(), body: await res.json().catch(() => ({})), headers: res.headers() };
  }
);

When(
  'I update blog with id {int} with title {string} and content {string}',
  async function (this: BloggerWorld, id: number, title: string, content: string) {
    const res = await this.api.put(config.endpoints.blogById(id), {
      data: { title, blog: content },
    });
    this.response = { status: res.status(), body: await res.json().catch(() => ({})), headers: res.headers() };
  }
);

// ── Blog Delete ──

When('I delete the blog', async function (this: BloggerWorld) {
  const res = await this.api.delete(config.endpoints.blogById(this.blogId));
  this.response = { status: res.status(), body: {}, headers: res.headers() };
  // Remove from cleanup list since we just deleted it
  this.blogIds = this.blogIds.filter((id) => id !== this.blogId);
});

When('I delete blog with id {int}', async function (this: BloggerWorld, id: number) {
  const res = await this.api.delete(config.endpoints.blogById(id));
  this.response = { status: res.status(), body: {}, headers: res.headers() };
});

// ── Blog Search ──

When('I search blogs with keyword {string}', async function (this: BloggerWorld, keyword: string) {
  const res = await this.api.get(`${config.endpoints.blogSearch}?q=${encodeURIComponent(keyword)}`);
  this.response = { status: res.status(), body: await res.json().catch(() => []), headers: res.headers() };
});

When('I search blogs without a keyword', async function (this: BloggerWorld) {
  const res = await this.api.get(config.endpoints.blogSearch);
  this.response = { status: res.status(), body: await res.json().catch(() => ({})), headers: res.headers() };
});

// ── Blog Pagination ──

When(
  'I fetch blogs page {int} with size {int}',
  async function (this: BloggerWorld, page: number, size: number) {
    const res = await this.api.get(`${config.endpoints.blogsPaged}?page=${page}&size=${size}`);
    this.response = { status: res.status(), body: await res.json(), headers: res.headers() };
  }
);

// ── Blog Assertions ──

Then('the blog response should have title {string}', function (this: BloggerWorld, title: string) {
  expect(this.response.body.title).toBe(title);
});

Then('the blog response should have a valid id', function (this: BloggerWorld) {
  expect(this.response.body.id).toBeDefined();
  expect(typeof this.response.body.id).toBe('number');
});

Then('the blog response should have a creation date', function (this: BloggerWorld) {
  expect(this.response.body.createdOn).toBeTruthy();
});

Then('the blog response should contain content {string}', function (this: BloggerWorld, content: string) {
  expect(this.response.body.blog).toContain(content);
});

Then('the blog response should include an empty comments list', function (this: BloggerWorld) {
  expect(this.response.body.comments).toBeDefined();
  expect(Array.isArray(this.response.body.comments)).toBeTruthy();
});

Then(
  'the response should be a list with at least {int} blogs',
  function (this: BloggerWorld, count: number) {
    expect(Array.isArray(this.response.body)).toBeTruthy();
    expect(this.response.body.length).toBeGreaterThanOrEqual(count);
  }
);

Then('the response should be a non-empty list', function (this: BloggerWorld) {
  expect(Array.isArray(this.response.body)).toBeTruthy();
  expect(this.response.body.length).toBeGreaterThan(0);
});

Then('the response should be an empty list', function (this: BloggerWorld) {
  expect(Array.isArray(this.response.body)).toBeTruthy();
  expect(this.response.body.length).toBe(0);
});

Then('every blog should have a title and content', function (this: BloggerWorld) {
  for (const blog of this.response.body) {
    expect(blog.title).toBeTruthy();
    expect(blog.blog).toBeTruthy();
  }
});

Then(
  'the search results should contain a blog matching {string}',
  function (this: BloggerWorld, keyword: string) {
    const found = this.response.body.some(
      (b: any) =>
        (b.title && b.title.includes(keyword)) || (b.blog && b.blog.includes(keyword))
    );
    expect(found).toBeTruthy();
  }
);

// ── Pagination Assertions ──

Then('the paged response should have at most {int} items', function (this: BloggerWorld, max: number) {
  expect(this.response.body.content).toBeDefined();
  expect(this.response.body.content.length).toBeLessThanOrEqual(max);
});

Then('the paged response should have {int} items', function (this: BloggerWorld, count: number) {
  expect(this.response.body.content.length).toBe(count);
});

Then('the paged response page number should be {int}', function (this: BloggerWorld, page: number) {
  expect(this.response.body.pageable.pageNumber).toBe(page);
});

Then('the paged response should be the first page', function (this: BloggerWorld) {
  expect(this.response.body.first).toBe(true);
});

Then('the paged response should not be the first page', function (this: BloggerWorld) {
  expect(this.response.body.first).toBe(false);
});

Then('the paged response should be empty', function (this: BloggerWorld) {
  expect(this.response.body.empty).toBe(true);
});
