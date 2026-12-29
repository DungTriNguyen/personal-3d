import Link from "next/link";
import type { DipDayDu } from "@/domain/mon";
import { ThongBaoDip } from "@/features/chu-de";
import { LinkDanhSach } from "@/features/danh-sach";
import { NutNhan } from "@/features/nhan-tin";
import { chu } from "@/shared/config/chu-giao-dien";
import { thuongHieu } from "@/shared/config/brand";
import { TRANG_MENU, trangThongTin } from "@/shared/config/trang-thong-tin";
import { Logo } from "@/shared/ui/logo";
import { ThucDon } from "./thuc-don";

/** Số dịp trên thanh đầu trang của máy tính. Các dịp còn lại nằm ở trang chủ và chân trang. */
const SO_DIP = 3;

export function DauTrang({ dip }: { dip: DipDayDu[] }) {
  const mon = [
    { ten: chu.chung.tatCaMon, href: "/mon" },
    ...dip.map((d) => ({ ten: d.ten, href: `/chu-de/${d.slug}` })),
  ];
  const trang = TRANG_MENU.map((t) => ({ ten: trangThongTin[t].ten, href: `/${t}` }));
  const lk = "border-b-[1.5px] border-transparent py-2.5 whitespace-nowrap hover:border-lua";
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
        <nav aria-label={chu.chung.dieuHuong} className="mr-auto hidden gap-[clamp(14px,1.8vw,28px)] lg:flex">
          {[...mon.slice(0, 1 + SO_DIP), ...trang.slice(0, 2)].map((m) => (
            <Link key={m.href} href={m.href} className={lk}>
              {m.ten}
            </Link>
          ))}
        </nav>
        <LinkDanhSach className={`${lk} hidden lg:inline`} />
        <NutNhan className="nut nut-son ml-auto min-h-11 px-4 py-2 lg:ml-0">{chu.chung.nhanShop}</NutNhan>
        <ThucDon mon={mon} trang={trang} />
      </header>
    </>
  );
}
