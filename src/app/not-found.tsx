import type { Metadata } from "next";
import Link from "next/link";
import { chu } from "@/shared/config/chu-giao-dien";
import { thuongHieu } from "@/shared/config/brand";

export const metadata: Metadata = { title: `${chu.loi.khongThay} | ${thuongHieu.ten}` };

export default function KhongThay() {
  return (
    <div className="grid min-h-[60svh] content-center gap-5 bien py-20">
      <h1>{chu.loi.khongThay}</h1>
      <p className="max-w-[52ch] text-[1.1rem] text-phu">{chu.loi.khongThayTa}</p>
      <div className="flex flex-wrap gap-3">
        <Link href="/mon" className="nut nut-son">
          {chu.chung.tatCaMon}
        </Link>
        <Link href="/" className="nut nut-vien">
          {chu.chung.trangChu}
        </Link>
      </div>
    </div>
  );
}
