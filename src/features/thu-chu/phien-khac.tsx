"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { TEN_KIEU } from "@/domain/tin-nhan";
import { chu as loi } from "@/shared/config/chu-giao-dien";
import type { CachKhac, Phien } from "./phien";

type Props = CachKhac & {
  /** Ảnh tĩnh nằm sẵn trong HTML: hiện ngay khi chưa tải bộ dựng hình, và để Google đọc. */
  anhCho?: ReactNode;
  className?: string;
};

/** Phiến khắc rọi đèn theo tay. Bộ dựng hình chỉ tải khi khách cuộn gần tới. */
export function PhienKhac({ chu, kieu, chat, phong, anhCho, className = "" }: Props) {
  const khung = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const phien = useRef<Phien | null>(null);
  const nay = useRef<CachKhac>({ chu, kieu, chat, phong });
  const [san, datSan] = useState(false);

  useEffect(() => {
    nay.current = { chu, kieu, chat, phong };
    const hen = setTimeout(() => phien.current?.dat(nay.current), 40);
    return () => clearTimeout(hen);
  }, [chu, kieu, chat, phong]);

  useEffect(() => {
    const k = khung.current;
    if (!k) return;
    let con = true;
    const gan = new IntersectionObserver(
      (es) => {
        if (!es.some((e) => e.isIntersecting)) return;
        gan.disconnect();
        void Promise.all([import("./phien"), import("./do-chu").then((m) => m.doiPhong())]).then(([{ taoPhien }]) => {
          if (!con || !cv.current) return;
          phien.current = taoPhien(k, cv.current, nay.current);
          datSan(true);
        });
      },
      { rootMargin: "300px" },
    );
    gan.observe(k);
    return () => {
      con = false;
      gan.disconnect();
      phien.current?.bo();
      phien.current = null;
    };
  }, []);

  return (
    <div ref={khung} className={`phien ${className}`}>
      {anhCho}
      <canvas
        ref={cv}
        role="img"
        aria-label={`Chữ “${chu}”, ${TEN_KIEU[kieu].toLowerCase()}, ${loi.chatLieu[chat].toLowerCase()}`}
        className={san ? "opacity-100" : "opacity-0"}
      />
    </div>
  );
}
