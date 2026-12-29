import type { MetadataRoute } from "next";
import {
  baiLenGoogle,
  dipLenGoogle,
  monLenGoogle,
  trangCamKetLenGoogle,
  trangChungLenGoogle,
} from "@/domain/len-google";
import { getKho } from "@/data";
import { DS_TRANG, trangThongTin } from "@/shared/config/trang-thong-tin";
import { diaChi } from "@/shared/lib/seo";
import { trangLenGoogle } from "@/shared/lib/seo-trang";
import { duongDanAnh } from "@/shared/ui/anh";

/** Chỉ có trang được lên Google. Ngày cập nhật là ngày sửa thật ghi trong dữ liệu, không phải ngày build. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const kho = getKho();
  const [mon, dip, bai, chinhSach, khoan] = await Promise.all([
    kho.dsMon(),
    kho.dsDip(),
    kho.dsBai(),
    kho.dsChinhSach(),
    kho.dieuKhoan(),
  ]);
  const camKet = trangCamKetLenGoogle(mon, khoan);
  const trang = await Promise.all(DS_TRANG.map(async (d) => ({ d, len: await trangLenGoogle(d, kho) })));
  const that = mon.filter(monLenGoogle);
  const dipThat = dip.filter((d) => dipLenGoogle(d.slug, mon));
  const moiNhat = [...that, ...dipThat]
    .map((x) => x.capNhat)
    .sort()
    .at(-1);
  return [
    ...(trangChungLenGoogle(mon) ? ["/", "/mon"].map((d) => ({ url: diaChi(d), lastModified: moiNhat })) : []),
    ...that.map((m) => ({
      url: diaChi(`/mon/${m.slug}`),
      lastModified: m.capNhat,
      images: m.anh.map((a) => diaChi(duongDanAnh(a, 1200))),
    })),
    ...dipThat.map((d) => ({ url: diaChi(`/chu-de/${d.slug}`), lastModified: d.capNhat })),
    ...bai.filter(baiLenGoogle).map((b) => ({ url: diaChi(`/goi-y/${b.slug}`), lastModified: b.capNhat })),
    ...trang.filter((t) => t.len).map(({ d }) => ({ url: diaChi(`/${d}`), lastModified: trangThongTin[d].capNhat })),
    ...(camKet ? chinhSach.map((c) => ({ url: diaChi(`/chinh-sach/${c.slug}`), lastModified: c.capNhat })) : []),
  ];
}
