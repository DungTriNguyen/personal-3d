"use client";

import { ngayGon, trangThaiDip, xepDip, type LichDip } from "@/domain/lich";
import { useLuc } from "@/shared/lib/dung-trinh-duyet";
import { useChu, useNn } from "@/shared/lib/ngon-ngu";
import { LienKet } from "@/shared/ui/lien-ket";

type Dip = LichDip & { slug: string; ten: string; thuTu: number };

/** Dòng trên cùng: dịp đang nhận đặt và gần ngày nhất. Không có dịp nào thì hiện câu chung. */
export function ThongBaoDip({ ds }: { ds: Dip[] }) {
  const luc = useLuc();
  const nn = useNn();
  const t = useChu().chung;
  const d = luc === null ? undefined : xepDip(ds, luc).find((x) => trangThaiDip(x, luc) === "dang-nhan");
  return (
    <section
      data-mau="dem"
      aria-label={t.thongBaoTen}
      className="bg-son-dam px-3 text-center text-[.9rem] leading-6 text-tren-nhan"
    >
      {d ? (
        <LienKet href={`/chu-de/${d.slug}`} className="inline-flex min-h-11 items-center gap-1.5 lg:min-h-10">
          {t.thongBaoDip(d.ten, ngayGon(d.hanDat!, nn))}
        </LienKet>
      ) : (
        <span className="inline-flex min-h-11 items-center lg:min-h-10">{t.thongBao}</span>
      )}
    </section>
  );
}
