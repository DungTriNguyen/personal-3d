import { describe, expect, it } from "vitest";
import cuaHang from "@/shared/config/cua-hang.json";
import { khoTuNhap, noiDungGoc } from "@/data";
import { linkDung } from "@/domain/kenh";
import { chonBia } from "@/domain/mon";
import {
  anhCanDung,
  ghepNoiDung,
  khoaDip,
  khoaMon,
  tachNoiDung,
  type CoBanDich,
  type NoiDung,
} from "@/domain/noi-dung";
import { locMonDoDang, soatCuaHang, soatDip, soatKhoan, soatMon, soatTungMuc } from "@/domain/soat";
import { chuyen, dat, datChu, suaDs, thanhSlug } from "@/features/quan-tri/duong";
import { dipMoi, homNay, maMoi, monMoi, slugTrong } from "@/features/quan-tri/mac-dinh";
import { thayDoi } from "@/features/quan-tri/thay-doi";

const goc: NoiDung = { ...noiDungGoc, cuaHang };
const muc = tachNoiDung(goc);
const mon = (ma: string) => muc[khoaMon(ma)] as CoBanDich;
/** Nội dung sau khi sửa vài mục. */
const voi = (doi: Record<string, unknown>) => ghepNoiDung({ ...muc, ...doi });
const suaMon = (ma: string, doi: object): Record<string, CoBanDich> => ({
  [khoaMon(ma)]: { ...mon(ma), goc: { ...mon(ma).goc, ...doi } },
});

describe("chia và ghép nội dung", () => {
  it("chia thành từng mục rồi ghép lại thì vẫn dựng ra đúng web đó", async () => {
    const lai = ghepNoiDung(JSON.parse(JSON.stringify(muc)) as typeof muc);
    for (const nn of ["vi", "en"] as const) {
      const [a, b] = [khoTuNhap(goc, {}, nn), khoTuNhap(lai, {}, nn)];
      expect(await b.dsMon()).toEqual(await a.dsMon());
      expect(await b.dsDip()).toEqual(await a.dsDip());
    }
  });
  it("nội dung đang có không lỗi chỗ nào", () => {
    expect(soatTungMuc(goc)).toEqual({});
    expect(locMonDoDang(goc).doDang).toEqual([]);
  });
  it("kể đủ tên ảnh của món và ảnh bìa dịp", () => {
    expect(anhCanDung(goc)).toContain("the-qua-khac-ten-1");
    expect(new Set(anhCanDung(goc)).size).toBe(anhCanDung(goc).length);
  });
});

describe("soát trước khi đăng", () => {
  const cau = (x: { cau: string }[]) => x.map((l) => l.cau).join(" ");
  it("món thật thiếu ảnh shop chụp thì chặn, báo bằng tiếng Việt", () => {
    const x = suaMon("P3-24", { demo: false })[khoaMon("P3-24")]!;
    expect(cau(soatMon(x))).toMatch(/ảnh món thật/);
  });
  it("đèn chưa có giấy hợp quy thì không mở nhận đặt được", () => {
    const den = goc.mon.find((m) => m.coDien)!;
    const x = suaMon(String(den.ma), { trangThai: "nhan-dat" })[khoaMon(String(den.ma))]!;
    expect(cau(soatMon(x))).toMatch(/hợp quy/);
  });
  it("thiếu tiếng Anh thì chỉ đúng ô", () => {
    const x = datChu(mon("P3-24"), "en", ["ten"], "");
    expect(soatMon(x)).toEqual([{ duong: ["ten"], nn: "en", cau: "Chưa có tiếng Anh" }]);
  });
  it("ngày của dịp phải đúng thứ tự", () => {
    const tet = muc[khoaDip("tet")] as CoBanDich;
    expect(cau(soatDip({ ...tet, goc: { ...tet.goc, hanDat: "2027-03-01" } }))).toMatch(/Thứ tự/);
    expect(soatDip({ ...tet, goc: { ...tet.goc, hanDat: "" } }).length).toBeGreaterThan(0);
  });
  it("con số chính sách và link nhắn tin", () => {
    expect(cau(soatKhoan({ ...goc.dieuKhoan, giaoHangNgay: [5, 2] }))).toMatch(/ngược/);
    const c = { ...cuaHang, lienHe: { ...cuaHang.lienHe, zalo: "https://facebook.com/abc" } };
    expect(cau(soatCuaHang(c))).toMatch(/Link/);
    expect(soatCuaHang(cuaHang)).toEqual([]);
    expect(soatCuaHang(cuaHang, true)).toHaveLength(3);
    expect(linkDung("zalo", "https://zalo.me/0900000000")).toBe(true);
    expect(linkDung("zalo", "javascript:alert(1)")).toBe(false);
    expect(linkDung("messenger", "http://m.me/abc")).toBe(false);
  });
  it("món ẩn viết dở thì để lại, không chặn lần đăng", () => {
    const nd = voi({ "mon/P3-99": monMoi("P3-99", "mon-dang-viet", "Món đang viết", "nau-go") });
    const { noiDung, doDang } = locMonDoDang(nd);
    expect(doDang).toEqual(["P3-99"]);
    expect(() => khoTuNhap(noiDung, {}, "en")).not.toThrow();
  });
});

