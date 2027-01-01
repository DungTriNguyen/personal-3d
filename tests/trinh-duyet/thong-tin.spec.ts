import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });

test("lưu hai món, sửa số lượng, gửi shop một lời nhắn", async ({ page }) => {
  await page.goto("/mon/hop-nam-cham-khac-ten?ten=Nh%C3%A0%20An", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Lưu vào danh sách" }).click();
  await expect(page.locator("main")).toContainText("Danh sách của bạn có 1 món");
  await page.goto("/mon/the-qua-khac-ten?ten=An&sl=3", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Lưu vào danh sách" }).click();
  await page.getByRole("link", { name: "Xem danh sách" }).click();

  await expect(page).toHaveURL(/\/danh-sach$/);
  const dong = page.locator("main li").filter({ hasText: "Hộp nam châm khắc tên" });
  await dong.getByRole("button", { name: "Thêm một" }).click();
  await expect(page.locator("main")).toContainText("775.000đ");
  await page.getByRole("button", { name: "Gửi shop cả 2 món" }).click();
  const loi = page.getByRole("dialog").getByRole("textbox");
  await expect(loi).toHaveValue(/1\. Hộp nam châm khắc tên \(P3-27\)\nChữ: Nhà An\. .*số lượng 2/);
  await expect(loi).toHaveValue(/2\. Thẻ quà khắc tên \(P3-24\)/);
  await page.keyboard.press("Escape");

  await page.reload();
  await expect(dong.getByRole("status").or(dong.locator("output"))).toHaveText("2");
  await dong.getByRole("button", { name: /^Bỏ/ }).click();
  await expect(dong).toHaveCount(0);
  await page.getByRole("button", { name: /^Bỏ/ }).click();
  await expect(page.getByRole("heading", { name: "Chưa lưu món nào" })).toBeVisible();
});

test("danh sách có món thì không tràn ngang và đạt tiếp cận ở 360 px", async ({ page }) => {
  const mon = (slug: string, chu: string, kieu: string, mau: string, soLuong: number) => ({
    slug,
    chon: { chu, kieu, mau, soLuong },
  });
  const ds = [
    mon("bang-ten-cua-nha", "Gia đình Nguyễn Hoàng Phương Uyên", "noi", "trang-nga", 99),
    mon("the-qua-khac-ten", "", "noi", "trang-nga", 1),
  ];
  await page.addInitScript((x) => localStorage.setItem("p3-danh-sach", x), JSON.stringify(ds));
  await page.setViewportSize({ width: 360, height: 640 });
  await page.goto("/danh-sach", { waitUntil: "networkidle" });
  await expect(page.locator("main li").filter({ has: page.locator("output") })).toHaveCount(2);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBe(0);
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((v) => `${v.id}: ${v.nodes[0]?.target.join(" ")}`)).toEqual([]);
});

test("danh sách trong máy bị hỏng thì trang vẫn mở được", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("p3-danh-sach", '[{"slug":"khong-co","chon":{}},7'));
  await page.goto("/danh-sach");
  await expect(page.getByRole("heading", { name: "Chưa lưu món nào" })).toBeVisible();
});

test("món shop không còn nhận thì khách dọn được khỏi danh sách", async ({ page }) => {
  await page.goto("/danh-sach");
  await page.evaluate(() => {
    const chon = { chu: "An", kieu: "noi", mau: "trang-nga", soLuong: 1 };
    localStorage.setItem(
      "p3-danh-sach",
      JSON.stringify([
        { slug: "mon-cu", chon },
        { slug: "the-qua-khac-ten", chon },
      ]),
    );
  });
  // Không đợi mạng rảnh: tải lại lúc trang cũ còn đang tải trước thì Playwright đếm sót, đợi mãi không xong.
  await page.reload();
  await expect(page.locator("main")).toContainText("1 món đã lưu nay shop không còn nhận");
  await page.getByRole("button", { name: "Dọn món đó" }).click();
  await expect(page.locator("main")).not.toContainText("không còn nhận");
  await expect(page.getByRole("button", { name: "Gửi shop món này" })).toBeVisible();
  const con = await page.evaluate(() => localStorage.getItem("p3-danh-sach"));
  expect(con).not.toContain("mon-cu");
});

test("chân trang và trang Liên hệ có khối người bán", async ({ page }) => {
  await page.goto("/lien-he");
  for (const cho of ["main", "footer"]) {
    const khoi = page.locator(cho);
    await expect(khoi.getByRole("heading", { name: "Người bán" })).toBeVisible();
    for (const muc of ["Tên", "Địa chỉ", "Mã số thuế"])
      await expect(khoi.locator("dt", { hasText: new RegExp(`^${muc}$`) })).toHaveCount(1);
  }
});

test("trang làm riêng ghép các ô thành lời nhắn", async ({ page }) => {
  await page.goto("/lam-rieng", { waitUntil: "networkidle" });
  await page.getByLabel("Bạn cần món gì").fill("Kệ chìa khóa");
  await page.getByLabel("Cần trước ngày").fill("2027-03-08");
  await page.getByRole("button", { name: "Soạn lời nhắn" }).click();
  await expect(page.getByRole("dialog").getByRole("textbox")).toHaveValue(/Cần trước ngày: 8\/3\/2027$/);
  await page.keyboard.press("Escape");
  await page.getByRole("radio", { name: "Hình phác tay" }).check();
  await page.getByRole("button", { name: "Soạn lời nhắn" }).click();
  await expect(page.getByRole("dialog").getByRole("textbox")).toHaveValue(
    /Món: Kệ chìa khóa\nCần trước ngày: 8\/3\/2027\n\nMình gửi hình phác tay/,
  );
});

test("chọn lời chúc thì mang câu đó sang trang món", async ({ page }) => {
  await page.goto("/goi-y/loi-chuc-tan-gia", { waitUntil: "networkidle" });
  await page.getByRole("radio", { name: "Hộp nam châm khắc tên" }).check();
  await page.getByRole("radio", { name: "Nhà là nơi để về" }).check();
  await expect(page.getByLabel("Hoặc gõ câu của bạn")).toHaveValue("Nhà là nơi để về");
  await page.getByRole("link", { name: "Mở món với câu này" }).click();
  await expect(page.getByLabel("Tên trên nắp hộp")).toHaveValue("Nhà là nơi để về");
});

test.describe("tắt JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("bài viết, chính sách, hỏi đáp vẫn đọc được", async ({ page }) => {
    await page.goto("/goi-y/loi-chuc-tan-gia");
    await expect(page.locator("main")).toContainText("Nhà là nơi để về");
    await page.goto("/chinh-sach/doi-tra");
    await expect(page.locator("main")).toContainText("trong 7 ngày");
    await page.goto("/hoi-dap");
    await expect(page.locator("details")).not.toHaveCount(0);
    await page.goto("/danh-sach");
    await expect(page.locator("main")).toContainText("cần bật JavaScript");
  });
});
