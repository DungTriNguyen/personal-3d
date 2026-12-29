import { describe, expect, it } from "vitest";
import chuDe from "@/content/chu-de.json";
import mon from "@/content/mon.json";
import mau from "@/content/mau-nhua.json";
import anh from "@/content/anh.json";
import hoiDap from "@/content/hoi-dap.json";
import dieuKhoan from "@/content/dieu-khoan.json";
import { getKho, taoKho } from "@/data";
import { diaChiCu } from "../../scripts/dia-chi-cu";

const tho = { mon, dip: chuDe, mau, anh, hoiDap, dieuKhoan };
const bangTen = mon.find((m) => m.slug === "bang-ten-de-ban")!;
const den = mon.find((m) => m.slug === "den-chup-gan")!;
/** Thay một món rồi dựng lại kho dữ liệu. */
const voi = (goc: { slug: string }, sua: object) => () =>
  taoKho({ ...tho, mon: mon.map((m) => (m.slug === goc.slug ? { ...m, ...sua } : m)) });
const that = { demo: false, ngayInThu: "2027-01-10" };

describe("dữ liệu đang dùng", () => {
  it("qua hết phần kiểm, và ẩn dịp chưa đủ 3 món", async () => {
    const dip = await getKho().dsDip();
    expect(dip.map((d) => d.slug)).not.toContain("den");
    expect(dip.length).toBeGreaterThanOrEqual(5);
    expect(await getKho().dip("den")).toBeNull();
  });
  it("món có điện chưa có giấy thì chỉ ở trạng thái sắp có", async () => {
    for (const m of await getKho().dsMon()) if (m.coDien && !m.hopQuy) expect(m.trangThai).toBe("sap-co");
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

describe("địa chỉ cũ", () => {
  it("chuyển hướng vĩnh viễn sang địa chỉ mới", async () => {
    const { mkdtempSync, writeFileSync } = await import("node:fs");
    const thuMuc = mkdtempSync("/tmp/dia-chi-cu-");
    writeFileSync(`${thuMuc}/mon.json`, JSON.stringify([{ slug: "moi", slugCu: ["cu"] }]));
    writeFileSync(`${thuMuc}/chu-de.json`, JSON.stringify([{ slug: "tet" }]));
    expect(diaChiCu(thuMuc)).toEqual([{ source: "/mon/cu", destination: "/mon/moi", permanent: true }]);
  });
});
