import type { Metadata } from "next";
import type { AnhDayDu, MonDayDu } from "@/domain/mon";
import { thuongHieu } from "@/shared/config/brand";
import { lienHe } from "@/shared/config/lien-he";
import bieuTuong from "@brand/logo/bieu-tuong/icon-512.png";
import { duongDanAnh } from "@/shared/ui/anh";

/** SEO dùng chung cho mọi trang (kế hoạch mục 5.6, ADR-002). SITE_URL và DEPLOY_ENV được ghi cứng lúc build. */
const GOC = process.env.SITE_URL ?? "http://localhost:3000";

export const choLenGoogle = process.env.DEPLOY_ENV === "production";

export function diaChi(duong: string): string {
  return duong === "/" ? `${GOC}/` : `${GOC}${duong}`;
}

type TrangSeo = {
  duong: string;
  tieuDe: string;
  moTa: string;
  /** Tên tệp trong public/og, do scripts/anh-chia-se.ts tạo. */
  anhChiaSe: string;
  /** Trang này đủ điều kiện lên Google chưa. Bản preview thì luôn chặn. */
  lenGoogle: boolean;
  /** Trang chủ: tiêu đề đã có tên thương hiệu, không ghép thêm. */
  nguyenTieuDe?: boolean;
  /** Bài viết: ngày đăng và ngày sửa. */
  bai?: { dang: string; capNhat: string };
};

export function pageMetadata({ duong, tieuDe, moTa, anhChiaSe, lenGoogle, nguyenTieuDe, bai }: TrangSeo): Metadata {
  const url = diaChi(duong);
  const day = nguyenTieuDe ? tieuDe : `${tieuDe} | ${thuongHieu.ten}`;
  const anh = diaChi(`/og/${anhChiaSe}.jpg`);
  return {
    title: { absolute: day },
    description: moTa,
    alternates: { canonical: url },
    robots: choLenGoogle && lenGoogle ? { "max-image-preview": "large" } : { index: false, follow: true },
    openGraph: {
      ...(bai ? { type: "article", publishedTime: bai.dang, modifiedTime: bai.capNhat } : { type: "website" as const }),
      url,
      title: day,
      description: moTa,
      siteName: thuongHieu.ten,
      locale: "vi_VN",
      images: [{ url: anh, width: 1200, height: 630, type: "image/jpeg", alt: tieuDe }],
    },
    twitter: { card: "summary_large_image", title: day, description: moTa, images: [anh] },
  };
}

const MA_SHOP = `${GOC}/#shop`;

export function shopLd() {
  const kenh = Object.values(lienHe).flatMap((k) => (k.link ? [k.link] : []));
  return {
    "@context": "https://schema.org",
    "@type": "OnlineStore",
    "@id": MA_SHOP,
    name: thuongHieu.ten,
    description: `${thuongHieu.ten}, ${thuongHieu.nganhHang}`,
    url: diaChi("/"),
    logo: `${GOC}${bieuTuong.src}`,
    image: diaChi("/og/trang-chu.jpg"),
    areaServed: { "@type": "Country", name: "Vietnam" },
    ...(kenh.length && { sameAs: kenh }),
  };
}

export function webLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${GOC}/#web`,
    name: thuongHieu.ten,
    alternateName: `${thuongHieu.ten}, ${thuongHieu.nganhHang}`,
    url: diaChi("/"),
    inLanguage: "vi-VN",
    publisher: { "@id": MA_SHOP },
  };
}

export function duongDanLd(buoc: { ten: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: buoc.map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b.ten, item: diaChi(b.href) })),
  };
}

const anhLd = (ds: AnhDayDu[]) => ds.map((a) => diaChi(duongDanAnh(a, 1200)));

/** Giá và tình trạng phải đúng như đang hiện trên trang. Không có đánh giá thật thì không khai điểm sao. */
export function monLd(m: MonDayDu) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: m.ten,
    description: m.seo.moTa,
    sku: m.ma,
    image: anhLd(m.anh),
    brand: { "@type": "Brand", name: thuongHieu.ten },
    material: m.nhua,
    offers: {
      "@type": "Offer",
      url: diaChi(`/mon/${m.slug}`),
      price: m.gia,
      priceCurrency: "VND",
      itemCondition: "https://schema.org/NewCondition",
      availability: `https://schema.org/${m.trangThai === "nhan-dat" ? "InStock" : "OutOfStock"}`,
      seller: { "@id": MA_SHOP, "@type": "Organization", name: thuongHieu.ten },
    },
  };
}

export function baiLd(b: { slug: string; tieuDe: string; seo: { moTa: string }; dang: string; capNhat: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: b.tieuDe,
    description: b.seo.moTa,
    image: diaChi(`/og/goi-y-${b.slug}.jpg`),
    datePublished: b.dang,
    dateModified: b.capNhat,
    inLanguage: "vi-VN",
    mainEntityOfPage: diaChi(`/goi-y/${b.slug}`),
    author: { "@id": MA_SHOP, "@type": "Organization", name: thuongHieu.ten, url: diaChi("/") },
    publisher: { "@id": MA_SHOP },
  };
}

export function danhSachLd(mon: { slug: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: mon.map((m, i) => ({ "@type": "ListItem", position: i + 1, url: diaChi(`/mon/${m.slug}`) })),
  };
}
