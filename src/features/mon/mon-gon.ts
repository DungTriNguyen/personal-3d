import type { CanhDen, MonDayDu } from "@/domain/mon";

/** Phần của món mà khung chọn ở trình duyệt cần. Lời tả dài thì để máy chủ vẽ sẵn, không gửi hai lần. */
export type MonGon = Pick<MonDayDu, "slug" | "ma" | "ten" | "gia" | "giaTu" | "kieu" | "mau" | "khac" | "trangThai"> & {
  canhDen?: CanhDen;
};

export function gonMon(m: MonDayDu): MonGon {
  const { slug, ma, ten, gia, giaTu, kieu, mau, khac, trangThai } = m;
  return { slug, ma, ten, gia, giaTu, kieu, mau, khac, trangThai, canhDen: m.den?.canh?.doc };
}
