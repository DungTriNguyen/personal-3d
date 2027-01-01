import { describe, expect, it } from "vitest";
import chuDe from "@/content/chu-de.json";
import mon from "@/content/mon.json";
import moBan from "@/content/mo-ban.json";
import nguonAnh from "@/content/nguon-anh.json";
import mau from "@/content/mau-nhua.json";
import anh from "@/content/anh.json";
import hoiDap from "@/content/hoi-dap.json";
import dieuKhoan from "@/content/dieu-khoan.json";
import chinhSach from "@/content/chinh-sach.json";
import goiY from "@/content/goi-y.json";
import { getKho, taoKho, type Kho } from "@/data";
import { chonAnhDauTrang } from "@/domain/mon";
import { diaChiCu } from "../../scripts/dia-chi-cu";

/** Các bài thử luật dùng đủ mọi món, kể cả món đang ẩn. */
const moHet = mon.map((m) => m.ma);
const tho = { mon, moBan, dip: chuDe, mau, anh, hoiDap, dieuKhoan, chinhSach, goiY, nguonAnh };
const bangTen = mon.find((m) => m.slug === "bang-ten-de-ban")!;
const den = mon.find((m) => m.slug === "den-chup-gan")!;
/** Thay một món rồi dựng lại kho dữ liệu. */
const voi = (goc: { slug: string }, sua: object) => () =>
  taoKho({ ...tho, mon: mon.map((m) => (m.slug === goc.slug ? { ...m, ...sua } : m)) });
const that = { demo: false, ngayInThu: "2027-01-10" };

describe("dữ liệu đang dùng", () => {
  it("qua hết phần kiểm, và ẩn dịp chưa đủ 3 món", async () => {
    expect((await getKho("vi").dsDip()).length).toBeGreaterThanOrEqual(5);
    expect((await getKho("vi").dsDip()).map((d) => d.slug)).not.toContain("cuoi");
    const con2 = mon.filter((m) => m.dip.includes("den") && m.trangThai === "nhan-dat").slice(2);
    const it2 = taoKho({
      ...tho,
      moBan: moHet,
      mon: mon.map((m) => (con2.includes(m) ? { ...m, trangThai: "sap-co" } : m)),
    });
    expect((await it2.dsDip()).map((d) => d.slug)).not.toContain("den");
    expect(await it2.dip("den")).toBeNull();
  });
  it("mẫu của người khác thì ghi đủ tác giả, link gốc và giấy phép cho bán, cho sửa", async () => {
    for (const m of await getKho("vi").dsMon()) expect(Boolean(m.thietKe)).toBe(m.quyenThietKe === "giay-phep-ban");
  });
  it("món có điện chưa có giấy thì chỉ ở trạng thái sắp có", async () => {
    for (const m of await getKho("vi").dsMon()) if (m.coDien && !m.hopQuy) expect(m.trangThai).toBe("sap-co");
  });
});

describe("dữ liệu sai thì dừng", () => {
  it("mở bán đèn khi chưa có giấy hợp quy", () => {
    expect(voi(den, { trangThai: "nhan-dat" })).toThrow(/hợp quy/);
  });
  it("món thật còn ảnh mượn, thiếu ảnh thật hoặc thiếu ngày in thử", () => {
    expect(voi(bangTen, that)).toThrow(/ảnh món thật/);
    const anhThat = [{ ...bangTen.anh[0], loai: "that" }];
    expect(voi(bangTen, { ...that, anh: anhThat, ngayInThu: undefined })).toThrow(/ngày in thử/);
    expect(voi(bangTen, { ...that, anh: anhThat })).not.toThrow();
  });
  it("thiếu tiêu đề, thiếu lời tả ảnh, thiếu ảnh, sai dịp, sai màu, trùng địa chỉ", () => {
    expect(voi(bangTen, { seo: { tieuDe: "", moTa: bangTen.seo.moTa } })).toThrow();
    expect(voi(bangTen, { anh: [{ ...bangTen.anh[0], ta: "" }] })).toThrow();
    expect(voi(bangTen, { anh: [{ ...bangTen.anh[0], tep: "khong-co" }] })).toThrow(/npm run anh/);
    expect(voi(bangTen, { dip: ["khong-co"] })).toThrow(/không có dịp/);
    expect(voi(bangTen, { mau: ["khong-co"] })).toThrow(/không có màu/);
    expect(voi(bangTen, { slug: "hop-khac-ten" })).toThrow(/trùng/);
  });
});

