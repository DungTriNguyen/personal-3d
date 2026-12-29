"use client";

import { useRef, useState } from "react";
import { DAI_TOI_DA } from "@/domain/chu-khac";
import { thamSo } from "@/domain/lien-ket";
import type { AnhDayDu } from "@/domain/mon";
import type { MonGon } from "@/features/mon";
import { datTen, TenMau, useTen, useVuaMon } from "@/features/thu-chu";
import { canhKhiGo } from "@/shared/lib/canh-khi-go";
import { useChu } from "@/shared/lib/ngon-ngu";
import { Anh } from "@/shared/ui/anh";
import { ChonMau } from "@/shared/ui/chon-mau";
import { LienKet } from "@/shared/ui/lien-ket";
import { NhanAnh } from "@/shared/ui/nhan-anh";

/** Đầu trang chủ: ảnh chụp món thật, bên cạnh là ô gõ tên với mẫu chữ đổi theo. mon là món khách đặt được ngay. */
export function DauTrangChu({ anh, mon }: { anh: AnhDayDu; mon: MonGon }) {
  const ten = useTen();
  const chu = useChu();
  const t = chu.trangChu;
  const [idMau, datMau] = useState(mon.mau[0]!.id);
  const mau = mon.mau.find((m) => m.id === idMau) ?? mon.mau[0]!;
  const hien = ten.trim() || mon.khac.goiY;
  const { phong, rongEm } = useVuaMon(hien, mon.khac);
  const mauChu = useRef<HTMLDivElement>(null);
  const chon = { chu: ten.trim(), kieu: mon.kieu[0]!.id, mau: mau.id, soLuong: 1 };

  return (
    <section className="dau-trang-chu">
      <div className="relative min-h-0">
        <Anh
          anh={anh}
          sizes="(min-width: 1024px) 58vw, 100vw"
          uuTien
          className="aspect-[5/4] size-full object-cover max-lg:max-h-[max(240px,56svh)] lg:aspect-auto"
        />
        <NhanAnh loai={anh.loai} chu={chu} />
      </div>
      <div className="dau-trang-chu-chu">
        <h1>{t.tieuDe}</h1>
        <p className="mt-3 max-w-[40ch] text-[1.1rem] text-phu lg:mt-5">{t.ta}</p>
        <div ref={mauChu} className="mt-6 lg:mt-9">
          <TenMau chu={hien} mau={mau} phong={phong} rongEm={rongEm} />
        </div>
        <label className="mt-4 grid gap-2 text-[.95rem] font-semibold">
          {t.oTen}
          <input
            type="text"
            name="ten"
            className="o-nhap"
            value={ten}
            maxLength={DAI_TOI_DA}
            placeholder={mon.khac.goiY}
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="done"
            onFocus={(e) => canhKhiGo(e.currentTarget, mauChu.current)}
            onChange={(e) => datTen(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
          />
        </label>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
          <ChonMau nhan={chu.mon.mau} ten="mau-dau" ds={mon.mau} chon={mau.id} dat={datMau} />
          <LienKet href={`/mon/${mon.slug}?${thamSo(chon)}`} prefetch={false} className="nut nut-son max-sm:w-full">
            {t.khacLenMon(mon.ten)}
          </LienKet>
        </div>
      </div>
    </section>
  );
}
