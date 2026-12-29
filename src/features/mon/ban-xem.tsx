"use client";

import { useState, type ReactNode } from "react";
import { ghiGia, tamTinh } from "@/domain/gia";
import { linkXem, thamSo } from "@/domain/lien-ket";
import { maDoiChieu } from "@/domain/ma-doi-chieu";
import { duongTheo } from "@/domain/ngon-ngu";
import { soanTinDat, soanTinHoi } from "@/domain/tin-nhan";
import { chep, moNhanTin } from "@/features/nhan-tin";
import { useVuaMon } from "@/features/thu-chu";
import { useChu, useNn } from "@/shared/lib/ngon-ngu";
import { LienKet } from "@/shared/ui/lien-ket";
import { useLuaChon } from "./dung-chon";
import { HinhMon } from "./hinh-mon";
import type { MonGon } from "./mon-gon";

/** Bản xem thử mở từ link: để shop đối chiếu, hoặc để khách gửi cho người khác xem. */
export function BanXem({ mon, anhCho }: { mon: MonGon; anhCho?: ReactNode }) {
  const nn = useNn();
  const loi = useChu();
  const { chon } = useLuaChon(mon);
  const { phong } = useVuaMon(chon.chu, mon.khac);
  const [baoTin, datBaoTin] = useState("");
  const mau = mon.mau.find((m) => m.id === chon.mau) ?? mon.mau[0]!;
  const sapCo = mon.trangThai === "sap-co";
  const dong: [string, string][] = [
    [loi.mon.kieu, loi.kieuKhac[chon.kieu].ten],
    [loi.mon.mau, mau.ten],
    [loi.mon.soLuong, String(chon.soLuong)],
    [sapCo ? loi.chung.giaDuKien : loi.mon.tamTinh, ghiGia(tamTinh(mon, chon), mon.giaTu, nn)],
    [loi.mon.maDoi, maDoiChieu(mon.ma, chon)],
  ];

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-16">
      <HinhMon mon={mon} chon={chon} phong={phong} anhCho={anhCho} uuTien />
      <div className="grid gap-6">
        <h2 className="text-[2rem] leading-tight break-words">
          {chon.chu.trim() ? loi.xem.moDau(chon.chu.trim()) : loi.xem.chuaCoTen}
        </h2>
        <dl className="so-lieu">
          {dong.map(([t, d]) => (
            <div key={t}>
              <dt>{t}</dt>
              <dd className="tabular-nums">{d}</dd>
            </div>
          ))}
        </dl>
        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            className="nut nut-son sm:col-span-2"
            onClick={() =>
              moNhanTin(
                sapCo
                  ? soanTinHoi(mon, nn)
                  : soanTinDat(mon, mau.ten, chon, location.origin + duongTheo(nn, linkXem(mon.slug, chon)), nn),
              )
            }
          >
            {sapCo ? loi.mon.baoKhiCo : loi.mon.dat}
          </button>
          <LienKet className="nut nut-vien" href={`/mon/${mon.slug}?${thamSo(chon)}`} prefetch={false}>
            {loi.xem.sua}
          </LienKet>
          <button
            type="button"
            className="nut nut-vien"
            onClick={async () => datBaoTin((await chep(location.href)) ? loi.xem.daChepLink : location.href)}
          >
            {loi.xem.chepLink}
          </button>
        </div>
        <p role="status" className="min-h-[1.6em] text-[.95rem] break-all">
          {baoTin}
        </p>
      </div>
    </div>
  );
}
