/** Trang nào được cho lên Google (kế hoạch mục 5.6). Sitemap và thẻ robots cùng dùng một luật này. */
type MonGon = { slug: string; demo: boolean; dip: string[]; trangThai: "nhan-dat" | "sap-co" };

export const DU_MON = 3;

export const monLenGoogle = (m: Pick<MonGon, "demo">): boolean => !m.demo;

/** Dịp cần đủ món thật đang nhận đặt, không tính món mẫu. */
export function dipLenGoogle(slug: string, mon: readonly MonGon[]): boolean {
  return mon.filter((m) => !m.demo && m.trangThai === "nhan-dat" && m.dip.includes(slug)).length >= DU_MON;
}

/** Trang chủ và trang tất cả món: có ít nhất một món thật. */
export const trangChungLenGoogle = (mon: readonly Pick<MonGon, "demo">[]): boolean => mon.some(monLenGoogle);
