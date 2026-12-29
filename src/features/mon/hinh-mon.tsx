"use client";

import { useState, type ReactNode } from "react";
import type { LuaChon } from "@/domain/gia";
import type { PhongKhac } from "@/domain/mon";
import { ChupDen, PhienKhac } from "@/features/thu-chu";
import { useChu } from "@/shared/lib/ngon-ngu";
import { BieuTuong } from "@/shared/ui/bieu-tuong";
import { NhanAnh } from "@/shared/ui/nhan-anh";
import type { MonGon } from "./mon-gon";

type Props = { mon: MonGon; chon: LuaChon; phong: PhongKhac; anhCho?: ReactNode; uuTien?: boolean };

/** Khung xem thử: đèn thì hiện chữ trên ảnh chụp đèn, món khác thì hiện trên phiến khắc. */
export function HinhMon({ mon, chon, phong, anhCho, uuTien }: Props) {
  const loi = useChu();
  const [tat, datTat] = useState(false);
  const chuHien = chon.chu.trim() || mon.khac.goiY;

  if (mon.canhDen) {
    return (
      <figure className="grid gap-3">
        <div data-mau="dem" className="khung-den tran-le">
          <ChupDen
            doc={mon.canhDen}
            chu={chuHien}
            kieu="sam"
            tat={tat}
            uuTien={uuTien}
            sizes="(min-width: 1024px) 56vw, 105vw"
          />
          <NhanAnh loai={mon.canhDen.bat.loai} chu={loi} trai />
          <button
            type="button"
            className="nut-den absolute right-3 bottom-3 z-10"
            aria-pressed={!tat}
            onClick={() => datTat(!tat)}
          >
            <BieuTuong ten="power" className="size-5" />
            {tat ? loi.trangChu.batDen : loi.trangChu.tatDen}
          </button>
        </div>
        <figcaption className="text-[.95rem] text-phu">{loi.mon.denHuongDan}</figcaption>
      </figure>
    );
  }
  const mau = mon.mau.find((m) => m.id === chon.mau) ?? mon.mau[0]!;
  return (
    <figure className="grid gap-3">
      <div className="relative tran-le">
        <PhienKhac chu={chuHien} kieu={chon.kieu} chat={mau.chat} phong={phong} anhCho={anhCho} />
        <NhanAnh loai="xem-thu" chu={loi} />
      </div>
      <figcaption className="text-[.95rem] text-phu max-lg:hidden">{loi.mon.phienHuongDan}</figcaption>
    </figure>
  );
}
