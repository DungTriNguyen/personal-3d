"use client";

import { useState } from "react";
import { DAI_TOI_DA } from "@/domain/chu-khac";
import { thamSo } from "@/domain/lien-ket";
import { laChuViet } from "@/domain/ngon-ngu";
import type { MonGon } from "@/features/mon";
import { TenMau, useVuaMon } from "@/features/thu-chu";
import { useChu } from "@/shared/lib/ngon-ngu";
import { LienKet } from "@/shared/ui/lien-ket";

type Props = { mon: MonGon[]; nhom: { ten: string; cau: string[] }[] };

/** Chọn một câu là thấy mẫu chữ. Khung xem thử dính ở trên để cuộn danh sách vẫn nhìn được. */
export function ChonLoiChuc({ mon, nhom }: Props) {
  const [cau, datCau] = useState(nhom[0]!.cau[0]!);
  const [slug, datSlug] = useState(mon[0]!.slug);
  const m = mon.find((x) => x.slug === slug) ?? mon[0]!;
  const kq = useVuaMon(cau, m.khac);
  const hien = cau.trim() || m.khac.goiY;
  const mauHien = useVuaMon(hien, m.khac);
  const loi = useChu();
  const t = loi.loiChuc;
  const bao =
    kq.loi?.loai === "ky-tu"
      ? loi.mon.kyTu(kq.loi.kyTu.join(" "))
      : kq.loi
        ? t.quaDai
        : kq.phong !== m.khac.phong[0]
          ? t.phongNho(m.khac.nhan)
          : t.vua(m.khac.nhan);
  const chon = { chu: cau, kieu: m.kieu[0]!.id, mau: m.mau[0]!.id, soLuong: 1 };

  return (
    <div className="mt-10 grid gap-x-[5vw] gap-y-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      <div className="sticky top-(--cao-dau) z-10 -mx-(--le) self-start bg-nen pb-3 lg:top-[calc(var(--cao-dau)+20px)] lg:mx-0">
        <TenMau chu={hien} mau={m.mau[0]!} phong={mauHien.phong} rongEm={mauHien.rongEm} className="aspect-[5/2]" />
        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 px-(--le) lg:px-0">
          <LienKet href={`/mon/${m.slug}?${thamSo(chon)}`} prefetch={false} className="nut nut-son max-sm:w-full">
            {t.mo}
          </LienKet>
          <p role="status" className="min-h-[1.6em] flex-1 text-[.95rem] text-phu">
            {bao}
          </p>
        </div>
      </div>

      <div className="grid gap-8">
        <fieldset>
          <legend className="mb-2 text-[.95rem] font-semibold">{t.mon}</legend>
          <div className="grid grid-cols-2 gap-2">
            {mon.map((x) => (
              <label key={x.slug} className="o-chon text-center">
                <input type="radio" name="mon" checked={slug === x.slug} onChange={() => datSlug(x.slug)} />
                <span>{x.ten}</span>
              </label>
            ))}
          </div>
        </fieldset>
        {nhom.map((n) => (
          <fieldset key={n.ten}>
            <legend className="mb-2 text-[.95rem] font-semibold">{n.ten}</legend>
            <div>
              {n.cau.map((c) => (
                <label key={c} className="dong-chon">
                  <input type="radio" name="cau" checked={cau === c} onChange={() => datCau(c)} />
                  <span lang={laChuViet(c) ? "vi" : undefined} className="font-d text-[1.45rem] leading-tight">
                    {c}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
        <label className="grid gap-2 text-[.95rem] font-semibold">
          {t.sua}
          <input
            type="text"
            className="o-nhap font-d text-[1.35rem]"
            value={cau}
            maxLength={DAI_TOI_DA}
            autoComplete="off"
            aria-invalid={Boolean(kq.loi)}
            onChange={(e) => datCau(e.target.value)}
          />
        </label>
      </div>
    </div>
  );
}
