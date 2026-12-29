import { trangChungLenGoogle } from "@/domain/len-google";
import { getKho } from "@/data";
import { LocMon, TheMon } from "@/features/mon";
import { chu } from "@/shared/config/chu-giao-dien";
import { JsonLd } from "@/shared/lib/json-ld";
import { danhSachLd, duongDanLd, pageMetadata } from "@/shared/lib/seo";
import { DuongDan } from "@/shared/ui/duong-dan";

const BUOC = [
  { ten: chu.chung.trangChu, href: "/" },
  { ten: chu.chung.tatCaMon, href: "/mon" },
];

export async function generateMetadata() {
  const ds = await getKho().dsMon();
  return pageMetadata({
    duong: "/mon",
    tieuDe: "Đồ in 3D khắc tên theo yêu cầu",
    moTa: "Tất cả món khắc tên được: bảng tên, hộp trang sức, chân nến, bình hoa, móc khóa, chữ Phúc. Mỗi món có giá, cỡ, số ngày làm và ô gõ tên để xem thử.",
    anhChiaSe: `mon-${ds[0]!.slug}`,
    lenGoogle: trangChungLenGoogle(ds),
  });
}

export default async function TrangTatCaMon() {
  const [ds, dip] = await Promise.all([getKho().dsMon(), getKho().dsDip()]);
  const nhanTruoc = [...ds].sort((a, b) => Number(b.trangThai === "nhan-dat") - Number(a.trangThai === "nhan-dat"));
  return (
    <div className="bien pt-3 pb-24">
      <JsonLd data={duongDanLd(BUOC)} />
      <JsonLd data={danhSachLd(nhanTruoc)} />
      <DuongDan buoc={BUOC} />
      <h1 className="mt-4 lg:mt-8">{chu.mon.dsTieuDe}</h1>
      <p className="mt-3 max-w-[60ch] text-[1.1rem] text-phu">{chu.mon.dsTa}</p>
      <LocMon
        dip={dip.map((d) => ({ slug: d.slug, ten: d.ten }))}
        ds={nhanTruoc.map((m) => ({
          slug: m.slug,
          dip: m.dip,
          gia: m.gia,
          ngay: m.soNgay[1],
          the: <TheMon mon={m} cap="h2" />,
        }))}
      />
    </div>
  );
}
