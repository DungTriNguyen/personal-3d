"use client";

import { useState } from "react";
import type { ChatLieu, KieuKhac } from "@/domain/mon";
import { PhienKhac, useTen, useVuaMon } from "@/features/thu-chu";
import { chu } from "@/shared/config/chu-giao-dien";

const KIEU = Object.keys(chu.kieuKhac) as KieuKhac[];
const CHAT = Object.keys(chu.chatLieu) as ChatLieu[];
/** Phiến này chỉ để xem ba kiểu, lấy cỡ của bảng tên để chọn phông cho tên dài. */
const VUNG = { rongMm: 142, caoMm: 26, phong: ["lon" as const, "nho" as const] };

export function BaKieu({ goiY }: { goiY: string }) {
  const ten = useTen().trim() || goiY;
  const [kieu, datKieu] = useState<KieuKhac>("chim");
  const [chat, datChat] = useState<ChatLieu>("then");
  const { phong } = useVuaMon(ten, VUNG);

  return (
    <section className="bien doan">
      <div className="grid gap-7 lg:grid-cols-[minmax(0,7fr)_minmax(290px,4fr)] lg:items-center lg:gap-[5vw]">
        <PhienKhac className="tran-le" chu={ten} kieu={kieu} chat={chat} phong={phong} />
        <div>
          <h2>{chu.trangChu.baKieu}</h2>
          <p className="mt-4 max-w-[44ch] text-phu">{chu.trangChu.baKieuTa}</p>
          <fieldset className="mt-6">
            <legend className="sr-only">{chu.mon.kieu}</legend>
            {KIEU.map((k) => (
              <label key={k} className="dong-chon">
                <input type="radio" name="ba-kieu" checked={kieu === k} onChange={() => datKieu(k)} />
                <b className="font-semibold">{chu.kieuKhac[k].ten}</b>
                <span className="col-start-2 text-[.95rem] text-phu">{chu.kieuKhac[k].ta}</span>
              </label>
            ))}
          </fieldset>
          <fieldset className="mt-6">
            <legend className="sr-only">{chu.mon.mau}</legend>
            <div className="flex flex-wrap gap-2">
              {CHAT.map((c) => (
                <label key={c} className="o-chat">
                  <input type="radio" name="ba-chat" checked={chat === c} onChange={() => datChat(c)} />
                  <i data-chat={c} aria-hidden="true" />
                  {chu.chatLieu[c]}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      </div>
    </section>
  );
}
