import Link from "next/link";
import { hienGia, hienSoNgay } from "@/domain/gia";
import type { MonDayDu } from "@/domain/mon";
import { chu } from "@/shared/config/chu-giao-dien";
import { Anh } from "@/shared/ui/anh";
import { NhanAnh } from "@/shared/ui/nhan-anh";

type Props = {
  mon: MonDayDu;
  sizes?: string;
  className?: string;
  /** Tỉ lệ khung ảnh, đổi theo chỗ đặt thẻ. */
  khung?: string;
  cap?: "h2" | "h3";
};

const SIZES = "(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 50vw";

export function TheMon({ mon, sizes = SIZES, className = "", khung = "aspect-[4/4.8]", cap: Cap = "h3" }: Props) {
  const sapCo = mon.trangThai === "sap-co";
  return (
    <Link href={`/mon/${mon.slug}`} className={`the-mon group ${className}`}>
      <span className={`the-anh ${khung}`}>
        <Anh anh={mon.anh[0]!} sizes={sizes} className="absolute inset-0 size-full object-cover" />
        <NhanAnh loai={mon.anh[0]!.loai} />
      </span>
      <span className="grid gap-x-4 gap-y-0.5 sm:grid-cols-[1fr_auto] sm:items-baseline">
        <Cap className="text-[1.3rem] leading-tight sm:text-[1.5rem]">{mon.ten}</Cap>
        <b className="font-semibold whitespace-nowrap tabular-nums">{hienGia(mon)}</b>
        <span className="text-[.95rem] text-phu">
          {sapCo
            ? `${chu.chung.sapCo}, ${chu.chung.giaDuKien.toLowerCase()}`
            : chu.chung.lamTrong(hienSoNgay(mon.soNgay))}
        </span>
      </span>
    </Link>
  );
}
