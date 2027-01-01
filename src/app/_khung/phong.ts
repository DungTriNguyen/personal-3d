import localFont from "next/font/local";

const phongDe = localFont({
  src: "../../../brand/chu/web/viaodalibre-regular.woff2",
  variable: "--f-d",
  display: "swap",
  weight: "400",
  fallback: ["Georgia", "serif"],
  adjustFontFallback: "Times New Roman",
});
const phongThan = localFont({
  src: "../../../brand/chu/web/commissioner.woff2",
  variable: "--f-b",
  display: "swap",
  weight: "100 900",
  fallback: ["Segoe UI", "sans-serif"],
});

/** Lớp đặt ở thẻ html để có phông của thương hiệu. */
export const LOP_PHONG = `${phongDe.variable} ${phongThan.variable}`;
