"use client";

import { useState } from "react";
import { DAI_TOI_DA } from "@/domain/chu-khac";
import type { CanhDen as Canh } from "@/domain/mon";
import { soanTinHoi } from "@/domain/tin-nhan";
import { NutNhan } from "@/features/nhan-tin";
import { ChupDen, datTen, useTen, type KieuChuDen } from "@/features/thu-chu";
import { canhKhiGo } from "@/shared/lib/canh-khi-go";
import { useChu, useNn } from "@/shared/lib/ngon-ngu";
import { BieuTuong } from "@/shared/ui/bieu-tuong";
import { LienKet } from "@/shared/ui/lien-ket";

type Props = {
  canh: { doc: Canh; ngang: Canh };
  den: { ma: string; ten: string; khac: { goiY: string } };
  /** Món không có điện mà khách đặt được ngay với cái tên vừa gõ. */
  bangTen: { slug: string };
};

/** Cảnh đầu trang chủ: gõ tên, tên hiện trên chụp đèn. Trên điện thoại, ô gõ nằm ngay dưới ngọn đèn. */
export function CanhDen({ canh, den, bangTen }: Props) {
  const ten = useTen();
  const [kieu, datKieu] = useState<KieuChuDen>("sam");
  const [tat, datTat] = useState(false);
  const nn = useNn();
  const t = useChu().trangChu;

  return (
    <section data-mau="dem" className="canh">
      <ChupDen
        doc={canh.doc}
        ngang={canh.ngang}
        chu={ten.trim() || den.khac.goiY}
        kieu={kieu}
        tat={tat}
        uuTien
        sizes="100vw"
      />
      <div className="canh-chu">
        <div>
          <h1>{t.tieuDe}</h1>
          <p className="canh-ta">{t.ta}</p>
        </div>
        <div className="canh-khoi">
          <label className="o-ten">
            {t.oTen}
            <input
              type="text"
              name="ten"
              value={ten}
              maxLength={DAI_TOI_DA}
              placeholder={den.khac.goiY}
              autoComplete="off"
              spellCheck={false}
              enterKeyHint="done"
              onFocus={(e) => canhKhiGo(e.currentTarget, e.currentTarget.closest("section")?.querySelector("canvas"))}
              onChange={(e) => datTen(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
            />
          </label>
          <div className="my-4 flex flex-wrap gap-2 md:mt-5 md:mb-7">
            {(["sam", "sang"] as const).map((k) => (
              <button key={k} type="button" className="nut-den" aria-pressed={kieu === k} onClick={() => datKieu(k)}>
                {k === "sam" ? t.chuSam : t.chuSang}
              </button>
            ))}
            <button type="button" className="nut-den" aria-pressed={tat} onClick={() => datTat(!tat)}>
              <BieuTuong ten="power" className="size-5" />
              {tat ? t.batDen : t.tatDen}
            </button>
          </div>
          <div className="flex flex-col gap-x-6 gap-y-3 md:flex-row md:flex-wrap md:items-center">
            <LienKet href={`/mon/${bangTen.slug}`} className="nut nut-son">
              {t.khacLenBangTen}
            </LienKet>
            <p className="flex flex-wrap items-center gap-x-2 text-phu">
              {t.denDangThu}
              <NutNhan loi={soanTinHoi(den, nn)} className="min-h-11 underline underline-offset-4">
                {t.baoKhiCoDen}
              </NutNhan>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
