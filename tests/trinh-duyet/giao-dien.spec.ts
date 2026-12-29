import { expect, test, type Page } from "@playwright/test";

const mauNen = (page: Page) => page.evaluate(() => getComputedStyle(document.body).backgroundColor);
const mauThanh = (page: Page) => page.locator('meta[name="theme-color"]').getAttribute("content");
const TOI = "rgb(18, 36, 31)";
const SANG = "rgb(247, 251, 249)";

test("mặc định là giao diện sáng, kể cả khi máy đang để tối", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/mon");
  expect(await mauNen(page)).toBe(SANG);
});

test("đổi sang tối thì nhớ cho trang sau và lần sau", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/mon");
  await page.getByRole("button", { name: "Đổi sang giao diện tối" }).click();
  expect(await mauNen(page)).toBe(TOI);
  await expect.poll(() => mauThanh(page)).toBe("#12241f");
  await expect(page.locator("header img:visible")).toHaveAttribute("src", /nen-toi/);

  await page.locator("header nav a[href='/cach-dat']").click();
  await expect(page).toHaveURL(/\/cach-dat$/);
  expect(await mauNen(page)).toBe(TOI);

  await page.reload();
  expect(await mauNen(page)).toBe(TOI);
  await page.getByRole("button", { name: "Đổi sang giao diện sáng" }).click();
  expect(await mauNen(page)).toBe(SANG);
});

test("mở lại trang thì tối ngay từ khung hình đầu, không nháy màu sáng", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("p3-giao-dien", "toi"));
  // Chặn mã của web: chỉ còn đoạn đặt giao diện nằm sẵn trong trang.
  await page.route(/\/_next\/static\/.*\.js/, (r) => r.abort());
  await page.goto("/");
  expect(await mauNen(page)).toBe(TOI);
});

test("trang Tết đổi màu nhấn, nền vẫn theo giao diện", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/chu-de/tet");
  const xem = () =>
    page.evaluate(() => {
      const s = getComputedStyle(document.querySelector("main > div")!);
      return [s.backgroundColor, s.getPropertyValue("--nhan").trim()];
    });
  expect(await xem()).toEqual([SANG, "#b8261c"]);
  await page.getByRole("button", { name: "Đổi sang giao diện tối" }).click();
  expect(await xem()).toEqual([TOI, "#f59a8e"]);
});
