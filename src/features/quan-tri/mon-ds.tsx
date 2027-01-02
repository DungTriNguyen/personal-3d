"use client";

import { useState } from "react";
import { dinhDangTien } from "@/domain/gia";
import { khoaMon, type CoBanDich, type Tho } from "@/domain/noi-dung";
import { chuQT } from "@/shared/config/chu-quan-tri";
import { Anh } from "@/shared/ui/anh";
import type { AnhMon } from "@/domain/mon";
import { chuyen, thanhSlug } from "./duong";
import { giong } from "./giong";
import { useKho } from "./kho";
import { maMoi, monMoi, slugTrong } from "./mac-dinh";
import { loiMon } from "./soat-nho";
import { TaoMoi } from "./tao-moi";
import { DsXep } from "./xep";

const t = chuQT.mon;

export function AnhCuaMon({ mon, className = "" }: { mon: Tho; className?: string }) {
  const { anh } = useKho();
  const a = (mon.anh as AnhMon[] | undefined)?.[0];
  const so = a && anh(a.tep);
  return (
    <span className={`relative block size-14 flex-none overflow-hidden bg-o ${className}`}>
      {so && <Anh anh={{ ...a, ...so }} sizes="56px" trangTri className="absolute inset-0 size-full object-cover" />}
    </span>
  );
}

function DongMon({ ma }: { ma: string }) {
  const { muc, soSanh, nd, sua } = useKho();
  const x = muc[khoaMon(ma)] as CoBanDich;
  const hien = nd.moBan.includes(ma);
  const thieu = loiMon(x).length;
  const ten = String(x.goc.ten);
  const ghi = [
    thieu > 0 && t.thieu(thieu),
    !giong(x, soSanh[khoaMon(ma)]) && t.daSua,
    Boolean(x.goc.demo) && t.mau,
  ].filter(Boolean);
  return (
    <div className="flex items-center gap-3">
      <a href={`#/mon/${ma}`} className="flex min-h-[76px] min-w-0 flex-1 items-center gap-3 py-2">
        <AnhCuaMon mon={x.goc} />
        <span className="grid min-w-0 leading-snug">
          <b className="font-semibold [overflow-wrap:anywhere]">{ten}</b>
          <span className="text-[.95rem] text-phu tabular-nums">
            {ma}
            {typeof x.goc.gia === "number" && `, ${dinhDangTien(x.goc.gia, "vi")}`}
          </span>
          {ghi.length > 0 && (
            <span className={`text-[.95rem] ${thieu && hien ? "text-diem" : "text-phu"}`}>{ghi.join(", ")}</span>
          )}
        </span>
      </a>
      <button
        type="button"
        className="nut-chu min-w-12 px-1"
        aria-label={`${hien ? t.nutAn : t.nutHien} ${ten}`}
        disabled={hien && nd.moBan.length === 1}
        onClick={() => sua({ "mo-ban": hien ? nd.moBan.filter((m) => m !== ma) : [...nd.moBan, ma] })}
      >
        {hien ? t.nutAn : t.nutHien}
      </button>
    </div>
  );
}

export function ManMon() {
  const { muc, nd, sua } = useKho();
  const [tim, datTim] = useState("");
  const an = nd.mon.filter((m) => !nd.moBan.includes(String(m.ma)));
  const khop = an.filter((m) => `${thanhSlug(String(m.ten))} ${m.ma}`.toLowerCase().includes(thanhSlug(tim)));
  const tenCua = (ma: string) => String((muc[khoaMon(ma)] as CoBanDich).goc.ten);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1>{chuQT.ngan.mon}</h1>
        <TaoMoi
          them={t.them}
          nhan={t.tenMoi}
          nut={t.tao}
          tao={(ten) => {
            const ma = maMoi(nd);
            const mau = nd.mau.find((m) => m.conHang !== false)?.id as string | undefined;
            sua({ [khoaMon(ma)]: monMoi(ma, slugTrong(nd.mon, thanhSlug(ten) || "mon"), ten, mau) });
            location.hash = `#/mon/${ma}`;
          }}
        />
      </div>
      <h2 className="tieu-muc mt-8">
        {t.hien} <span className="text-phu tabular-nums">{nd.moBan.length}</span>
      </h2>
      <DsXep
        ds={nd.moBan}
        khoa={(ma) => ma}
        ten={tenCua}
        doi={(tu, toi) => sua({ "mo-ban": chuyen(nd.moBan, tu, toi) })}
      >
        {(ma) => <DongMon ma={ma} />}
      </DsXep>
      {an.length > 0 && (
        <section className="mt-12">
          <div className="mb-3 grid gap-3 sm:grid-cols-[1fr_minmax(0,20rem)] sm:items-end">
            <h2 className="tieu-muc mb-0">
              {t.an} <span className="text-phu tabular-nums">{an.length}</span>
            </h2>
            <label className="grid gap-1.5 text-[.95rem]">
              {t.tim}
              <input type="search" className="o-nhap" value={tim} onChange={(e) => datTim(e.target.value)} />
            </label>
          </div>
          <ul className="border-t border-ke">
            {khop.map((m) => (
              <li key={String(m.ma)} className="border-b border-ke">
                <DongMon ma={String(m.ma)} />
              </li>
            ))}
          </ul>
          {!khop.length && <p className="py-5 text-phu">{t.khongThay}</p>}
        </section>
      )}
    </>
  );
}
