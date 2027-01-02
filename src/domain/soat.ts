/** Soát nội dung trước khi đăng, lỗi viết bằng tiếng Việt để chủ shop tự sửa được. */
import type { z } from "zod";
import { conSot, gop, type Duong } from "./ban-dich";
import { dieuKhoanSchema } from "./dieu-khoan";
import { DS_KENH, linkDung } from "./kenh";
import { dipSchema, mauNhuaSchema, monSchema } from "./mon";
import { MUC_NGUOI_BAN, thieuNguoiBan } from "./nguoi-ban";
import { boMon, type CoBanDich, type CuaHang, type NoiDung, type Tho } from "./noi-dung";

export type Loi = { duong: Duong; nn: "vi" | "en"; cau: string };

type VanDe = z.core.$ZodIssue;
export function dichLoi(i: VanDe): string {
  // Luật tự viết trong domain đã có câu tiếng Việt, câu mặc định của Zod thì không.
  const rieng = /[à-ỹđ]/i.test(i.message) ? i.message.replace(/^[a-z0-9-]+: /, "") : "";
  if (rieng) return rieng[0]!.toUpperCase() + rieng.slice(1);
  switch (i.code) {
    case "too_small":
      if (i.origin === "string") return i.minimum === 1 ? "Chưa nhập" : `Cần ít nhất ${i.minimum} ký tự`;
      if (i.origin === "array") return i.minimum === 1 ? "Cần ít nhất một mục" : `Cần ít nhất ${i.minimum} mục`;
      return i.inclusive ? `Phải từ ${i.minimum} trở lên` : `Phải lớn hơn ${i.minimum}`;
    case "too_big":
      return i.origin === "string" ? `Dài quá ${i.maximum} ký tự` : `Không được quá ${i.maximum}`;
    case "invalid_type":
      return i.expected === "int" ? "Phải là số nguyên" : "Chưa nhập hoặc nhập sai";
    case "invalid_format":
      if (i.format === "date") return "Ngày chưa đúng";
      if (i.format === "url") return "Link phải bắt đầu bằng https://";
      return "Ghi chưa đúng dạng";
    case "invalid_value":
      return "Chưa chọn";
    default:
      return "Chưa đúng";
  }
}

const loiCua = (schema: z.ZodType, x: unknown): { duong: Duong; cau: string }[] => {
  const kq = schema.safeParse(x);
  return kq.success ? [] : kq.error.issues.map((i) => ({ duong: i.path as Duong, cau: dichLoi(i) }));
};
const ma = (d: Duong) => d.join("/");

/** Soát bản tiếng Việt trước, rồi những câu tiếng Anh còn thiếu hoặc dài quá mức. */
function soat(schema: z.ZodType, { goc, en }: CoBanDich): Loi[] {
  const vi = loiCua(schema, goc);
  const daBao = new Set(vi.map((l) => ma(l.duong)));
  const ds: Loi[] = vi.map((l) => ({ ...l, nn: "vi" }));
  try {
    const ghep = gop(goc, en, "");
    const sot = conSot(goc, ghep);
    for (const d of sot) ds.push({ duong: d, nn: "en", cau: "Chưa có tiếng Anh" });
    sot.forEach((d) => daBao.add(ma(d)));
    for (const l of loiCua(schema, ghep)) if (!daBao.has(ma(l.duong))) ds.push({ ...l, nn: "en" });
  } catch {
    ds.push({ duong: [], nn: "en", cau: "Số đoạn tiếng Anh không khớp với tiếng Việt, mở mục này ra lưu lại" });
  }
  return ds;
}

export const soatMon = (x: CoBanDich): Loi[] => soat(monSchema, x);
export const soatDip = (x: CoBanDich): Loi[] => soat(dipSchema, x);
export const soatMau = (x: CoBanDich): Loi[] => soat(mauNhuaSchema, x);
/** Các con số trong chính sách không có chữ nào phải dịch. */
export const soatKhoan = (x: Tho): Loi[] => loiCua(dieuKhoanSchema, x).map((l) => ({ ...l, nn: "vi" }));

/** batBuoc: bản thật phải đủ tên, địa chỉ, mã số thuế (kế hoạch mục 9). Bản thử thì để trống được. */
export function soatCuaHang({ nguoiBan, lienHe }: CuaHang, batBuoc = false): Loi[] {
  const sai = thieuNguoiBan(nguoiBan);
  return [
    ...MUC_NGUOI_BAN.filter((k) => sai.includes(k) && (batBuoc || nguoiBan[k]?.trim())).map((k): Loi => ({
      duong: ["nguoiBan", k],
      nn: "vi",
      cau: nguoiBan[k]?.trim() ? "Mã số thuế gồm 10, 12 hoặc 10 và 3 số, ví dụ 0312345678-001" : "Chưa nhập",
    })),
    ...DS_KENH.filter((k) => !linkDung(k, lienHe[k])).map((k): Loi => ({
      duong: ["lienHe", k],
      nn: "vi",
      cau: "Link chưa đúng, chép lại từ ứng dụng",
    })),
  ];
}

const banDich = (goc: Tho, en: Record<string, unknown>, khoa: string): CoBanDich => ({
  goc,
  en: (en[String(goc[khoa])] ?? {}) as Tho,
});

/** Món đang ẩn mà viết chưa xong thì để lại trong bản nháp, không đưa lên web và không chặn lần đăng này. */
export function locMonDoDang(nd: NoiDung): { noiDung: NoiDung; doDang: string[] } {
  const doDang = nd.mon
    .filter((m) => !nd.moBan.includes(String(m.ma)) && soatMon(banDich(m, nd.monEn, "slug")).length)
    .map((m) => String(m.ma));
  return { noiDung: boMon(nd, doDang), doDang };
}

/** Lỗi của từng mục, khóa là mã món, địa chỉ dịp, mã màu hoặc "cua-hang". */
export function soatTungMuc(nd: NoiDung, banThat = false): Record<string, Loi[]> {
  const ds: [string, Loi[]][] = [
    ...nd.mon.map((m): [string, Loi[]] => [`mon/${m.ma}`, soatMon(banDich(m, nd.monEn, "slug"))]),
    ...nd.dip.map((d): [string, Loi[]] => [`dip/${d.slug}`, soatDip(banDich(d, nd.dipEn, "slug"))]),
    ...nd.mau.map((m): [string, Loi[]] => [`mau/${m.id}`, soatMau(banDich(m, nd.mauEn, "id"))]),
    ["dieu-khoan", soatKhoan(nd.dieuKhoan)],
    ["cua-hang", soatCuaHang(nd.cuaHang, banThat)],
  ];
  return Object.fromEntries(ds.filter(([, l]) => l.length));
}
