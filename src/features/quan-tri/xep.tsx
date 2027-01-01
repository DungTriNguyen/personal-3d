"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { chuQT } from "@/shared/config/chu-quan-tri";

/**
 * Danh sách đổi chỗ được. Kéo tay nắm bằng chuột hoặc ngón tay, dùng phím mũi tên,
 * hoặc bấm tay nắm để hiện ba nút, cho người không kéo được.
 */
export function DsXep<T>({
  ds,
  khoa,
  ten,
  doi,
  children,
}: {
  ds: readonly T[];
  khoa: (x: T) => string;
  ten: (x: T) => string;
  doi: (tu: number, toi: number) => void;
  children: (x: T, i: number) => ReactNode;
}) {
  const ul = useRef<HTMLUListElement>(null);
  const [dangKeo, datDangKeo] = useState<string | null>(null);
  const [mo, datMo] = useState<string | null>(null);
  /** Lúc kéo, mỗi lần đổi chỗ xong thì danh sách đã khác, nên luôn gọi hàm của lần vẽ mới nhất. */
  const doiMoi = useRef(doi);
  useEffect(() => {
    doiMoi.current = doi;
  });

  const keo = (k: string, yDau: number) => {
    let daDoi = false;
    const chay = (e: PointerEvent) => {
      if (!daDoi && Math.abs(e.clientY - yDau) < 6) return;
      daDoi = true;
      datDangKeo(k);
      const hang = [...(ul.current?.children ?? [])] as HTMLElement[];
      const i = hang.findIndex((h) => h.dataset.khoa === k);
      const giua = (h: HTMLElement | undefined) => {
        const r = h?.getBoundingClientRect();
        return r && r.top + r.height / 2;
      };
      const [truoc, sau] = [giua(hang[i - 1]), giua(hang[i + 1])];
      if (truoc !== undefined && e.clientY < truoc) doiMoi.current(i, i - 1);
      else if (sau !== undefined && e.clientY > sau) doiMoi.current(i, i + 1);
    };
    const tha = () => {
      removeEventListener("pointermove", chay);
      removeEventListener("pointerup", tha);
      removeEventListener("pointercancel", tha);
      datDangKeo(null);
      if (!daDoi) datMo((m) => (m === k ? null : k));
    };
    addEventListener("pointermove", chay);
    addEventListener("pointerup", tha);
    addEventListener("pointercancel", tha);
  };

  return (
    <ul ref={ul} className="border-t border-ke">
      {ds.map((x, i) => {
        const k = khoa(x);
        const cacNut: [string, number, boolean][] = [
          [chuQT.ds.len, i - 1, i === 0],
          [chuQT.ds.xuong, i + 1, i === ds.length - 1],
          [chuQT.ds.dau, 0, i === 0],
        ];
        return (
          <li key={k} data-khoa={k} className={`border-b border-ke ${dangKeo === k ? "bg-o" : ""}`}>
            <div className="flex items-center gap-1">
              <button
                type="button"
                className="tay-nam"
                aria-label={chuQT.ds.keo(ten(x))}
                aria-expanded={mo === k}
                onPointerDown={(e) => {
                  if (e.button === 0) keo(k, e.clientY);
                }}
                // Bấm bằng phím thì không có pointerdown.
                onClick={(e) => e.detail === 0 && datMo((m) => (m === k ? null : k))}
                onKeyDown={(e) => {
                  const toi = e.key === "ArrowUp" ? i - 1 : e.key === "ArrowDown" ? i + 1 : -1;
                  if (toi < 0 || toi >= ds.length) return;
                  e.preventDefault();
                  doi(i, toi);
                }}
              />
              <div className="min-w-0 flex-1">{children(x, i)}</div>
            </div>
            {mo === k && (
              <div className="flex flex-wrap gap-x-6 pb-2 pl-12">
                {cacNut.map(([nhan, toi, khoaNut]) => (
                  <button key={nhan} type="button" className="nut-chu" disabled={khoaNut} onClick={() => doi(i, toi)}>
                    {nhan}
                  </button>
                ))}
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
