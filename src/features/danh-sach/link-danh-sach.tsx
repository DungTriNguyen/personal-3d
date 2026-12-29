"use client";

import Link from "next/link";
import { chu } from "@/shared/config/chu-giao-dien";
import { useDanhSach } from "./kho";

/** Chỉ hiện khi đã lưu ít nhất một món. */
export function LinkDanhSach({ className, onClick }: { className?: string; onClick?: () => void }) {
  const so = useDanhSach()?.length ?? 0;
  if (!so) return null;
  return (
    <Link href="/danh-sach" className={className} onClick={onClick}>
      {chu.danhSach.dem(so)}
    </Link>
  );
}
