import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

const anhCanvas = (s: string) => `[...document.querySelectorAll('${s}')].map((c) => c.toDataURL().length).join()`;

test("gõ tên ở trang chủ thì chữ trên đèn đổi, tên đi theo sang trang bảng tên", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const truoc = await page.evaluate(anhCanvas(".phong-den canvas"));
  await page.getByLabel("Gõ tên để thấy trên chụp đèn").fill("Bảo Châu");
  await expect.poll(() => page.evaluate(anhCanvas(".phong-den canvas"))).not.toBe(truoc);
  await page.getByRole("link", { name: "Khắc tên này lên bảng tên" }).click();
  await expect(page).toHaveURL(/\/mon\/bang-ten-de-ban/);
  await expect(page.getByLabel("Tên trên bảng")).toHaveValue("Bảo Châu");
});

test("chọn kiểu, số lượng thì giá và mã đổi, lời nhắn ghi đủ", async ({ page }) => {
  await page.goto("/mon/bang-ten-de-ban", { waitUntil: "networkidle" });
  await page.getByLabel("Tên trên bảng").fill("Minh Khôi");
  await page.getByRole("radio", { name: /Khắc nổi/ }).check();
  await page.getByRole("button", { name: "Thêm một" }).click();
  await expect(page.locator("main")).toContainText("400.000đ");
  await page.getByRole("button", { name: "Nhắn shop đặt món này" }).click();
  const loi = page.getByRole("dialog").getByRole("textbox");
  await expect(loi).toHaveValue(/Chữ cần khắc: Minh Khôi/);
  await expect(loi).toHaveValue(/Khắc nổi.*Số lượng: 2/);
  const tin = await loi.inputValue();
  const ma = /Mã đối chiếu: (\S+)/.exec(tin)![1]!;
  const link = new URL(/Xem lại: (\S+)/.exec(tin)![1]!);

  await page.goto(link.pathname + link.search, { waitUntil: "networkidle" });
  await expect(page.getByRole("heading", { level: 2, name: /Minh Khôi/ })).toBeVisible();
  await expect(page.locator("main")).toContainText(ma);
  await expect(page.locator("main")).toContainText("400.000đ");
});

for (const [duong, nhan, hinh] of [
  ["/", "Gõ tên để thấy trên chụp đèn", ".phong-den canvas"],
  ["/mon/bang-ten-de-ban", "Tên trên bảng", ".phien canvas"],
  ["/mon/den-chup-gan", "Tên trên chụp đèn", ".phong-den canvas"],
] as const)
  test(`bàn phím đang mở ở ${duong} thì thấy cả chữ trên hình và ô đang gõ`, async ({ page }) => {
    await page.goto(duong, { waitUntil: "networkidle" });
    // Bàn phím chiếm chừng 350 px, trình duyệt trong Zalo và Facebook co luôn khung trang lại.
    await page.setViewportSize({ width: 390, height: 494 });
    const o = page.getByLabel(nhan);
    await o.tap();
    await expect(page.locator(".thanh-day")).toBeHidden();
    // Tâm của hình phải nằm dưới thanh đầu trang và trên ô gõ, đó là chỗ có chữ.
    await expect
      .poll(async () => {
        const h = (await page.locator(hinh).boundingBox())!;
        const g = (await o.boundingBox())!;
        const giua = h.y + h.height / 2;
        return giua > 80 && giua < g.y && g.y + g.height <= 494;
      })
      .toBe(true);
  });

test("link sửa bậy thì vẫn mở được bản mặc định", async ({ page }) => {
  await page.goto("/xem/bang-ten-de-ban?ten=%3Cimg%20src%3Dx%3E&kieu=la&mau=xanh&sl=-5", { waitUntil: "networkidle" });
  await expect(page.locator("main")).toContainText("Khắc chìm");
  expect(await page.locator("main img[src=x]").count()).toBe(0);
});

test("món sắp có không cho đặt, chỉ nhận báo tin", async ({ page }) => {
  await page.goto("/mon/den-chup-gan");
  await expect(page.locator("main")).toContainText("chưa nhận đặt");
  await expect(page.getByRole("button", { name: "Nhắn shop đặt món này" })).toHaveCount(0);
  await page.getByRole("button", { name: "Báo tôi khi có món này" }).click();
  await expect(page.getByRole("dialog").getByRole("textbox")).toHaveValue(/nhận đặt thì báo mình/);
});

test("thực đơn điện thoại mở, đóng bằng Esc, chọn thì sang trang", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  const mo = page.getByRole("button", { name: "Mở thực đơn" });
  await mo.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(mo).toBeFocused();
  await mo.click();
  await page.getByRole("dialog").getByRole("link", { name: "Tân gia" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("ân gia");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("lọc món theo dịp", async ({ page }) => {
  await page.goto("/mon", { waitUntil: "networkidle" });
  await expect(page.locator(".luoi-mon > li")).toHaveCount(21);
  await page.getByRole("button", { name: "Tết Đinh Mùi" }).click();
  await expect(page.locator(".luoi-mon > li")).toHaveCount(8);
});

test.describe("tắt JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("vẫn đọc được giá, thông số và link sang trang khác", async ({ page }) => {
    await page.goto("/mon/bang-ten-de-ban");
    await expect(page.locator("main")).toContainText("180.000đ");
    await expect(page.locator("main")).toContainText("Chiều dài chỉnh theo tên");
    await page.goto("/mon");
    await expect(page.locator(".luoi-mon a")).toHaveCount(21);
  });
});
