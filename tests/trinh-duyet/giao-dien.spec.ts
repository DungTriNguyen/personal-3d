import { expect, test, type Page } from "@playwright/test";

const mauNen = (page: Page) => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
const mauThanh = (page: Page) => page.locator('meta[name="theme-color"]').getAttribute("content");
const TOI = "rgb(23, 16, 13)";
const SANG = "rgb(239, 227, 207)";

test("mặc định là giao diện tối, kể cả khi máy đang để sáng", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/mon");
  expect(await mauNen(page)).toBe(TOI);
});

test("đổi sang sáng thì nhớ cho trang sau và lần sau", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/mon");
  await page.getByRole("button", { name: "Đổi sang giao diện sáng" }).click();
  expect(await mauNen(page)).toBe(SANG);
  await expect.poll(() => mauThanh(page)).toBe("#efe3cf");
  await expect(page.locator("header img:visible")).toHaveAttribute("src", /nen-sang/);

  await page.locator("header nav a[href='/cach-dat']").click();
  await expect(page).toHaveURL(/\/cach-dat$/);
  expect(await mauNen(page)).toBe(SANG);

  await page.reload();
  expect(await mauNen(page)).toBe(SANG);
  await page.getByRole("button", { name: "Đổi sang giao diện tối" }).click();
  expect(await mauNen(page)).toBe(TOI);
});

test("mở lại trang thì sáng ngay từ khung hình đầu, không nháy màu tối", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("p3-giao-dien", "sang"));
  // Chặn mã của web: chỉ còn đoạn đặt giao diện nằm sẵn trong trang.
  await page.route(/\/_next\/static\/.*\.js/, (r) => r.abort());
  await page.goto("/");
  expect(await mauNen(page)).toBe(SANG);
});

test("điện thoại đổi được ngay trên đầu trang, trang Tết vẫn nền đỏ", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/chu-de/tet");
  const mauTet = () => page.evaluate(() => getComputedStyle(document.querySelector("main > div")!).backgroundColor);
  const truoc = await mauTet();
  await page.getByRole("button", { name: "Đổi sang giao diện sáng" }).click();
  expect(await mauNen(page)).toBe(SANG);
  expect(await mauTet()).toBe(truoc);
});
