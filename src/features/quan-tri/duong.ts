import type { Duong } from "@/domain/ban-dich";
import type { CoBanDich, Tho } from "@/domain/noi-dung";

/** Đọc và ghi một chỗ trong khối dữ liệu theo đường dẫn. Luôn trả về bản mới, không sửa bản cũ. */
type Nut = Record<string | number, unknown>;

export const lay = (x: unknown, duong: Duong): unknown =>
  duong.reduce<unknown>((n, k) => (n as Nut | undefined)?.[k], x);

/** gia là undefined thì bỏ hẳn trường đó, vì luật dữ liệu phân biệt "không có" với "để trống". */
export function dat<T>(x: T, [k, ...con]: Duong, gia: unknown): T {
  if (k === undefined) return gia as T;
  const moi = (Array.isArray(x) ? [...(x as unknown[])] : { ...(x as object) }) as Nut;
  const v = con.length ? dat(moi[k] ?? (typeof con[0] === "number" ? [] : {}), con, gia) : gia;
  if (v === undefined && !Array.isArray(moi)) delete moi[k];
  else moi[k] = v;
  return moi as T;
}

/** Khung trống cho bản dịch: cùng số mục với bản gốc, chưa có chữ nào. */
const rong = (goc: unknown): unknown =>
  Array.isArray(goc) ? goc.map((x) => (typeof x === "string" ? "" : rong(x))) : {};

/** Ghi một câu tiếng Anh. Danh sách bên tiếng Anh luôn được giữ dài bằng bên tiếng Việt. */
function datDich(en: unknown, goc: unknown, [k, ...con]: Duong, gia: string): unknown {
  if (k === undefined) return gia;
  const nen = en ?? rong(goc);
  const moi = (Array.isArray(nen) ? [...(nen as unknown[])] : { ...(nen as object) }) as Nut;
  const v = datDich(moi[k], (goc as Nut | undefined)?.[k], con, gia);
  if (v === "" && !Array.isArray(moi)) delete moi[k];
  else moi[k] = v;
  return moi;
}

export function datChu(x: CoBanDich, nn: "vi" | "en", duong: Duong, gia: unknown): CoBanDich {
  if (nn === "en") return { ...x, en: datDich(x.en, x.goc, duong, String(gia ?? "")) as Tho };
  return {
    goc: dat(x.goc, duong, gia),
    en: gia === undefined && lay(x.en, duong) !== undefined ? dat(x.en, duong, undefined) : x.en,
  };
}

/** Sửa một danh sách ở cả hai ngôn ngữ cùng lúc, để số mục hai bên không lệch. */
export function suaDs(x: CoBanDich, duong: Duong, doi: (ds: unknown[], nn: "vi" | "en") => unknown[]): CoBanDich {
  const goc = (lay(x.goc, duong) ?? []) as unknown[];
  const en = (lay(x.en, duong) ?? rong(goc)) as unknown[];
  return { goc: dat(x.goc, duong, doi(goc, "vi")), en: dat(x.en, duong, doi(en, "en")) };
}

/** Bản sao không có những trường nêu tên. */
export const bo = (x: Tho, ...khoa: string[]): Tho =>
  Object.fromEntries(Object.entries(x).filter(([k]) => !khoa.includes(k)));

export function chuyen<T>(ds: readonly T[], tu: number, toi: number): T[] {
  const moi = [...ds];
  const [x] = moi.splice(tu, 1);
  if (x !== undefined) moi.splice(Math.max(0, Math.min(toi, moi.length)), 0, x);
  return moi;
}

/** "Bảng tên gỗ" thành "bang-ten-go", để làm địa chỉ trang và tên ảnh. */
export const thanhSlug = (chu: string): string =>
  chu
    .toLowerCase()
    .replace(/đ/g, "d")
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
