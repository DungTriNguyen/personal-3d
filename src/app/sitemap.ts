import type { MetadataRoute } from "next";
import { dipLenGoogle, monLenGoogle, trangChungLenGoogle } from "@/domain/len-google";
import { getKho } from "@/data";
import { diaChi } from "@/shared/lib/seo";
import { duongDanAnh } from "@/shared/ui/anh";

/** Chỉ có trang được lên Google. Ngày cập nhật là ngày sửa thật ghi trong dữ liệu, không phải ngày build. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [mon, dip] = await Promise.all([getKho().dsMon(), getKho().dsDip()]);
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
  ];
}
