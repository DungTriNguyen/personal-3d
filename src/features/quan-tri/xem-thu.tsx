"use client";

import { useEffect, useState, type ReactNode } from "react";
import type { ThongSoAnh } from "@/domain/mon";
import type { NgonNgu } from "@/domain/ngon-ngu";
import { ghepNoiDung, type NoiDung } from "@/domain/noi-dung";
import { locMonDoDang, soatTungMuc } from "@/domain/soat";
import { chuQT } from "@/shared/config/chu-quan-tri";
import { api } from "./goi-api";
import { bangAnhTai, KENH_XEM_THU } from "./kho";

const t = chuQT.xemThu;
type Ve = (nd: NoiDung, anhThem: Record<string, ThongSoAnh>, trang: string, nn: NgonNgu) => Promise<ReactNode>;

/** Đọc trang muốn xem từ một link trong web: /en/mon/a thành { nn: "en", trang: "mon/a" }. */
function tachLink(duong: string): { nn: NgonNgu; trang: string } {
  const phan = duong.split("/").filter(Boolean);
  const en = phan[0] === "en";
  return { nn: en ? "en" : "vi", trang: (en ? phan.slice(1) : phan).join("/") };
}
/** Những trang đổi theo bản nháp. Trang khác thì mở bản đang chạy. */
const XEM_DUOC = /^($|mon(\/|$)|chu-de\/)/;

/**
 * Vẽ trang khách bằng bản nháp, ngay trong trình duyệt. Bấm link trong trang thì sang trang xem thử tương ứng,
 * và bản nháp vừa lưu thì vẽ lại.
 */
export function XemThu({ ve }: { ve: Ve }) {
  const [hinh, datHinh] = useState<ReactNode>(null);
  const [loi, datLoi] = useState<string[] | null>(null);

  useEffect(() => {
    let bo = false;
    const chay = async () => {
      const q = new URLSearchParams(location.search);
      const nn = q.get("nn") === "en" ? "en" : "vi";
      const r = await api.nhap();
      if (bo) return;
      if (!r.ok) return datLoi([`${chuQT.loi[r.loi].de}. ${chuQT.loi[r.loi].ta}`]);
      const nd = locMonDoDang(ghepNoiDung(r.muc)).noiDung;
      const sai = Object.values(soatTungMuc(nd)).flat();
      if (sai.length) return datLoi([...new Set(sai.map((l) => l.cau))]);
      try {
        const x = await ve(nd, bangAnhTai(r.anh), q.get("trang") ?? "", nn);
        if (bo) return;
        datHinh(x);
        datLoi(null);
      } catch (e) {
        datLoi([e instanceof Error ? e.message : String(e)]);
      }
    };
    void chay();
    const kenh = new BroadcastChannel(KENH_XEM_THU);
    kenh.onmessage = () => void chay();
    const bam = (e: MouseEvent) => {
      const a = (e.target as Element).closest("a");
      if (!a || e.ctrlKey || e.metaKey || a.origin !== location.origin || a.pathname.startsWith("/quan-tri")) return;
      if (a.pathname === location.pathname || a.getAttribute("href")?.startsWith("#")) return;
      const { nn, trang } = tachLink(a.pathname);
      e.preventDefault();
      e.stopPropagation();
      if (XEM_DUOC.test(trang)) location.search = new URLSearchParams({ trang, nn }).toString();
      else window.open(a.href, "_blank");
    };
    // Bắt trước khi bộ chuyển trang của Next.js nhận cú bấm.
    document.addEventListener("click", bam, true);
    return () => {
      bo = true;
      kenh.close();
      document.removeEventListener("click", bam, true);
    };
  }, [ve]);

  return (
    <>
      <div
        data-mau="dam"
        className="sticky top-0 z-30 flex min-h-12 items-center justify-between gap-5 bg-nen px-4 text-[.95rem] text-chu"
      >
        <span>{t.bao}</span>
        <a href="/quan-tri" className="nut-chu inline-flex items-center">
          {t.dong}
        </a>
      </div>
      {loi ? (
        <div className="bien py-16">
          <p>{t.loi}</p>
          <ul className="mt-3 list-disc pl-5">
            {loi.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      ) : (
        (hinh ?? <p className="bien py-16 text-phu">{chuQT.dangMo}</p>)
      )}
    </>
  );
}
