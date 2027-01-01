/**
 * Món nào đang hiện trên web. Shop ghi mã ở src/content/mo-ban.json, món khác vẫn nằm trong mon.json nhưng ẩn.
 * Không dùng thư viện nào, vì next.config.ts cũng đọc luật này để chuyển hướng địa chỉ món ẩn.
 */

/** Dịp có ít hơn chừng này món nhận đặt thì ẩn, để không có trang trống. */
export const MON_TOI_THIEU = 3;

/** Lấy món theo đúng thứ tự shop ghi. Mã sai hoặc ghi hai lần thì dừng. */
export function monDangHien<T extends { ma: string }>(mon: readonly T[], hien: readonly string[]): T[] {
  if (!hien.length) throw new Error("mo-ban.json chưa ghi món nào");
  return hien.map((ma, i) => {
    if (hien.indexOf(ma) !== i) throw new Error(`mo-ban.json ghi ${ma} hai lần`);
    const m = mon.find((x) => x.ma === ma);
    if (!m) throw new Error(`mo-ban.json: không có món ${ma}`);
    return m;
  });
}

export const soMonCuaDip = (slug: string, hien: readonly { dip: string[]; trangThai: string }[]): number =>
  hien.filter((m) => m.dip.includes(slug) && m.trangThai === "nhan-dat").length;
