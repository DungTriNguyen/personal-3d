import type { AnhDayDu, ChoTen, MonDayDu } from "@/domain/mon";

/** Phần của món mà khung chọn ở trình duyệt cần. Lời tả dài thì để máy chủ vẽ sẵn, không gửi hai lần. */
export type MonGon = Pick<MonDayDu, "slug" | "ma" | "ten" | "gia" | "giaTu" | "kieu" | "mau" | "khac" | "trangThai"> & {
  /** Ảnh món thật còn trống chỗ khắc, để đặt tên khách gõ vào. Chưa chụp thì không có. */
  anhTen?: AnhDayDu & { choTen: ChoTen };
};

export function gonMon(m: MonDayDu): MonGon {
  const { slug, ma, ten, gia, giaTu, kieu, mau, khac, trangThai } = m;
  const anhTen = m.anh.find((a): a is AnhDayDu & { choTen: ChoTen } => Boolean(a.choTen));
  return { slug, ma, ten, gia, giaTu, kieu, mau, khac, trangThai, ...(anhTen && { anhTen }) };
}