describe("mẫu lấy theo giấy phép", () => {
  it("dừng khi thiếu tác giả, khi giấy phép cấm bán hoặc cấm sửa", () => {
    expect(voi(bangTen, { thietKe: undefined })).toThrow(/tác giả/);
    expect(voi(bangTen, { quyenThietKe: "tu-ve" })).toThrow(/tác giả/);
    for (const giayPhep of ["CC BY-NC 4.0", "CC BY-ND 4.0", "CC BY-NC-SA 4.0"])
      expect(voi(bangTen, { thietKe: { ...bangTen.thietKe, giayPhep } })).toThrow();
  });
  it("món thật không dùng ảnh của tác giả mẫu, phải là ảnh món shop in", () => {
    const anh = [
      { ...bangTen.anh[0], loai: "that" },
      { ...bangTen.anh[0], loai: "tac-gia" },
    ];
    expect(voi(bangTen, { ...that, anh })).toThrow(/ảnh của người khác/);
  });
});

describe("bài viết và chính sách", () => {
  it("điền con số từ dieu-khoan.json, không để sót dấu ngoặc", async () => {
    const chu = JSON.stringify(
      await Promise.all([getKho("vi").dsChinhSach(), getKho("vi").dsBai(), getKho("vi").hoiDap()]),
    );
    expect(chu).not.toMatch(/\{\w+\}/);
    expect(chu).toContain(`cọc ${dieuKhoan.datCocPhanTram}%`);
    const sai = [{ ...hoiDap[0], dap: "Shop bảo hành {baoHanh} ngày cho mọi món." }];
    expect(() => taoKho({ ...tho, hoiDap: sai })).toThrow(/baoHanh/);
  });
  /** Các món được xếp vào mục theo khoảng giá của bài đầu tiên. */
  const monTheoGia = async (kho: Kho) =>
    (await kho.dsBai())[0]!.muc.filter((m) => m.gia).flatMap((m) => m.mon.map((x) => x.slug));
  it("món đổi giá ra ngoài khoảng thì bài viết thôi xếp món đó vào mục", async () => {
    expect(await monTheoGia(getKho("vi"))).toContain("so-nha");
    expect(await monTheoGia(voi({ slug: "so-nha" }, { gia: 155000 })())).not.toContain("so-nha");
  });
  it("câu gợi ý khắc phải khắc được", () => {
    const khac = { ...goiY[1]!.khac!, nhom: [{ ten: "Thử", cau: ["Nhà mới ♥", "An cư"] }] };
    expect(() => taoKho({ ...tho, goiY: [{ ...goiY[1], khac }] })).toThrow(/không khắc được/);
  });
});

describe("địa chỉ cũ", () => {
  it("đổi tên thì chuyển hướng vĩnh viễn, món và dịp đang ẩn thì chuyển tạm về tất cả món", async () => {
    const { mkdtempSync, writeFileSync } = await import("node:fs");
    const thuMuc = mkdtempSync("/tmp/dia-chi-cu-");
    const ghi = (ten: string, d: unknown) => writeFileSync(`${thuMuc}/${ten}.json`, JSON.stringify(d));
    const moi = { ma: "A", dip: ["tet"], trangThai: "nhan-dat" };
    ghi("mon", [
      { ...moi, slug: "moi", slugCu: ["cu"] },
      { ...moi, slug: "moi-2", ma: "B" },
      { ...moi, slug: "moi-3", ma: "C" },
      { ...moi, slug: "an", ma: "D", dip: ["cuoi"] },
    ]);
    ghi("mo-ban", ["A", "B", "C"]);
    ghi("chu-de", [{ slug: "tet" }, { slug: "cuoi" }]);
    for (const t of ["goi-y", "chinh-sach"]) ghi(t, [{ slug: "tet" }]);
    const an = (source: string) => [
      { source, destination: "/mon", permanent: false },
      { source: `/en${source}`, destination: "/en/mon", permanent: false },
    ];
    expect(diaChiCu(thuMuc)).toEqual([
      ...an("/mon/an"),
      ...an("/xem/an"),
      ...an("/chu-de/cuoi"),
      { source: "/mon/cu", destination: "/mon/moi", permanent: true },
      { source: "/en/mon/cu", destination: "/en/mon/moi", permanent: true },
    ]);
  });
});

