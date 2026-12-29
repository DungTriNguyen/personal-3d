"use client";

import Link from "next/link";
import { useState } from "react";
import { boMuc, daLuu, LUU_TOI_DA, themMuc, type MucLuu } from "@/domain/danh-sach";
import { chu } from "@/shared/config/chu-giao-dien";
import { suaDanhSach, useDanhSach } from "./kho";

export function NutLuu({ muc, khoa }: { muc: MucLuu; khoa: boolean }) {
  const ds = useDanhSach() ?? [];
  const co = daLuu(ds, muc);
  const [day, datDay] = useState(false);

  const bam = () => {
    if (co) return suaDanhSach((cu) => boMuc(cu, muc));
    suaDanhSach((cu) => {
      const moi = themMuc(cu, muc);
      datDay(!daLuu(moi, muc));
      return moi;
    });
  };

  return (
    <div className="grid gap-1">
      <button type="button" className="nut nut-vien w-full" aria-pressed={co} disabled={khoa && !co} onClick={bam}>
        {co ? chu.mon.daLuu : chu.mon.luu}
      </button>
      <div role="status" className="flex flex-wrap items-center gap-x-4 text-[.95rem] text-phu">
        {day && !co && <span className="py-2.5">{chu.mon.dayCho(LUU_TOI_DA)}</span>}
        {ds.length > 0 && (
          <>
            <span>{chu.mon.daLuuTa(ds.length)}</span>
            <Link href="/danh-sach" className="inline-flex min-h-11 items-center text-chu underline underline-offset-4">
              {chu.mon.xemDanhSach}
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
