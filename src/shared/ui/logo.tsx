import chinhToi from "@brand/logo/svg/logo-khac-nen-toi.svg";
import nhoSang from "@brand/logo/svg/logo-khac-ban-nho-nen-sang.svg";
import nhoToi from "@brand/logo/svg/logo-khac-ban-nho-nen-toi.svg";
import { thuongHieu } from "@/shared/config/brand";

type SvgTinh = { src: string; width: number; height: number };
type Props = {
  ban?: "chinh" | "nho";
  /** Đứng trên nền đổi theo giao diện sáng tối. Không có thì logo dành cho nền tối. */
  theoGiaoDien?: boolean;
  className?: string;
};

/** Bản nhỏ dùng khi logo rộng dưới 160 px, nét dày hơn cho rõ (brand/README.md). */
export function Logo({ ban = "nho", theoGiaoDien, className = "" }: Props) {
  const toi = (ban === "chinh" ? chinhToi : nhoToi) as SvgTinh;
  if (!theoGiaoDien) return <Hinh f={toi} className={className} />;
  return (
    <>
      <Hinh f={toi} className={`${className} sang:hidden`} />
      <Hinh f={nhoSang as SvgTinh} className={`${className} hidden sang:block`} lazy />
    </>
  );
}

function Hinh({ f, className, lazy }: { f: SvgTinh; className: string; lazy?: boolean }) {
  return (
    <img
      src={f.src}
      width={f.width}
      height={f.height}
      alt={thuongHieu.ten}
      className={className}
      loading={lazy ? "lazy" : undefined}
    />
  );
}