describe("ẩn, đổi giá, hết nhựa vẫn dựng được web", () => {
  it("ẩn bất kỳ món nào cũng dựng được", () => {
    for (const ma of goc.moBan)
      expect(() => khoTuNhap(voi({ "mo-ban": goc.moBan.filter((m) => m !== ma) }), {}, "vi"), ma).not.toThrow();
  });
  it("thay hết ảnh của một món bằng ảnh shop chụp thì ảnh bìa dịp và bài viết tự đổi theo", async () => {
    const tep = { ma: "moi", rong: 1200, cao: 900, co: [1200], nen: "#ffffff" };
    const anh = [{ tep: "so-nha-moi", ta: "Số nhà shop in, gắn trên tường trắng", loai: "that" }];
    const en = { ...mon("P3-44").en, anh: [{ ta: "House number printed by the shop, on a white wall" }] };
    const nd = voi({ [khoaMon("P3-44")]: { goc: { ...mon("P3-44").goc, anh }, en } });
    const kho = khoTuNhap(nd, { "so-nha-moi": tep }, "vi");
    const hien = (await kho.dsMon()).flatMap((m) => m.anh.map((a) => a.tep));
    for (const x of [...(await kho.dsDip()), ...(await kho.dsBai())])
      if (x.anhBia.loai === "tac-gia") expect(hien).toContain(x.anhBia.tep);
  });
  it("màu hết nhựa thì biến mất, hết sạch màu thì báo tên món", async () => {
    const het = (ids: string[]) =>
      voi({
        mau: { ds: goc.mau.map((m) => (ids.includes(String(m.id)) ? { ...m, conHang: false } : m)), en: goc.mauEn },
      });
    const m = (await khoTuNhap(het(["nau-go"]), {}, "vi").mon("the-qua-khac-ten"))!;
    expect(m.mau.map((x) => x.id)).not.toContain("nau-go");
    expect(() => khoTuNhap(het(goc.mau.map((x) => String(x.id))), {}, "vi")).toThrow(/hết cả màu/);
  });
  it("ảnh bìa không phải của tác giả mẫu thì giữ nguyên", () => {
    const a = { tep: "a", loai: "that" };
    expect(chonBia(a, [], [{ anh: [{ tep: "b", loai: "that" }] }])).toBe(a);
    expect(chonBia({ tep: "a", loai: "tac-gia" }, [], [{ anh: [{ tep: "b", loai: "that" }] }]).tep).toBe("b");
  });
});

describe("sửa dữ liệu", () => {
  it("không đụng vào bản cũ, undefined thì bỏ hẳn trường", () => {
    const cu = { a: { b: 1, c: 2 } };
    expect(dat(cu, ["a", "b"], undefined)).toEqual({ a: { c: 2 } });
    expect(cu).toEqual({ a: { b: 1, c: 2 } });
  });
  it("thêm, xóa, đổi chỗ đoạn thì hai ngôn ngữ luôn bằng số đoạn", () => {
    let x = mon("P3-24");
    x = suaDs(x, ["moTa"], (d) => [...d, ""]);
    x = suaDs(x, ["moTa"], (d) => chuyen(d, 2, 0));
    expect([x.goc.moTa, x.en.moTa].map((d) => (d as string[]).length)).toEqual([3, 3]);
    expect((x.en.moTa as string[])[0]).toBe("");
    x = suaDs(x, ["moTa"], (d) => d.slice(1));
    expect(soatMon(x)).toEqual([]);
  });
  it("địa chỉ, mã và ngày của món mới", () => {
    expect(thanhSlug("Đồng hồ Ngữ Văn, số 1!")).toBe("dong-ho-ngu-van-so-1");
    expect(maMoi(goc)).toMatch(/^P3-\d{2,3}$/);
    expect(goc.mon.map((m) => m.ma)).not.toContain(maMoi(goc));
    expect(slugTrong(goc.mon, "the-qua-khac-ten")).toBe("the-qua-khac-ten-2");
    expect(slugTrong(goc.mon, "the-qua-hoa")).toBe("the-qua-hoa-2");
    expect(homNay(Date.parse("2027-01-01T18:00:00Z"))).toBe("2027-01-02");
  });
});

describe("liệt kê chỗ sẽ đổi", () => {
  const ten = (doi: Record<string, unknown>) => thayDoi({ ...muc, ...doi }, muc).map((d) => [d.khoa, d.viec]);
  it("không sửa gì thì không có gì, kể cả khi trường đổi thứ tự", () => {
    const x = mon("P3-24");
    expect(ten({ [khoaMon("P3-24")]: { en: x.en, goc: Object.fromEntries(Object.entries(x.goc).reverse()) } })).toEqual(
      [],
    );
  });
  it("sửa, ẩn, hiện, đổi thứ tự, thêm", () => {
    expect(ten(suaMon("P3-24", { gia: 50000 }))).toEqual([["mon/P3-24", ["sua"]]]);
    expect(ten({ "mo-ban": goc.moBan.filter((m) => m !== "P3-24") })).toEqual([["mon/P3-24", ["an"]]]);
    expect(ten({ "mo-ban": [...goc.moBan, "P3-02"] })).toEqual([["mon/P3-02", ["hien"]]]);
    expect(ten({ "mo-ban": [...goc.moBan].reverse() })).toEqual([["mo-ban", ["sua"]]]);
    expect(ten({ [khoaDip("moi")]: dipMoi("moi", "Mới", 9) })).toEqual([["dip/moi", ["them"]]]);
    expect(ten({ "dieu-khoan": { ...goc.dieuKhoan, baoHanhNgay: 60 } })).toEqual([["dieu-khoan", ["sua"]]]);
  });
});
