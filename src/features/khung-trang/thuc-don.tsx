"use client";

import Link from "next/link";
import { useRef } from "react";
import { chu } from "@/shared/config/chu-giao-dien";
import { BieuTuong } from "@/shared/ui/bieu-tuong";
import { Logo } from "@/shared/ui/logo";

export type Muc = { ten: string; href: string };

/** Thực đơn toàn màn hình trên điện thoại. Chọn xong thì tự đóng. */
export function ThucDon({ muc }: { muc: Muc[] }) {
  const hop = useRef<HTMLDialogElement>(null);
  const dong = () => hop.current?.close();
  return (
    <>
      <button
        type="button"
        className="nut-tron -mr-2.5 lg:hidden"
        aria-label={chu.chung.moMenu}
        onClick={() => hop.current?.showModal()}
      >
        <BieuTuong ten="list" className="size-7" />
      </button>
      <dialog
        ref={hop}
        aria-label={chu.chung.menu}
        className="m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto overscroll-contain bg-then text-trung"
      >
        <div className="flex h-(--cao-dau) items-center justify-between bien">
          <Logo className="h-9 w-auto" />
          <button type="button" className="nut-tron -mr-2.5" aria-label={chu.chung.dong} onClick={dong}>
            <BieuTuong ten="x" className="size-7" />
          </button>
        </div>
        <ul className="bien pb-8">
          {muc.map((m) => (
            <li key={m.href}>
              <Link
                href={m.href}
                onClick={dong}
                className="block border-b border-ke py-3 font-d text-[1.9rem] leading-tight"
              >
                {m.ten}
              </Link>
            </li>
          ))}
        </ul>
      </dialog>
    </>
  );
}
