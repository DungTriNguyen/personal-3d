import chinhToi from "@brand/logo/svg/logo-khac-nen-toi.svg";
import nhoToi from "@brand/logo/svg/logo-khac-ban-nho-nen-toi.svg";
import { thuongHieu } from "@/shared/config/brand";

type SvgTinh = { src: string; width: number; height: number };

/** Bản nhỏ dùng khi logo rộng dưới 160 px, nét dày hơn cho rõ (brand/README.md). */
export function Logo({ ban = "nho", className }: { ban?: "chinh" | "nho"; className?: string }) {
  const f = (ban === "chinh" ? chinhToi : nhoToi) as SvgTinh;
  return <img src={f.src} width={f.width} height={f.height} alt={thuongHieu.ten} className={className} />;
}
