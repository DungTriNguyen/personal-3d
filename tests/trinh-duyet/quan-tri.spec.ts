import AxeBuilder from "@axe-core/playwright";
import { expect, test, type APIRequestContext, type Page } from "@playwright/test";

/** Mỗi bài thử dùng một kho riêng. Chỉ có ở bản chạy trên máy (worker/index.ts). */
test.use({
  extraHTTPHeaders: async ({}, dung, info) => {
    await dung({ "x-kho": `${info.testId}-${info.retry}-${info.workerIndex}-${process.hrtime.bigint()}` });
  },
});

const mo = async (page: Page, man = "mon") => {
  await page.goto(`/quan-tri#/${man}`);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
};
const daLuu = (page: Page) => expect(page.getByRole("status").getByText("Đã lưu nháp")).toBeVisible();
/** Mở một phần của biểu mẫu nếu đang đóng. */
const moPhan = async (page: Page, ten: string) => {
  const p = page.locator("details", { has: page.locator("summary", { hasText: ten }) });
  if ((await p.getAttribute("open")) === null) await p.locator("summary").click();
  return p;
};
const nhap = async (request: APIRequestContext) =>
  (await (await request.get("/quan-tri/api/nhap")).json()) as {
    ban: number;
    muc: Record<string, { goc: Record<string, unknown> } | undefined>;
  };
const dsHien = (page: Page) => page.locator("ul").first().locator("li b").allTextContents();

test("sửa giá, đăng, rồi lấy lại bản cũ", async ({ page, request }) => {
  await mo(page, "mon/P3-24");
  await moPhan(page, "Tên và giá");
  const gia = page.locator("#o-vi-gia");
  await gia.fill("52000");
  await gia.blur();
  await expect(gia).toHaveValue("52.000");
  await daLuu(page);
  await page.reload();
  await moPhan(page, "Tên và giá");
  await expect(gia).toHaveValue("52.000");

  const dang = async (ghiChu: string) => {
    await page.getByRole("link", { name: /^Đăng/ }).click();
    await page.getByLabel(/Ghi chú/).fill(ghiChu);
    await page.getByRole("button", { name: "Đăng", exact: true }).click();
    await expect(page.getByText(ghiChu)).toBeVisible();
  };
  await page.getByRole("link", { name: /^Đăng/ }).click();
  await expect(page.getByRole("link", { name: /Thẻ quà khắc tên Đã sửa/ })).toBeVisible();
  await dang("Tăng giá thẻ quà");
  await expect(page.getByText(/chưa nối với Cloudflare/)).toBeVisible();
  await expect(page.getByText(/không có gì để đăng/)).toBeVisible();

  await page.goto("/quan-tri#/mon/P3-24");
  await moPhan(page, "Tên và giá");
  await gia.fill("60000");
  await daLuu(page);
  await dang("Tăng nữa");
  await page.getByRole("button", { name: "Lấy lại bản 1" }).click();
  await page.getByRole("button", { name: "Thay bản nháp" }).click();
  await expect(page.getByText("1 chỗ sẽ thay đổi")).toBeVisible();
  expect((await nhap(request)).muc["mon/P3-24"]?.goc.gia).toBe(52000);
});

test("đổi thứ tự bằng chuột và bằng phím, ẩn và hiện món", async ({ page, request }) => {
  await mo(page);
  const truoc = await dsHien(page);
  const nam = (i: number) => page.getByRole("button", { name: `Đổi chỗ ${truoc[i]!}` });
  await nam(0).focus();
  await page.keyboard.press("ArrowDown");
  await expect.poll(() => dsHien(page)).toEqual([truoc[1], truoc[0], ...truoc.slice(2)]);
  await expect(nam(0)).toBeFocused();

  // Kéo món đầu xuống dưới món thứ ba.
  const tu = (await nam(1).boundingBox())!;
  const toi = (await nam(2).boundingBox())!;
  await page.mouse.move(tu.x + 20, tu.y + 20);
  await page.mouse.down();
  await page.mouse.move(toi.x + 20, toi.y + toi.height - 4, { steps: 12 });
  await page.mouse.up();
  await expect.poll(() => dsHien(page)).toEqual([truoc[0], truoc[2], truoc[1], ...truoc.slice(3)]);

  await page.getByRole("button", { name: `Ẩn ${truoc[0]!}` }).click();
  await expect.poll(() => dsHien(page)).toEqual([truoc[2], truoc[1], ...truoc.slice(3)]);
  await daLuu(page);
  expect((await nhap(request)).muc["mo-ban"]).toHaveLength(truoc.length - 1);
});

