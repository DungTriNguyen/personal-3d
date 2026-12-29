import Link from "next/link";
import type { DipDayDu, MonDayDu } from "@/domain/mon";
import { NutNhan } from "@/features/nhan-tin";
import { chu } from "@/shared/config/chu-giao-dien";
import { thuongHieu } from "@/shared/config/brand";
import { lienHe } from "@/shared/config/lien-he";
import { Logo } from "@/shared/ui/logo";

const LK = "inline-flex min-h-11 items-center py-1.5 leading-snug text-phu hover:text-trung hover:underline lg:min-h-9";

export function ChanTrang({ mon, dip }: { mon: MonDayDu[]; dip: DipDayDu[] }) {
  const cot = "mb-2 font-b text-base font-semibold tracking-normal text-tren-nhan";
  return (
    <footer className="bg-[color-mix(in_srgb,var(--then)_78%,black)] bien pt-16 pb-28 text-trung lg:pt-24 lg:pb-8">
      <div className="grid grid-cols-2 gap-x-6 gap-y-9 lg:grid-cols-[1.3fr_1.2fr_1fr_1fr]">
        <div className="col-span-2 lg:col-span-1">
          <h2 className={cot}>{thuongHieu.ten}</h2>
          <p className="max-w-[40ch] text-phu">{chu.chan.gioiThieu}</p>
        </div>
        <div>
          <h2 className={cot}>{chu.chan.mon}</h2>
          <ul>
            {mon.map((m) => (
              <li key={m.slug}>
                <Link href={`/mon/${m.slug}`} className={LK}>
                  {m.ten}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className={cot}>{chu.chan.dip}</h2>
          <ul>
            {dip.map((d) => (
              <li key={d.slug}>
                <Link href={`/chu-de/${d.slug}`} className={LK}>
                  {d.ten}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="col-span-2 lg:col-span-1">
          <h2 className={cot}>{chu.chan.nhan}</h2>
          <ul className="grid grid-cols-2 lg:grid-cols-1">
            {Object.values(lienHe).map((k) => (
              <li key={k.ten}>
                <NutNhan className={LK}>{k.ten}</NutNhan>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-14 overflow-hidden opacity-25" aria-hidden="true">
        <Logo ban="chinh" className="h-auto w-full" />
      </div>
      {mon.some((m) => m.demo) && (
        <div className="mt-6 border-t border-ke pt-5 text-[.9rem] text-phu">
          <p>{chu.chung.banXemThu}</p>
          <details>
            <summary className="inline-flex min-h-11 items-center underline underline-offset-4">
              {chu.chan.nguonAnh}
            </summary>
            <p className="max-w-[90ch]">{chu.chan.nguonAnhTa}</p>
          </details>
        </div>
      )}
    </footer>
  );
}
