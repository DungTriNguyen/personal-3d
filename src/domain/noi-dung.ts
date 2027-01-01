/**
 * Nội dung mà trang quản trị sửa được, và cách chia thành từng mục để lưu riêng (ADR-005).
 * Không dùng React hay thư viện dữ liệu nào: trình duyệt và scripts/noi-dung.ts cùng dùng.
 */
import type { Kenh } from "./kenh";
import type { NguoiBan } from "./nguoi-ban";

/** Dữ liệu chưa soát, có thể là món đang viết dở. */
export type Tho = Record<string, unknown>;
export type CuaHang = { nguoiBan: NguoiBan; lienHe: Record<Kenh, string | null> };
export type NoiDung = {
  mon: Tho[];
  monEn: Record<string, unknown>;
  /** Mã các món đang hiện, theo thứ tự trên web. */
  moBan: string[];
  dip: Tho[];
  dipEn: Record<string, unknown>;
  mau: Tho[];
  mauEn: Record<string, unknown>;
  dieuKhoan: Tho;
  cuaHang: CuaHang;
};

/** Món và dịp: bản gốc tiếng Việt kèm phần chữ tiếng Anh. */
export type CoBanDich = { goc: Tho; en: Tho };
export type BoMuc = Record<string, unknown>;

export const khoaMon = (ma: string) => `mon/${ma}`;
export const khoaDip = (slug: string) => `dip/${slug}`;

const tach = (ds: Tho[], en: Record<string, unknown>, khoa: (x: Tho) => string): BoMuc =>
  Object.fromEntries(ds.map((goc) => [khoa(goc), { goc, en: en[String(goc.slug)] ?? {} }]));

export function tachNoiDung(nd: NoiDung): BoMuc {
  return {
    ...tach(nd.mon, nd.monEn, (x) => khoaMon(String(x.ma))),
    ...tach(nd.dip, nd.dipEn, (x) => khoaDip(String(x.slug))),
    "mo-ban": nd.moBan,
    mau: { ds: nd.mau, en: nd.mauEn },
    "dieu-khoan": nd.dieuKhoan,
    "cua-hang": nd.cuaHang,
  };
}

export function ghepNoiDung(muc: BoMuc): NoiDung {
  const thieu = ["mo-ban", "mau", "dieu-khoan", "cua-hang"].filter((k) => !(k in muc));
  if (thieu.length) throw new Error(`Nội dung thiếu mục: ${thieu.join(", ")}`);
  const nhom = (dau: string) =>
    Object.entries(muc)
      .filter(([k]) => k.startsWith(dau))
      .sort(([a], [b]) => a.localeCompare(b, "en", { numeric: true }))
      .map(([, x]) => x as CoBanDich);
  const en = (ds: CoBanDich[]) => Object.fromEntries(ds.map((x) => [String(x.goc.slug), x.en]));
  const [mon, dip] = [nhom("mon/"), nhom("dip/")];
  const mau = muc.mau as { ds: Tho[]; en: Record<string, unknown> };
  return {
    mon: mon.map((x) => x.goc),
    monEn: en(mon),
    moBan: muc["mo-ban"] as string[],
    dip: dip.map((x) => x.goc),
    dipEn: en(dip),
    mau: mau.ds,
    mauEn: mau.en,
    dieuKhoan: muc["dieu-khoan"] as Tho,
    cuaHang: muc["cua-hang"] as CuaHang,
  };
}

/** Bỏ những món nêu mã ra khỏi nội dung, cùng bản dịch của chúng. */
export function boMon(nd: NoiDung, ma: readonly string[]): NoiDung {
  const bo = new Set(nd.mon.filter((m) => ma.includes(String(m.ma))).map((m) => String(m.slug)));
  return {
    ...nd,
    mon: nd.mon.filter((m) => !ma.includes(String(m.ma))),
    monEn: Object.fromEntries(Object.entries(nd.monEn).filter(([slug]) => !bo.has(slug))),
    dip: nd.dip.map((d) =>
      Array.isArray(d.monDau) ? { ...d, monDau: d.monDau.filter((s) => !bo.has(String(s))) } : d,
    ),
  };
}

/** Tên mọi ảnh mà nội dung nhắc tới. */
export function anhCanDung(nd: Pick<NoiDung, "mon" | "dip">): string[] {
  const tep = (a: unknown) => String((a as Tho | undefined)?.tep ?? "");
  return [
    ...new Set([...nd.mon.flatMap((m) => ((m.anh as unknown[]) ?? []).map(tep)), ...nd.dip.map((d) => tep(d.anhBia))]),
  ].filter(Boolean);
}
