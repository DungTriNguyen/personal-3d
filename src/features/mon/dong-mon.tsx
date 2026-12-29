import Link from "next/link";
import { hienGia, hienSoNgay } from "@/domain/gia";
import type { MonDayDu } from "@/domain/mon";
import { chu } from "@/shared/config/chu-giao-dien";
import { Anh } from "@/shared/ui/anh";
import { NhanAnh } from "@/shared/ui/nhan-anh";

export function AnhNho({ mon }: { mon: MonDayDu }) {
  return (
    <span className="the-anh aspect-square w-[124px]">
      <Anh anh={mon.anh[0]!} sizes="124px" trangTri className="absolute inset-0 size-full object-cover" />
      <NhanAnh loai={mon.anh[0]!.loai} />
    </span>
  );
}

/** Món nằm trong bài viết: ảnh nhỏ, tên, giá trên một dòng. */
export function DongMon({ ds }: { ds: MonDayDu[] }) {
  return (
    <ul>
      {ds.map((m) => (
        <li key={m.slug} className="border-t border-ke last:border-b">
          <Link href={`/mon/${m.slug}`} className="the-mon grid-cols-[124px_1fr] items-center gap-x-5 py-4">
            <AnhNho mon={m} />
            <span className="grid gap-1">
              <b className="font-d text-[1.4rem] leading-tight font-normal">{m.ten}</b>
              <span className="font-semibold tabular-nums">{hienGia(m)}</span>
              <span className="text-[.95rem] text-phu">{chu.chung.lamTrong(hienSoNgay(m.soNgay))}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
