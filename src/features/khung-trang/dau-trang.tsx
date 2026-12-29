import Link from "next/link";
import type { DipDayDu } from "@/domain/mon";
import { ThongBaoDip } from "@/features/chu-de";
import { NutNhan } from "@/features/nhan-tin";
import { chu } from "@/shared/config/chu-giao-dien";
import { thuongHieu } from "@/shared/config/brand";
import { Logo } from "@/shared/ui/logo";
import { ThucDon } from "./thuc-don";

export function DauTrang({ dip }: { dip: DipDayDu[] }) {
  const muc = [
    { ten: chu.chung.tatCaMon, href: "/mon" },
    ...dip.map((d) => ({ ten: d.ten, href: `/chu-de/${d.slug}` })),
  ];
  return (
    <>
      <ThongBaoDip
        ds={dip.map(({ slug, ten, thuTu, ngayLe, moTu, hanDat }) => ({ slug, ten, thuTu, ngayLe, moTu, hanDat }))}
      />
      <header className="sticky top-0 z-30 flex h-(--cao-dau) items-center gap-[clamp(16px,3vw,44px)] bg-then bien text-trung">
        <Link
          href="/"
          aria-label={`${thuongHieu.ten}, ${chu.chung.trangChu.toLowerCase()}`}
          className="inline-flex min-h-11 items-center"
        >
          <Logo className="h-9 w-auto lg:h-10" />
        </Link>
        <nav aria-label={chu.chung.dieuHuong} className="mr-auto hidden gap-[clamp(14px,2vw,30px)] lg:flex">
          {muc.slice(0, 5).map((m) => (
            <Link
              key={m.href}
              href={m.href}
              className="border-b-[1.5px] border-transparent py-2.5 whitespace-nowrap hover:border-lua"
            >
              {m.ten}
            </Link>
          ))}
        </nav>
        <NutNhan className="nut nut-son ml-auto min-h-11 px-4 py-2 lg:ml-0">{chu.chung.nhanShop}</NutNhan>
        <ThucDon muc={muc} />
      </header>
    </>
  );
}
