import { trangCamKetLenGoogle, trangChungLenGoogle } from "@/domain/len-google";
import { chu } from "@/shared/config/chu-giao-dien";
import { trangThongTin, type TrangThongTin } from "@/shared/config/trang-thong-tin";
import { pageMetadata } from "./seo";

type Kho = { dsMon(): Promise<{ demo: boolean }[]>; dieuKhoan(): Promise<{ demo: boolean }> };

/** Thẻ robots của trang và sitemap cùng hỏi hàm này. */
export async function trangLenGoogle(trang: TrangThongTin, kho: Kho): Promise<boolean> {
  const mon = await kho.dsMon();
  return trangThongTin[trang].camKet ? trangCamKetLenGoogle(mon, await kho.dieuKhoan()) : trangChungLenGoogle(mon);
}

/** SEO của các trang thông tin, chữ nằm ở shared/config/trang-thong-tin.ts. */
export async function seoTrang(trang: TrangThongTin, kho: Kho) {
  const { seo, anhChiaSe } = trangThongTin[trang];
  return pageMetadata({ duong: `/${trang}`, ...seo, anhChiaSe, lenGoogle: await trangLenGoogle(trang, kho) });
}

export const buocTrang = (trang: TrangThongTin) => [
  { ten: chu.chung.trangChu, href: "/" },
  { ten: trangThongTin[trang].ten, href: `/${trang}` },
];
