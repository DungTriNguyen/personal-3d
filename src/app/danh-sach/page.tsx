import { getKho } from "@/data";
import { DanhSach } from "@/features/danh-sach";
import { AnhNho } from "@/features/mon";
import { chu } from "@/shared/config/chu-giao-dien";
import { chuTrang } from "@/shared/config/chu-trang";
import { pageMetadata } from "@/shared/lib/seo";
import { DuongDan } from "@/shared/ui/duong-dan";

const BUOC = [
  { ten: chu.chung.trangChu, href: "/" },
  { ten: chu.danhSach.ten, href: "/danh-sach" },
];

export function generateMetadata() {
  return pageMetadata({
    duong: "/danh-sach",
    tieuDe: chu.danhSach.ten,
    moTa: chuTrang.danhSach.moTa,
    anhChiaSe: "trang-chu",
    lenGoogle: false,
  });
}

export default async function TrangDanhSach() {
  const mon = (await getKho().dsMon()).filter((m) => m.trangThai === "nhan-dat");
  return (
    <div className="bien pt-3 pb-24">
      <DuongDan buoc={BUOC} />
      <h1 className="mt-4 lg:mt-8">{chu.danhSach.ten}</h1>
      <p className="mt-3 max-w-[60ch] text-[1.1rem] text-phu">{chuTrang.danhSach.ta}</p>
      <DanhSach
        mon={mon.map((m) => ({
          slug: m.slug,
          ma: m.ma,
          ten: m.ten,
          gia: m.gia,
          giaTu: m.giaTu,
          kieu: m.kieu,
          mau: m.mau.map(({ id, ten }) => ({ id, ten })),
          anh: <AnhNho mon={m} />,
        }))}
      />
    </div>
  );
}
