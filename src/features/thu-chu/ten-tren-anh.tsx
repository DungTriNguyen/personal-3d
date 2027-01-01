"use client";

import { useEffect, useState, type CSSProperties } from "react";
import type { AnhDayDu, ChoTen, PhongKhac } from "@/domain/mon";
import { phongKhac } from "@/shared/config/brand";
import { useChu } from "@/shared/lib/ngon-ngu";
import { Anh } from "@/shared/ui/anh";

/** Ngừng gõ chừng này thì tên mới hiện lên ảnh, để không chạy hiệu ứng theo từng phím. */
const NGUNG_GO_MS = 350;

type Props = { chu: string; phong: PhongKhac; rongEm: number; anh: AnhDayDu & { choTen: ChoTen } };

/**
 * Tên khách gõ đặt lên ảnh món thật, hiện dần từ trái sang phải trong nửa giây.
 * Đây là hình ghép nên luôn có nhãn "Hình xem thử". Soát chính tả thì nhìn mẫu chữ phẳng ở TenMau.
 */
export function TenTrenAnh({ chu, phong, rongEm, anh }: Props) {
  const nhan = useChu().chung.hinhXemThu;
  const [xong, datXong] = useState({ chu, phong, rongEm });
  useEffect(() => {
    const t = setTimeout(() => datXong({ chu, phong, rongEm }), NGUNG_GO_MS);
    return () => clearTimeout(t);
  }, [chu, phong, rongEm]);

  const { x, y, rong, cao, xoay, mauChu } = anh.choTen;
  const p = phongKhac[xong.phong];
  const cho = {
    "--em": xong.rongEm || Math.max(xong.chu.length * 0.52, 1),
    left: `${x}%`,
    top: `${y}%`,
    width: `${rong}%`,
    height: `${cao}%`,
    rotate: `${xoay}deg`,
    color: mauChu,
  } as CSSProperties;

  return (
    <div className="ten-tren-anh" style={{ aspectRatio: `${anh.rong} / ${anh.cao}` }}>
      <Anh anh={anh} sizes="(min-width: 1024px) 40vw, 92vw" className="absolute inset-0 size-full" />
      <div className="ten-tren-anh-cho" style={cho} aria-hidden="true">
        <span
          key={xong.chu}
          style={{ fontFamily: `var(${p.bien})`, fontWeight: p.dam, WebkitTextStrokeWidth: `${p.themNet}em` }}
        >
          {xong.chu}
        </span>
      </div>
      <span className="nhan-anh">{nhan}</span>
    </div>
  );
}