test("tải ảnh, đánh dấu chỗ hiện tên, rồi xem thử thấy ảnh và tên", async ({ page, context }) => {
  await mo(page, "mon/P3-24");
  const [chon] = await Promise.all([
    page.waitForEvent("filechooser"),
    page.getByRole("button", { name: "Thêm ảnh" }).click(),
  ]);
  await chon.setFiles("brand/logo/bieu-tuong/icon-512.png");
  await expect(page.getByText(/chỉ ngang 512 px/)).toBeVisible();
  const anh = page.locator("#o-vi-anh > div").nth(2);
  await anh
    .getByLabel("Tả ảnh cho người không nhìn thấy và cho Google", { exact: true })
    .fill("Thẻ quà shop in thử, chưa có chữ");
  await anh.getByLabel(/tiếng Anh/).fill("A blank gift tag printed by the shop");
  await anh.getByLabel("Cho tên khách gõ hiện lên ảnh này").check();
  const khung = anh.getByRole("group", { name: /Chỗ hiện tên/ });
  await khung.focus();
  const x0 = await khung.evaluate((e) => (e as HTMLElement).style.left);
  await page.keyboard.press("ArrowRight");
  await expect.poll(() => khung.evaluate((e) => (e as HTMLElement).style.left)).not.toBe(x0);
  await anh.getByRole("button", { name: "Lên đầu" }).click();
  await daLuu(page);

  const [xem] = await Promise.all([context.waitForEvent("page"), page.getByRole("link", { name: "Xem thử" }).click()]);
  await expect(xem.getByRole("heading", { level: 1, name: "Thẻ quà khắc tên" })).toBeVisible();
  await expect(xem.locator("img").first()).toHaveAttribute("src", /\/quan-tri\/api\/anh\/the-qua-khac-ten-/);
  await expect
    .poll(() =>
      xem
        .locator("img")
        .first()
        .evaluate((i) => (i as HTMLImageElement).naturalWidth),
    )
    .toBe(512);
  // Sửa bên kia thì thẻ xem thử tự đổi theo.
  await moPhan(page, "Tên và giá");
  await page.getByLabel("Tên món", { exact: true }).fill("Thẻ quà mới");
  await expect(xem.getByRole("heading", { level: 1, name: "Thẻ quà mới" })).toBeVisible();
});

test("món mới, món thật thiếu ảnh và ngày sai thì chưa đăng được", async ({ page }) => {
  await mo(page);
  await page.getByRole("button", { name: "Thêm món" }).click();
  await page.getByLabel("Tên món").fill("Đồng hồ Gỗ");
  await page.getByRole("button", { name: "Tạo món" }).click();
  await expect(page.getByRole("heading", { level: 1, name: "Đồng hồ Gỗ" })).toBeVisible();
  await moPhan(page, "Tên và giá");
  await expect(page.getByLabel(/^Địa chỉ trang/)).toHaveValue("dong-ho-go");
  await page.getByRole("button", { name: /Xem chỗ cần sửa/ }).click();
  await expect(page.locator("[id^=o-][id$=-loi]").first()).toBeVisible();

  // Món mới đang ẩn thì không chặn, chỉ báo là để lại.
  await page.getByRole("link", { name: /^Đăng/ }).click();
  await expect(page.getByText(/để lại trong bản nháp.*Đồng hồ Gỗ/)).toBeVisible();
  await expect(page.getByRole("button", { name: "Đăng", exact: true })).toBeVisible();

  await page.goto("/quan-tri#/mon/P3-24");
  await (await moPhan(page, "Món thật")).getByLabel(/Shop đã in món này/).check();
  await page.goto("/quan-tri#/dip/tet");
  await page.getByLabel("Hạn đặt cuối").fill("2027-03-01");
  await expect(page.getByText(/Thứ tự phải là ngày mở/)).toBeVisible();
  await page.getByRole("link", { name: /^Đăng/ }).click();
  await expect(page.getByText(/Món thật phải có ảnh món thật/)).toBeVisible();
  await expect(page.getByRole("link", { name: /Tết.*Thứ tự phải là/ })).toBeVisible();
  await expect(page.getByRole("button", { name: "Đăng", exact: true })).toHaveCount(0);
});

