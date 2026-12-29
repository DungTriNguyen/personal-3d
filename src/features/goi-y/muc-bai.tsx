import Link from "next/link";
import type { MucDayDu } from "@/domain/bai-viet";
import { DongMon } from "@/features/mon";
import { MucDoc, YDoc } from "@/shared/ui/khung-doc";

/** Các mục của bài gợi ý và chính sách, theo đúng thứ tự: đoạn, ý, món, link. */
export function MucBai({ ds }: { ds: MucDayDu[] }) {
  return ds.map((m) => (
    <MucDoc key={m.de} de={m.de}>
      {m.doan.map((d) => (
        <p key={d}>{d}</p>
      ))}
      {m.y.length > 0 && <YDoc ds={m.y} />}
      {m.mon.length > 0 && <DongMon ds={m.mon} />}
      {m.dan && (
        <Link
          href={m.dan.duong}
          className="inline-flex min-h-11 items-center justify-self-start font-semibold underline underline-offset-4"
        >
          {m.dan.ten}
        </Link>
      )}
    </MucDoc>
  ));
}
