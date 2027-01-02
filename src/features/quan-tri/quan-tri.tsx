"use client";

import { useCallback, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { chuQT } from "@/shared/config/chu-quan-tri";
import { ManDang, useCanhDung } from "./dang";
import { ManDip, SuaDip } from "./dip";
import type { LoiApi } from "./goi-api";
import { KhoNhap, moKho, useKho, type CongCu, type MoDau } from "./kho";
import { ManMon } from "./mon-ds";
import { SuaMon } from "./mon-sua";
import { ManShop } from "./shop";
import { thayDoi } from "./thay-doi";

const NGAN = ["mon", "dip", "shop", "dang"] as const;
type Ngan = (typeof NGAN)[number];

/** Màn hình đang mở nằm sau dấu # của địa chỉ, nên nút Quay lại của điện thoại dùng được. */
const nghe = (doi: () => void) => {
  addEventListener("hashchange", doi);
  return () => removeEventListener("hashchange", doi);
};
function useManHinh(): [Ngan, string | undefined] {
  const bam = useSyncExternalStore(
    nghe,
    () => location.hash,
    () => "",
  );
  const [, ngan, id] = bam.split("/");
  return [NGAN.find((n) => n === ngan) ?? "mon", id && decodeURIComponent(id)];
}

export function QuanTri({ ten, congCu }: { ten: string; congCu: CongCu }) {
  const [dau, datDau] = useState<MoDau | LoiApi | null>(null);
  const mo = useCallback(() => void moKho(congCu.goc).then(datDau), [congCu]);
  useEffect(mo, [mo]);

  if (!dau) return <ManTrong>{chuQT.dangMo}</ManTrong>;
  if (typeof dau === "string")
    return (
      <ManTrong>
        <h1>{chuQT.loi[dau].de}</h1>
        <p className="mt-3 max-w-[56ch] text-phu">{chuQT.loi[dau].ta}</p>
        <button type="button" className="nut nut-son mt-6" onClick={() => location.reload()}>
          {chuQT.taiLai}
        </button>
      </ManTrong>
    );
  return (
    <KhoNhap dau={dau} congCu={congCu}>
      <Khung ten={ten} />
    </KhoNhap>
  );
}

const ManTrong = ({ children }: { children: ReactNode }) => (
  <main className="khung-qt grid min-h-svh content-center bien">
    <div role="status">{children}</div>
  </main>
);

function Khung({ ten }: { ten: string }) {
  const { luu, muc, soSanh, luuNgay, taiLai, nguoi } = useKho();
  const [ngan, id] = useManHinh();
  const [dung, datDung] = useCanhDung();
  const loi = luu in chuQT.loi ? (luu as LoiApi) : null;
  const coDoi = thayDoi(muc, soSanh).length;

  // Trình duyệt mới trả về một Promise từ scrollTo, nên không được để nó thành giá trị trả về của effect.
  useEffect(() => {
    void scrollTo(0, 0);
  }, [ngan, id]);

  return (
    <div className="khung-qt lg:grid lg:min-h-svh lg:grid-cols-[220px_1fr]">
      <header
        data-mau="dam"
        className="sticky top-0 z-20 bg-nen text-chu lg:flex lg:h-svh lg:flex-col lg:justify-between lg:py-6"
      >
        <div>
          <div className="flex min-h-14 items-center justify-between gap-4 px-4 lg:mb-4 lg:block lg:px-6">
            <p className="font-d text-[1.35rem] leading-tight">
              {ten}
              <span className="sr-only lg:not-sr-only lg:block lg:font-b lg:text-[.95rem] lg:text-phu">
                {" "}
                {chuQT.ten}
              </span>
            </p>
            <p role="status" className="text-[.95rem] text-phu lg:mt-3">
              {chuQT.luu[loi ? "loi" : (luu as keyof typeof chuQT.luu)]}
            </p>
          </div>
          <nav
            aria-label={chuQT.dieuHuong}
            className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-4 border-t border-ke bg-nen pb-[env(safe-area-inset-bottom)] lg:static lg:grid-cols-1 lg:border-0"
          >
            {NGAN.map((n) => (
              <a key={n} href={`#/${n}`} className="muc-qt" aria-current={n === ngan ? "page" : undefined}>
                <span>
                  {chuQT.ngan[n]}
                  {n === "dang" && coDoi > 0 && <span className="font-normal tabular-nums"> ({coDoi})</span>}
                </span>
              </a>
            ))}
          </nav>
        </div>
        <div className="hidden px-6 text-[.95rem] lg:block">
          <a href="/" target="_blank" className="nut-chu inline-flex items-center">
            {chuQT.xemWeb}
          </a>
          <p className="[overflow-wrap:anywhere] text-phu">{nguoi}</p>
        </div>
      </header>
      <main className="mx-auto w-full max-w-[920px] px-4 pt-5 pb-32 sm:px-8 lg:pt-10 lg:pb-20">
        {loi && (
          <div role="alert" className="mb-6 border-l-3 border-diem bg-o px-4 py-3">
            <b className="font-semibold">{chuQT.loi[loi].de}</b>
            <p>{chuQT.loi[loi].ta}</p>
            <button type="button" className="nut-chu" onClick={() => (loi === "trung" ? taiLai() : void luuNgay())}>
              {loi === "trung" ? chuQT.taiLai : chuQT.thuLai}
            </button>
          </div>
        )}
        {ngan === "mon" && (id ? <SuaMon key={id} ma={id} /> : <ManMon />)}
        {ngan === "dip" && (id ? <SuaDip key={id} slug={id} /> : <ManDip />)}
        {ngan === "shop" && <ManShop />}
        {ngan === "dang" && <ManDang dung={dung} datDung={datDung} />}
      </main>
    </div>
  );
}
