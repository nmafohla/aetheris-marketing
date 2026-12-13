const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

async function expectClean(page) {
  await page.waitForFunction(() => document.getAnimations().every((a) => a.playState !== 'running'));
  const results = await new AxeBuilder({ page }).analyze();
  const summary = results.violations.map((item) => `${item.id}: ${item.help}`).join('\n');
  expect(summary, summary).toBe('');
}

test('the home page has no axe violations', async ({ page }) => {
  await page.goto('/');
  await expectClean(page);
  await page.setViewportSize({ width: 375, height: 812 });
  await expectClean(page);
});

test('the 404 page has no axe violations', async ({ page }) => {
  await page.goto('/404.html');
  await expectClean(page);
});
