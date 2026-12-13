const { test, expect } = require('@playwright/test');

const anchors = [
  ['#features', 'Everything a school needs'],
  ['#pricing', 'Simple pricing'],
  ['#contact', 'Get started'],
];

async function openMenuIfNeeded(page) {
  const toggle = page.locator('.nav-toggle');
  if (await toggle.isVisible()) {
    await toggle.click();
    await expect(page.locator('#nav-links')).toBeVisible();
  }
}

test('the public page has no access gate', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('#pw')).toHaveCount(0);
  const html = await page.content();
  expect(html).not.toMatch(/getElementById\(['"]pw['"]\)/);
  expect(html).not.toMatch(/===['"]schools['"]/);
});

test('the mobile menu opens, closes on Escape, and returns focus', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  const toggle = page.locator('.nav-toggle');
  await expect(toggle).toHaveAttribute('aria-controls', 'nav-links');
  await toggle.click();
  await expect(page.locator('#nav-links')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#nav-links')).toBeHidden();
  await expect(toggle).toBeFocused();
});

test('feature, pricing, and contact headings clear the sticky nav', async ({ page }) => {
  for (const width of [1280, 375]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/');
    for (const [href, name] of anchors) {
      await openMenuIfNeeded(page);
      await page.locator(`#nav-links a[href="${href}"]`).click();
      const heading = page.getByRole('heading', { name });
      await expect(heading).toBeVisible();
      const top = await heading.evaluate((el) => el.getBoundingClientRect().top);
      const navBottom = await page.locator('nav').evaluate((el) => el.getBoundingClientRect().bottom);
      expect(top, `${name} at ${width}px`).toBeGreaterThanOrEqual(navBottom - 1);
    }
  }
});

test('demo links point at the live school app', async ({ page }) => {
  await page.goto('/');
  const hrefs = await page.locator('a').evaluateAll((links) => links.map((link) => link.href));
  const demo = hrefs.filter((href) => href.startsWith('https://school.hakili.online'));
  expect(demo.length).toBeGreaterThan(0);
  for (const href of demo) expect(href).toBe('https://school.hakili.online/');
});

test('the contact form stays invalid until the required fields are filled', async ({ page }) => {
  await page.goto('/');
  await page.locator('#contact-form button[type="submit"]').click();
  const schoolNameValid = await page.locator('#school-name').evaluate((el) => el.checkValidity());
  expect(schoolNameValid).toBe(false);
  await expect(page.locator('#contact-status')).toBeHidden();
  await expect(page.locator('a[href="mailto:marketing@hakili.co.zw"]')).toBeVisible();
});

test('the 404 page, favicon, robots, and sitemap are present', async ({ page }) => {
  await page.goto('/404.html');
  await expect(page.locator('h1')).toHaveText('Page not found');
  for (const path of ['/favicon.svg', '/robots.txt', '/sitemap.xml', '/og.jpg']) {
    const response = await page.request.get(path);
    expect(response.status(), path).toBe(200);
  }
  expect(await (await page.request.get('/robots.txt')).text()).toContain('Sitemap:');
  expect(await (await page.request.get('/sitemap.xml')).text()).toContain('https://schools.hakili.online/');
});

test('a phone-width page does not scroll sideways', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  await page.locator('img[src="dashboard.jpg"]').evaluate((img) => img.decode());
  const extra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(extra).toBeLessThanOrEqual(1);
});

test('the footer uses the legal company name and no other variant', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('footer')).toContainText('Hakili Tech (Pvt) Ltd');
  const text = await page.locator('body').innerText();
  expect(text).not.toMatch(/Hakili Zim|Achille|Aetheris by Hakili/i);
  const dash = page.locator('img[src="dashboard.jpg"]');
  await expect(dash).toHaveAttribute('loading', 'lazy');
  await expect(dash).toHaveAttribute('width', '1440');
  await expect(dash).toHaveAttribute('height', '900');
});
