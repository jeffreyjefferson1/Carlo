import { test, expect } from "@playwright/test";

test.describe("Public routes", () => {
  test("home redirects to sign-in", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/sign-in/);
  });

  test("sign-in page shows app branding", async ({ page }) => {
    await page.goto("/sign-in");
    await expect(page.getByRole("link", { name: /carlo/i })).toBeVisible();
  });
});
