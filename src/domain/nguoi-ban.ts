/** Thông tin người bán. Chưa có thì để null, không ghi tạm một cái tên hay địa chỉ nào. */
export type NguoiBan = { ten: string | null; diaChi: string | null; maSoThue: string | null };

export const MUC_NGUOI_BAN = ["ten", "diaChi", "maSoThue"] as const;

/** Mã số thuế có 10 số, thêm đuôi 3 số nếu là chi nhánh, hoặc 12 số nếu dùng số định danh cá nhân. */
const MA_SO_THUE = /^(\d{10}(-\d{3})?|\d{12})$/;

/** Mục còn thiếu hoặc ghi sai. Rỗng là đủ để mở web thật. */
export function thieuNguoiBan(nb: NguoiBan): string[] {
  return MUC_NGUOI_BAN.filter((k) => !nb[k]?.trim() || (k === "maSoThue" && !MA_SO_THUE.test(nb[k])));
}
