"use client";

import Link from "next/link";
import { ngayGon, trangThaiDip, xepDip, type LichDip } from "@/domain/lich";
import { chu } from "@/shared/config/chu-giao-dien";
import { useLuc } from "@/shared/lib/dung-trinh-duyet";

type Dip = LichDip & { slug: string; ten: string; thuTu: number };

/** Dòng trên cùng: dịp đang nhận đặt và gần ngày nhất. Không có dịp nào thì hiện câu chung. */
export function ThongBaoDip({ ds }: { ds: Dip[] }) {
  const luc = useLuc();
  const d = luc === null ? undefined : xepDip(ds, luc).find((x) => trangThaiDip(x, luc) === "dang-nhan");
  return (
    <section
      data-mau="dem"
      aria-label={chu.chung.thongBaoTen}
      className="bg-son-dam px-3 text-center text-[.9rem] leading-6 text-tren-nhan"
    >
      {d ? (
        <Link href={`/chu-de/${d.slug}`} className="inline-flex min-h-11 items-center gap-1.5 lg:min-h-10">
          {chu.chung.thongBaoDip(d.ten, ngayGon(d.hanDat!))}
        </Link>
      ) : (
        <span className="inline-flex min-h-11 items-center lg:min-h-10">{chu.chung.thongBao}</span>
      )}
    </section>
  );
}
