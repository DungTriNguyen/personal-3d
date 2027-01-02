import type { Kenh } from "@/domain/kenh";
import type { CuaHang } from "@/domain/noi-dung";
import cuaHang from "./cua-hang.json";

/**
 * Link liên hệ của shop, ghi ở cua-hang.json hoặc sửa trong trang quản trị. Chưa có link thì để null:
 * web vẫn soạn và chép lời nhắn, nút ghi "đang cập nhật".
 * nhanSan: kênh cho điền sẵn nội dung qua link. Zalo và Instagram không cho, nên khách dán vào.
 */
const { lienHe: link } = cuaHang as CuaHang;
export const lienHe: Record<Kenh, { ten: string; link: string | null; nhanSan: boolean }> = {
  zalo: { ten: "Zalo", link: link.zalo, nhanSan: false },
  messenger: { ten: "Messenger", link: link.messenger, nhanSan: true },
  instagram: { ten: "Instagram", link: link.instagram, nhanSan: false },
  telegram: { ten: "Telegram", link: link.telegram, nhanSan: true },
};

export { DS_KENH, type Kenh } from "@/domain/kenh";
