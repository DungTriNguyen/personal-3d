import type { AnhDayDu, KieuKhac } from "@/domain/mon";
import type { NgonNgu } from "@/domain/ngon-ngu";
import { chuTheo } from "@/shared/config/chu-theo";
import { Anh } from "@/shared/ui/anh";
import { LienKet } from "@/shared/ui/lien-ket";
import { NhanAnh } from "@/shared/ui/nhan-anh";

export type KieuCoAnh = { kieu: KieuKhac; mon: { slug: string; ten: string }; anh: AnhDayDu };

/** Các kiểu làm chữ, mỗi kiểu một ảnh chụp món thật. */
export function BaKieu({ ds, nn }: { ds: KieuCoAnh[]; nn: NgonNgu }) {
  const chu = chuTheo(nn);
  return (
    <section className="bien doan">
      <h2>{chu.trangChu.baKieu}</h2>
      <p className="mt-4 max-w-[52ch] text-phu">{chu.trangChu.baKieuTa}</p>
      <ul className="mt-8 grid gap-x-[clamp(16px,2.2vw,32px)] gap-y-10 md:auto-cols-fr md:grid-flow-col lg:mt-12">
        {ds.map(({ kieu, mon, anh }) => (
          <li key={kieu}>
            <div className="the-anh">
              <Anh
                anh={anh}
                sizes={`(min-width: 768px) ${Math.round(92 / ds.length)}vw, 92vw`}
                className="aspect-[4/3] w-full object-cover"
              />
              <NhanAnh loai={anh.loai} chu={chu} />
            </div>
            <h3 className="mt-4">{chu.kieuKhac[kieu].ten}</h3>
            <p className="mt-1.5 text-phu">{chu.kieuKhac[kieu].ta}</p>
            <LienKet
              href={`/mon/${mon.slug}`}
              className="inline-flex min-h-11 items-center underline underline-offset-4"
            >
              {mon.ten}
            </LienKet>
          </li>
        ))}
      </ul>
    </section>
  );
}
