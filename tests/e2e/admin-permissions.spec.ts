import { expect, test, type Page } from "@playwright/test";

// Cần chạy sau `npm run setup` (có tài khoản admin@checkso.local mặc định).
const ADMIN = { email: "admin@checkso.local", password: "ChangeMe!2026" };

async function login(page: Page, email: string, password: string) {
  await page.goto("/login");
  await page.getByPlaceholder("Email").fill(email);
  await page.getByPlaceholder("Mật khẩu").fill(password);
  await page.getByRole("button", { name: "Đăng nhập" }).click();
  await page.waitForURL("/");
}

test("người dùng thường không vào được /admin", async ({ page }) => {
  const email = `user${Date.now()}@example.com`;
  await page.goto("/register");
  await page.getByPlaceholder("Tên hiển thị").fill("Người thử");
  await page.getByPlaceholder("Email").fill(email);
  await page.getByPlaceholder("Mật khẩu").fill("matkhau123");
  await page.getByRole("button", { name: "Đăng ký" }).click();
  await page.waitForURL("/");
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/$/);
});

test("super_admin vào được /admin và các trang quản trị", async ({ page }) => {
  await login(page, ADMIN.email, ADMIN.password);
  for (const [path, heading] of [["/admin", "Tổng quan"], ["/admin/reports", "Duyệt báo cáo"], ["/admin/users", "Người dùng & vai trò"], ["/admin/settings", "Cấu hình"]]) {
    await page.goto(path!);
    await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
  }
});