describe("món đang hiện", () => {
  it("web chỉ ra các món trong mo-ban.json, theo đúng thứ tự", async () => {
    const ds = await getKho("vi").dsMon();
    expect(ds.map((m) => m.ma)).toEqual(moBan);
    expect(await getKho("vi").mon("den-chup-gan")).toBeNull();
  });
  it("mã sai hoặc ghi hai lần thì dừng", () => {
    expect(() => taoKho({ ...tho, moBan: ["P3-99"] })).toThrow(/không có món P3-99/);
    expect(() => taoKho({ ...tho, moBan: ["P3-01", "P3-01"] })).toThrow(/hai lần/);
  });
  it("bài viết nhắc món đang ẩn thì bỏ món đó khỏi bài, nhắc món không có thì dừng", async () => {
    const an = taoKho({ ...tho, moBan: moBan.filter((x) => x !== "P3-44") });
    expect(JSON.stringify((await an.dsBai()).map((b) => b.muc))).not.toContain('"slug":"so-nha"');
    const khac = { ...goiY[1]!.khac!, mon: ["khong-co"] };
    expect(() => taoKho({ ...tho, goiY: [{ ...goiY[1], khac }] })).toThrow(/không có món khong-co/);
  });
});

describe("ảnh món thật", () => {
  const anh0 = bangTen.anh[0]!;
  const choTen = { x: 20, y: 40, rong: 50, cao: 20, mauChu: "#ffffff" };
  const anhLa = (sua: object) => voi(bangTen, { anh: [{ ...anh0, ...sua }] });
  it("ảnh đầu trang phải là ảnh shop chụp, món mang tên tiếng Việt có dấu", () => {
    expect(anhLa({ dauTrang: true, tenTrongAnh: "Bảo Châu" })).toThrow(/shop đã in/);
    expect(anhLa({ loai: "that", dauTrang: true, tenTrongAnh: "Mason" })).toThrow(/có dấu/);
    expect(anhLa({ loai: "that", dauTrang: true })).toThrow(/có dấu/);
    expect(anhLa({ loai: "that", dauTrang: true, tenTrongAnh: "Bảo Châu" })).not.toThrow();
  });
  it("có ảnh đầu trang thật thì dùng, chưa có thì lấy món dự phòng", async () => {
    const dau = chonAnhDauTrang(await getKho("vi").dsMon(), "the-qua-khac-ten");
    expect(dau?.anh.tep).toBe("the-qua-khac-ten-1");
    const co = anhLa({ loai: "that", dauTrang: true, tenTrongAnh: "Bảo Châu" })();
    expect(chonAnhDauTrang(await co.dsMon(), "the-qua-khac-ten")?.mon.slug).toBe("bang-ten-de-ban");
  });
  it("cả web chỉ một ảnh đầu trang", () => {
    const a = { ...anh0, loai: "that", dauTrang: true, tenTrongAnh: "Bảo Châu" };
    expect(voi(bangTen, { anh: [a, a] })).toThrow(/chỉ một ảnh/);
  });
  it("chỉ đặt tên khách lên ảnh thật, và chỗ đặt nằm gọn trong ảnh", () => {
    expect(anhLa({ choTen })).toThrow(/shop đã in/);
    expect(anhLa({ loai: "that", choTen: { ...choTen, x: 60 } })).toThrow(/tràn/);
    expect(anhLa({ loai: "that", choTen })).not.toThrow();
  });
});
