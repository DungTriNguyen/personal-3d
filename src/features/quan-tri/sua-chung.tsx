"use client";

import { useState } from "react";
import type { Loi } from "@/domain/soat";
import { chuQT } from "@/shared/config/chu-quan-tri";
import { BieuTuong } from "@/shared/ui/bieu-tuong";
import { useKho } from "./kho";

/** Mở trang xem thử ở thẻ khác. Trang đó tự vẽ lại mỗi khi bản nháp được lưu. */
export function LinkXemThu({ trang, chu, className }: { trang: string; chu: string; className?: string }) {
  const { luuNgay } = useKho();
  return (
    <a
      href={`/quan-tri/xem-thu?trang=${encodeURIComponent(trang)}`}
      target="_blank"
      className={className}
      onClick={() => void luuNgay()}
    >
      {chu}
    </a>
  );
}

/** Đầu màn hình sửa một món hoặc một dịp. */
export function DauSua({
  ve,
  veTen,
  ten,
  phu,
  xem,
  loi,
  xemThieu,
}: {
  ve: string;
  veTen: string;
  ten: string;
  phu?: string;
  /** Trang để xem thử. Không có: còn chỗ sai nên chưa dựng được. */
  xem?: string;
  loi: Loi[];
  xemThieu: () => void;
}) {
  return (
    <div className="mb-4">
      <a href={ve} className="nut-chu inline-flex items-center gap-1.5">
        <BieuTuong ten="caret" className="size-4 rotate-90" />
        {veTen}
      </a>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <h1 className="[overflow-wrap:anywhere]">{ten}</h1>
        {xem ? (
          <LinkXemThu trang={xem} chu={chuQT.mon.xemThu} className="nut nut-vien" />
        ) : (
          <button type="button" className="nut nut-vien" onClick={xemThieu}>
            {chuQT.mon.xemThieu} ({loi.length})
          </button>
        )}
      </div>
      {phu && <p className="text-phu tabular-nums">{phu}</p>}
    </div>
  );
}

export function XoaMuc({ nut, hoi, ta, xoa }: { nut: string; hoi: string; ta: string; xoa: () => void }) {
  const [dangHoi, datDangHoi] = useState(false);
  return (
    <div className="mt-8 grid justify-items-start gap-3">
      {dangHoi ? (
        <>
          <p>
            <b className="font-semibold">{hoi}</b> {ta}
          </p>
          <div className="flex flex-wrap gap-3">
            <button type="button" className="nut nut-son" onClick={xoa}>
              {chuQT.xoa}
            </button>
            <button type="button" className="nut nut-vien" onClick={() => datDangHoi(false)}>
              {chuQT.huy}
            </button>
          </div>
        </>
      ) : (
        <button type="button" className="nut-chu" onClick={() => datDangHoi(true)}>
          {nut}
        </button>
      )}
    </div>
  );
}
