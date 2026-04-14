// Placeholder Playwright smoke test for demo login
// Requires Playwright to be installed as a devDependency

const { test, expect } = require("@playwright/test");

test("demo login smoke test", async ({ page }) => {
  await page.goto("http://localhost:5173");
  await page.fill('input[name="email"]', "test@example.com");
  await page.fill('input[name="password"]', "password");
  await page.click('button[type="submit"]');
  await expect(page.locator("text=Welcome")).toBeVisible();
});
