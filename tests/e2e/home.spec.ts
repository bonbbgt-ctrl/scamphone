import { expect, test } from "@playwright/test";

test("trang chủ hiện ô tra cứu", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("/admin chuyển về đăng nhập khi chưa đăng nhập", async ({ page }) => {
  await page.goto("/admin");
  await expect(page).toHaveURL(/login/);
});
