import type { BoMuc } from "@/domain/noi-dung";

/** Gọi kho nội dung ở worker/. Mọi lỗi đều trả về dạng chữ để màn hình nói rõ phải làm gì. */
export const LOI_API = ["chua-cai", "khong-duoc-vao", "het-phien", "trung", "mat-mang", "anh-nang", "khac"] as const;
export type LoiApi = (typeof LOI_API)[number];
export type KetQua<T> = ({ ok: true } & T) | { ok: false; loi: LoiApi };

export type AnhTai = { ten: string; rong: number; cao: number; nen: string };
export type BanDang = { id: number; luc: number; nguoi: string; ghi_chu: string };
export type Nhap = { ban: number; muc: BoMuc; anh: AnhTai[]; banDang: BanDang | null };
export type GoiDung = "xong" | "chua-noi" | "loi";

const GOC = "/quan-tri/api";
export const diaChiAnh = (ten: string) => `${GOC}/anh/${ten}`;

async function goi<T>(cach: string, duong: string, than?: object | Blob): Promise<KetQua<T>> {
  let r: Response;
  try {
    r = await fetch(GOC + duong, {
      method: cach,
      // Hết phiên thì Access chuyển sang trang đăng nhập ở địa chỉ khác. Bắt lấy ở đây để báo, không đi theo.
      redirect: "manual",
      ...(than instanceof Blob
        ? { body: than, headers: { "content-type": than.type } }
        : than && { body: JSON.stringify(than), headers: { "content-type": "application/json" } }),
    });
  } catch {
    return { ok: false, loi: "mat-mang" };
  }
  if (r.type === "opaqueredirect") return { ok: false, loi: "het-phien" };
  const x = (await r.json().catch(() => ({}))) as T & { loi?: string };
  if (r.ok) return { ...x, ok: true };
  return { ok: false, loi: LOI_API.find((l) => l === x.loi) ?? "khac" };
}

export const api = {
  toi: () => goi<{ nguoi: string; noiHook: boolean }>("GET", "/toi"),
  nhap: () => goi<Nhap>("GET", "/nhap"),
  khoiTao: (muc: BoMuc) => goi<Nhap>("POST", "/khoi-tao", { muc }),
  ghi: (ban: number, doi: BoMuc) => goi<{ ban: number }>("PUT", "/muc", { ban, doi }),
  dsBan: () => goi<{ ds: BanDang[] }>("GET", "/phien-ban"),
  motBan: (id: number) => goi<{ muc: BoMuc }>("GET", `/phien-ban/${id}`),
  layLai: (id: number) => goi<Nhap>("POST", `/phien-ban/${id}/lay-lai`, {}),
  dang: (ban: number, ghiChu: string) => goi<{ banDang: BanDang; goi: GoiDung }>("POST", "/dang", { ban, ghiChu }),
  dungLai: () => goi<{ goi: GoiDung }>("POST", "/dung-lai", {}),
  guiAnh: ({ ten, rong, cao, nen }: AnhTai, duLieu: Blob) =>
    goi<AnhTai>("PUT", `/anh/${ten}?${new URLSearchParams({ rong: `${rong}`, cao: `${cao}`, nen })}`, duLieu),
};

/** Web đang chạy được dựng từ bản đã đăng số mấy. null: dựng từ nội dung trong repo. */
export async function banDangChay(): Promise<number | null> {
  try {
    const r = await fetch("/phien-ban.json", { cache: "no-store" });
    return ((await r.json()) as { phienBan: number | null }).phienBan;
  } catch {
    return null;
  }
}
