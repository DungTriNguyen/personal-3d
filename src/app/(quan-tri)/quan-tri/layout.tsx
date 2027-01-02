import type { Metadata } from "next";
import type { ReactNode } from "react";
import { metadataChung, viewportChung } from "@/app/_khung/khung-web";
import { LOP_PHONG } from "@/app/_khung/phong";
import { thuongHieu } from "@/shared/config/brand";
import { chuQT } from "@/shared/config/chu-quan-tri";
import { MA_DAT_GIAO_DIEN } from "@/shared/lib/giao-dien";
import { NgonNguVi } from "@/shared/lib/ngon-ngu-vi";
import "../../globals.css";

/** Trang quản trị (ADR-005). Ai được vào do worker/ và Cloudflare Access quyết, trang này chỉ có vỏ rỗng. */
export const metadata: Metadata = {
  ...metadataChung,
  title: `${chuQT.ten} ${thuongHieu.ten}`,
  robots: { index: false, follow: false },
};
export const viewport = viewportChung;

export default function Khung({ children }: { children: ReactNode }) {
  return (
    <html lang="vi" className={LOP_PHONG} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MA_DAT_GIAO_DIEN }} />
      </head>
      <body>
        <NgonNguVi>{children}</NgonNguVi>
      </body>
    </html>
  );
}
