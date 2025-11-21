import { chromium } from "@playwright/test";

async function globalSetup() {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  // Đi tới trang auth
  await page.goto("https://ecommerce-dinh-27.vercel.app/auth");

  // Login
  await page.fill('input[type="email"]', "huynhdinh2k52707@gmail.com");
  await page.fill('input[type="password"]', "Dinh2kk5@");

  // Chờ tất cả các nút Login xuất hiện
  const loginButtons = page.locator("button", { hasText: "Login" });
  await loginButtons.nth(1).waitFor({ state: "visible" });

  // Click nút Login thứ 2
  await loginButtons.nth(1).click();

  // Chờ page chuyển hướng sau khi login thành công (tùy url của bạn)
  await page.waitForURL("https://ecommerce-dinh-27.vercel.app");

  // Lưu state
  await context.storageState({ path: "auth.json" });

  await browser.close();
}

export default globalSetup;
