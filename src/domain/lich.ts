/** Ngày tính theo giờ Việt Nam. Việt Nam không đổi giờ mùa nên cộng thẳng 7 tiếng. */
const MOT_NGAY = 86_400_000;

const soNgay = (iso: string) => Math.floor(Date.parse(`${iso}T00:00:00Z`) / MOT_NGAY);
const homNay = (luc: number) => Math.floor((luc + 7 * 3_600_000) / MOT_NGAY);

export function conBaoNhieuNgay(iso: string, luc: number): number {
  return soNgay(iso) - homNay(luc);
}

/** 2027-03-08 thành 8/3 */
export function ngayGon(iso: string): string {
  const [, thang, ngay] = iso.split("-");
  return `${Number(ngay)}/${Number(thang)}`;
}

/** 2027-03-08 thành 8/3/2027 */
export const ngayDu = (iso: string): string => `${ngayGon(iso)}/${iso.slice(0, 4)}`;

export type LichDip = { ngayLe?: string; moTu?: string; hanDat?: string };
export type TrangThaiDip = "quanh-nam" | "chua-mo" | "dang-nhan" | "het-han" | "da-qua";

export function trangThaiDip(d: LichDip, luc: number): TrangThaiDip {
  if (!d.ngayLe || !d.moTu || !d.hanDat) return "quanh-nam";
  if (conBaoNhieuNgay(d.ngayLe, luc) < 0) return "da-qua";
  if (conBaoNhieuNgay(d.hanDat, luc) < 0) return "het-han";
  return conBaoNhieuNgay(d.moTu, luc) > 0 ? "chua-mo" : "dang-nhan";
}

/** Câu ngắn hiện cạnh tên dịp. */
export function cauLich(d: LichDip, luc: number): string | null {
  const tt = trangThaiDip(d, luc);
  if (tt === "quanh-nam") return null;
  const con = conBaoNhieuNgay(d.ngayLe!, luc);
  switch (tt) {
    case "chua-mo":
      return `Nhận đặt từ ${ngayGon(d.moTu!)}`;
    case "dang-nhan":
      return `Còn ${con} ngày, nhắn trước ${ngayGon(d.hanDat!)}`;
    case "het-han":
      return con === 0 ? "Hôm nay, đã hết hạn đặt" : `Còn ${con} ngày, đã hết hạn đặt`;
    case "da-qua":
      return "Đã qua, hẹn năm sau";
  }
}

/** Dịp đang nhận đứng trước, gần ngày đứng trước. Dịp quanh năm ở giữa, dịp đã qua ở cuối. */
export function xepDip<T extends LichDip & { thuTu: number }>(ds: readonly T[], luc: number): T[] {
  const hang: Record<TrangThaiDip, number> = {
    "dang-nhan": 0,
    "quanh-nam": 1,
    "chua-mo": 2,
    "het-han": 3,
    "da-qua": 4,
  };
  return [...ds].sort((a, b) => {
    const theoTrangThai = hang[trangThaiDip(a, luc)] - hang[trangThaiDip(b, luc)];
    if (theoTrangThai) return theoTrangThai;
    if (a.ngayLe && b.ngayLe) return a.ngayLe < b.ngayLe ? -1 : 1;
    return a.thuTu - b.thuTu;
  });
}
