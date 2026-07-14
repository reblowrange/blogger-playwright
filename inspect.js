const { chromium } = require('@playwright/test');
const { request } = require('@playwright/test');

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('http://localhost:4200/blogs');
  await p.waitForLoadState('networkidle');

  // Open login dialog
  await p.locator('nb-action').first().click({ force: true });
  await p.waitForTimeout(1000);

  // Fill login form - first register a user via API
  const api = await request.newContext({ baseURL: 'http://localhost:8081' });
  const username = 'inspect_' + Date.now();
  const regRes = await api.post('/sign-up', {
    data: { firstName: 'Inspect', lastName: 'User', email: username + '@test.com', username, password: 'Test@1234', roles: 'ROLE_BLOGGER' }
  });
  const regBody = await regRes.json();
  console.log('Registered:', regBody.username);

  // Fill login form (front of flip card)
  await p.locator('nb-card-front input[formcontrolname="username"]').fill(username);
  await p.locator('nb-card-front input[formcontrolname="password"]').fill('Test@1234');
  await p.locator('nb-card-front button:has-text("Login")').click();
  await p.waitForTimeout(3000);

  console.log('URL after login:', p.url());
  
  // Get nav state after login
  const navHtml = await p.locator('nav').innerHTML();
  console.log('\n=== NAV AFTER LOGIN ===');
  console.log(navHtml.substring(0, 3000));

  // Check nb-actions after login
  const actions = await p.locator('nb-action').evaluateAll(els => els.map(e => e.textContent.trim()));
  console.log('\n=== ACTIONS ===');
  console.log(JSON.stringify(actions));

  await api.dispose();
  await b.close();
})();
