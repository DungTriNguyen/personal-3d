"use client";

import { useEffect, useSyncExternalStore } from "react";
import { mauTrinhDuyet } from "@/shared/config/brand";
import { chu } from "@/shared/config/chu-giao-dien";
import { datGiaoDien, docGiaoDien, theoDoiGiaoDien } from "@/shared/lib/giao-dien";
import { BieuTuong } from "@/shared/ui/bieu-tuong";

/** Nút đổi sáng tối. Hình mặt trời, mặt trăng do CSS chọn nên đúng ngay từ lúc trang vừa hiện. */
export function NutGiaoDien({ className }: { className?: string }) {
  const gd = useSyncExternalStore(theoDoiGiaoDien, docGiaoDien, () => "toi" as const);
  const sangKia = gd === "sang" ? "toi" : "sang";
  const ten = chu.chung.doiGiaoDien[sangKia];

  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", mauTrinhDuyet[gd]);
  }, [gd]);

  return (
    <button type="button" className={className} aria-label={ten} title={ten} onClick={() => datGiaoDien(sangKia)}>
      <BieuTuong ten="sun" className="size-6 sang:hidden" />
      <BieuTuong ten="moon" className="hidden size-6 sang:block" />
    </button>
  );
}
