import type { ChoTen } from "@/domain/mon";
import type { CoBanDich, NoiDung, Tho } from "@/domain/noi-dung";

/** Giá trị ban đầu của thứ vừa được thêm. */
export const CHO_TEN: ChoTen = { x: 25, y: 38, rong: 50, cao: 24, xoay: 0, mauChu: "#1d1d1d" };
export const MAU_MOI = { hex: "#8a8f94", hexChu: "#ffffff", conHang: true };

/** Hôm nay theo giờ Việt Nam, dạng 2027-01-02. */
export const homNay = (luc = Date.now()): string => new Date(luc + 7 * 3_600_000).toISOString().slice(0, 10);

/** Mã kế tiếp, không dùng lại số của món đã xóa nếu còn món có số lớn hơn. */
export function maMoi(nd: NoiDung): string {
  const so = nd.mon.map((m) => Number(/^P3-(\d+)$/.exec(String(m.ma))?.[1] ?? 0));
  return `P3-${String(Math.max(0, ...so) + 1).padStart(2, "0")}`;
}

/** Địa chỉ chưa ai dùng: trùng thì thêm số. */
export function slugTrong(ds: readonly Tho[], slug: string): string {
  const co = new Set(ds.flatMap((x) => [x.slug, ...((x.slugCu as unknown[]) ?? [])]));
  let s = slug;
  for (let i = 2; co.has(s); i++) s = `${slug}-${i}`;
  return s;
}

/** Món mới bắt đầu là món mẫu: in và chụp xong thì chủ shop mới tích là món thật. */
export const monMoi = (ma: string, slug: string, ten: string, mau: string | undefined): CoBanDich => ({
  goc: {
    slug,
    ma,
    ten,
    cauTa: "",
    moTa: [""],
    deLamGi: "",
    cachLam: "",
    luuY: [""],
    seo: { tieuDe: "", moTa: "" },
    capNhat: homNay(),
    dip: [],
    trangThai: "nhan-dat",
    kieu: [{ id: "noi" }],
    mau: mau ? [mau] : [],
    kichThuoc: "",
    nhua: "PLA",
    soNgay: [2, 4],
    khac: { nhan: "Tên cần khắc", goiY: "Bảo Châu", phong: ["lon", "nho"] },
    anh: [],
    quyenThietKe: "tu-ve",
    demo: true,
  },
  en: { khac: { nhan: "Name to engrave" } },
});

export const dipMoi = (slug: string, ten: string, thuTu: number): CoBanDich => ({
  goc: {
    slug,
    ten,
    tieuDe: "",
    cauTa: "",
    moDau: [""],
    goiY: [],
    seo: { tieuDe: "", moTa: "" },
    capNhat: homNay(),
    monDau: [],
    thuTu,
  },
  en: {},
});
