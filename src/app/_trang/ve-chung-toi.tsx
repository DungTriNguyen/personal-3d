import type { NgonNgu } from "@/domain/ngon-ngu";
import { chonAnhDauTrang } from "@/domain/mon";
import { getKho } from "@/data";
import { thuongHieu } from "@/shared/config/brand";
import { chuTheo, chuTrangTheo } from "@/shared/config/chu-theo";
import { JsonLd } from "@/shared/lib/json-ld";
import { gioiThieuLd } from "@/shared/lib/seo";
import { buocTrang, seoTrang } from "@/shared/lib/seo-trang";
import { Anh } from "@/shared/ui/anh";
import { KhungDoc, MucDoc, YDoc } from "@/shared/ui/khung-doc";
import { LienKet } from "@/shared/ui/lien-ket";
import { NhanAnh } from "@/shared/ui/nhan-anh";

/** Ảnh đầu trang giống trang chủ: ảnh thật ghi dauTrang, chưa có thì ảnh món này. */
const MON_DAU = "the-qua-khac-ten";

export const seo = (nn: NgonNgu) => seoTrang("ve-chung-toi", getKho(nn), nn);

export async function Trang({ nn }: { nn: NgonNgu }) {
  const kho = getKho(nn);
  const mon = await kho.dsMon();
  const anhDau = chonAnhDauTrang(mon, MON_DAU)?.anh;
  if (!anhDau) throw new Error(`Trang giới thiệu cần món ${MON_DAU}`);
  const chu = chuTheo(nn);
  const t = chuTrangTheo(nn).veChungToi;
  const doan = "max-w-[60ch] text-[1.08rem]";

  return (
    <KhungDoc
      nn={nn}
      buoc={buocTrang("ve-chung-toi", nn)}
      tieuDe={t.tieuDe}
      moDau={t.moDau}
      canhDau={
        <div className="the-anh aspect-[4/3] max-lg:max-h-[max(240px,56svh)] max-lg:w-full">
          <Anh
            anh={anhDau}
            sizes="(min-width: 1024px) 38vw, 92vw"
            uuTien
            className="absolute inset-0 size-full object-cover"
          />
          <NhanAnh loai={anhDau.loai} chu={chu} />
        </div>
      }
    >
      <JsonLd data={gioiThieuLd(nn)} />
      <MucDoc de={t.tenDe}>
        {thuongHieu.chuyen[nn].map((x) => (
          <p key={x} className={doan}>
            {x}
          </p>
        ))}
      </MucDoc>
      <MucDoc de={t.lamDe}>
        <ol className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
          {t.lam.map((b, i) => (
            <li key={b.de} className="grid grid-cols-[2.2rem_1fr]">
              <span className="font-d text-[1.9rem] leading-none text-diem" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <h3 className="text-[1.35rem]">{b.de}</h3>
                <p className="mt-1.5 text-phu">{b.ta}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="the-anh mt-3 aspect-[16/9]">
          <Anh
            anh={kho.anh({ tep: "viec-in-lop", ta: t.anhIn, loai: "tam" })}
            sizes="(min-width: 1024px) 54vw, 92vw"
            className="absolute inset-0 size-full object-cover"
          />
          <NhanAnh loai="tam" chu={chu} />
        </div>
      </MucDoc>
      <MucDoc de={t.giuDe}>
        <YDoc ds={t.giu} />
      </MucDoc>
      <MucDoc de={t.mauDe}>
        {t.mau.map((x) => (
          <p key={x} className={doan}>
            {x}
          </p>
        ))}
        <LienKet
          href="/nguon-mau"
          className="inline-flex min-h-11 items-center justify-self-start underline underline-offset-4"
        >
          {t.mauNut}
        </LienKet>
      </MucDoc>
      <MucDoc de={t.khongDe}>
        <YDoc ds={t.khong} />
      </MucDoc>
      {mon.some((m) => m.demo) && (
        <MucDoc de={t.nayDe}>
          <p className={doan}>{t.nay}</p>
        </MucDoc>
      )}
      <MucDoc de={t.hoiDe}>
        <p className={doan}>{t.hoi}</p>
        <div className="flex flex-wrap gap-3">
          <LienKet href="/mon" className="nut nut-son max-sm:w-full">
            {t.nutMon}
          </LienKet>
          <LienKet href="/lam-rieng" className="nut nut-vien max-sm:w-full">
            {t.nutRieng}
          </LienKet>
        </div>
      </MucDoc>
    </KhungDoc>
  );
}