test("link nhắn tin sai kênh thì báo, link đúng thì có nút mở thử", async ({ page }) => {
  await mo(page, "shop");
  const zalo = page.getByLabel(/^Zalo/);
  await zalo.fill("https://facebook.com/shop");
  await expect(page.getByText("Link chưa đúng, chép lại từ ứng dụng")).toBeVisible();
  await zalo.fill("https://zalo.me/0900000000");
  await expect(page.getByRole("link", { name: "Mở thử Zalo" })).toHaveAttribute("href", "https://zalo.me/0900000000");
});

test("hai máy cùng sửa thì máy lưu sau được báo, không đè lên nhau", async ({ page, request }) => {
  await mo(page);
  await daLuu(page);
  const { ban, muc } = await nhap(request);
  const doi = { "dieu-khoan": { ...(muc["dieu-khoan"] as object), baoHanhNgay: 90 } };
  const r = await request.put("/quan-tri/api/muc", {
    data: { ban, doi },
    headers: { origin: new URL(page.url()).origin },
  });
  expect(r.ok()).toBe(true);
  await page.getByRole("button", { name: /^Ẩn / }).first().click();
  await expect(page.getByRole("alert").getByText("vừa được sửa ở máy khác")).toBeVisible();
  await page.getByRole("button", { name: "Tải lại" }).click();
  await expect(page.getByRole("alert").getByText("vừa được sửa ở máy khác")).toHaveCount(0);
  await daLuu(page);
  await page.goto("/quan-tri#/shop");
  await expect(page.getByLabel(/^Bảo hành/)).toHaveValue("90");
});

test("lệnh ghi từ web khác bị từ chối, trang không lên Google", async ({ request }) => {
  const r = await request.post("/quan-tri/api/dang", { data: { ban: 0 }, headers: { origin: "https://vi-du.vn" } });
  expect(r.status()).toBe(403);
  const trang = await request.get("/quan-tri");
  expect(trang.headers()["x-robots-tag"]).toContain("noindex");
  expect(await (await request.get("/sitemap.xml")).text()).not.toContain("quan-tri");
});

for (const rong of [360, 1440])
  test(`các màn hình ở ${rong} px: không tràn ngang, vùng bấm đủ lớn, đọc được bằng trình đọc màn hình`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: rong, height: 800 });
    await mo(page);
    for (const man of ["mon", "mon/P3-24", "dip", "dip/tet", "shop", "dang"]) {
      await page.goto(`/quan-tri#/${man}`);
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      await page.evaluate(() => document.querySelectorAll("details").forEach((d) => (d.open = true)));
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), man).toBeLessThanOrEqual(0);
      const nho = await page.evaluate(() =>
        [
          ...document.querySelectorAll<HTMLElement>(
            "button, a, select, summary, input:not([type=checkbox], [type=file])",
          ),
        ]
          .map((e) => ({ e, r: e.getBoundingClientRect() }))
          .filter(({ r }) => r.width > 0 && (r.height < 43.5 || r.width < 24))
          .map(({ e }) => e.outerHTML.slice(0, 90)),
      );
      expect(nho, man).toEqual([]);
      const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
      expect(axe.violations.map((v) => `${man} ${v.id} ${v.nodes[0]?.html.slice(0, 120)}`)).toEqual([]);
    }
  });
