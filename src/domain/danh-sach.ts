import { chuanHoa, DAI_TOI_DA } from "./chu-khac";
import { dinhDangTien, kepSoLuong, tamTinh, type LuaChon } from "./gia";
import { linkXem } from "./lien-ket";
import { maDoiChieu } from "./ma-doi-chieu";
import type { KieuKhac } from "./mon";
import { TEN_KIEU } from "./tin-nhan";

/** Món khách đã lưu. Nằm trong máy khách, web không gửi lên máy chủ. */
export type MucLuu = { slug: string; chon: LuaChon };

export const LUU_TOI_DA = 12;

type MonGon = {
  slug: string;
  ma: string;
  ten: string;
  gia: number;
  giaTu: boolean;
  kieu: { id: KieuKhac; cong: number }[];
  mau: { id: string; ten: string }[];
};

const khoa = ({ slug, chon }: MucLuu) => [slug, chuanHoa(chon.chu), chon.kieu, chon.mau].join("\u0001");

/** Cùng món, cùng chữ, kiểu, màu thì sửa số lượng chứ không thêm dòng. Đã đủ chỗ thì giữ nguyên danh sách. */
export function themMuc(ds: readonly MucLuu[], moi: MucLuu): readonly MucLuu[] {
  const i = ds.findIndex((m) => khoa(m) === khoa(moi));
  if (i >= 0) return ds.map((m, j) => (j === i ? moi : m));
  return ds.length < LUU_TOI_DA ? [...ds, moi] : ds;
}

export const boMuc = (ds: readonly MucLuu[], bo: MucLuu): MucLuu[] => ds.filter((m) => khoa(m) !== khoa(bo));

export const daLuu = (ds: readonly MucLuu[], m: MucLuu): boolean =>
  ds.some((x) => khoa(x) === khoa(m) && x.chon.soLuong === m.chon.soLuong);

/** Đọc danh sách từ máy khách. Dữ liệu cũ, sai hoặc món đã bỏ thì lược ra, không làm hỏng trang. */
export function docDanhSach(tho: string | null): MucLuu[] {
  let ds: unknown;
  try {
    ds = JSON.parse(tho ?? "[]");
  } catch {
    return [];
  }
  if (!Array.isArray(ds)) return [];
  return ds
    .flatMap((m: { slug?: unknown; chon?: Partial<LuaChon> } | null): MucLuu[] => {
      const c = m?.chon;
      if (typeof m?.slug !== "string" || !c || typeof c.kieu !== "string" || typeof c.mau !== "string") return [];
      const chu = typeof c.chu === "string" ? c.chu.slice(0, DAI_TOI_DA) : "";
      return [{ slug: m.slug, chon: { chu, kieu: c.kieu, mau: c.mau, soLuong: kepSoLuong(Number(c.soLuong)) } }];
    })
    .slice(0, LUU_TOI_DA);
}

/** Ghép với món đang bán. Món, kiểu hoặc màu không còn nữa thì bỏ dòng đó. */
export function ghepMon<M extends MonGon>(
  ds: readonly MucLuu[],
  mon: readonly M[],
): (MucLuu & { mon: M; mau: string })[] {
  return ds.flatMap((m) => {
    const x = mon.find((y) => y.slug === m.slug);
    const mau = x?.mau.find((y) => y.id === m.chon.mau);
    if (!x || !mau || !x.kieu.some((k) => k.id === m.chon.kieu)) return [];
    return [{ ...m, mon: x, mau: mau.ten }];
  });
}

export const tongTien = (ds: readonly { mon: MonGon; chon: LuaChon }[]): number =>
  ds.reduce((t, m) => t + tamTinh(m.mon, m.chon), 0);

export function soanTinDanhSach(ds: readonly { mon: MonGon; chon: LuaChon; mau: string }[], goc: string): string {
  const tu = ds.some((m) => m.mon.giaTu) ? "từ " : "";
  return [
    `Chào shop, mình muốn đặt ${ds.length} món:`,
    ...ds.flatMap(({ mon, chon, mau }, i) => [
      "",
      `${i + 1}. ${mon.ten} (${mon.ma})`,
      `Chữ: ${chuanHoa(chon.chu) || "mình gửi sau"}. ${TEN_KIEU[chon.kieu]}, ${mau.toLowerCase()}, số lượng ${chon.soLuong}`,
      `Mã ${maDoiChieu(mon.ma, chon)}: ${goc}${linkXem(mon.slug, chon)}`,
    ]),
    "",
    `Tạm tính: ${tu}${dinhDangTien(tongTien(ds))}, chưa gồm phí giao.`,
    "Nhờ shop gửi hình duyệt trước khi in.",
  ].join("\n");
}
