"use client";

import { useState } from "react";
import type { DipDayDu } from "@/domain/mon";
import { LichDip } from "@/features/chu-de";
import { useChu } from "@/shared/lib/ngon-ngu";
import { Anh } from "@/shared/ui/anh";
import { LienKet } from "@/shared/ui/lien-ket";

type Dip = Pick<DipDayDu, "slug" | "ten" | "cauTa" | "ngayLe" | "moTu" | "hanDat" | "anhBia">;

/** Danh sách dịp. Màn rộng có thêm ảnh đổi theo dòng đang trỏ, điện thoại không tải ảnh này. */
export function ChoDip({ ds }: { ds: Dip[] }) {
  const chu = useChu();
  const [ro, datRo] = useState(0);
  return (
    <section data-mau="dem" className="bg-son-dam bien doan text-tren-nhan">
      <div className="grid items-start lg:grid-cols-[minmax(0,1fr)_minmax(0,440px)] lg:gap-[6vw]">
        <div>
          <h2 className="mb-6 text-[clamp(1.9rem,3vw,2.6rem)]">{chu.trangChu.choDip}</h2>
          <ul>
            {ds.map((d, i) => (
              <li key={d.slug} onPointerEnter={() => datRo(i)} onFocus={() => datRo(i)}>
                <LienKet href={`/chu-de/${d.slug}`} className="dong-dip">
                  <strong className="font-d">{d.ten}</strong>
                  <span className="dong-dip-phu">
                    <LichDip lich={d} cauTa={d.cauTa} />
                  </span>
                </LienKet>
              </li>
            ))}
          </ul>
        </div>
        <div aria-hidden="true" className="sticky top-28 hidden aspect-[4/5] overflow-hidden bg-then lg:block">
          {ds.map((d, i) => (
            <span
              key={d.slug}
              className={`absolute inset-0 transition-opacity duration-300 ${i === ro ? "" : "opacity-0"}`}
            >
              <Anh anh={d.anhBia} sizes="440px" trangTri className="size-full object-cover" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
