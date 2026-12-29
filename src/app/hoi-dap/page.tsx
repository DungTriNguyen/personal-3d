import { NHOM_HOI } from "@/domain/dieu-khoan";
import { getKho } from "@/data";
import { NutNhan } from "@/features/nhan-tin";
import { chu } from "@/shared/config/chu-giao-dien";
import { chuTrang } from "@/shared/config/chu-trang";
import { buocTrang, seoTrang } from "@/shared/lib/seo-trang";
import { BangNhua } from "@/shared/ui/bang-nhua";
import { HoiDap } from "@/shared/ui/hoi-dap";
import { KhungDoc, MucDoc } from "@/shared/ui/khung-doc";

export const generateMetadata = () => seoTrang("hoi-dap", getKho());

export default async function TrangHoiDap() {
  const hoi = await getKho().hoiDap();
  const t = chuTrang.hoiDap;
  return (
    <KhungDoc buoc={buocTrang("hoi-dap")} tieuDe={t.tieuDe} moDau={t.moDau}>
      {NHOM_HOI.map((n) => (
        <MucDoc key={n} de={t.nhom[n]}>
          <HoiDap ds={hoi.filter((h) => h.nhom === n)} />
          {n === "nhua" && (
            <div className="mt-6">
              <h3 className="mb-2">{chu.trangChu.nhua}</h3>
              <BangNhua />
            </div>
          )}
        </MucDoc>
      ))}
      <NutNhan className="nut nut-son mt-12 max-sm:w-full">{chu.chung.nhanShop}</NutNhan>
    </KhungDoc>
  );
}
