import type { NextConfig } from "next";
// Phải import ở đầu tệp: import() bên trong hàm chạy khi Next.js đã thôi đọc được TypeScript.
import { diaChiCu } from "./scripts/dia-chi-cu";

/**
 * SITE_URL và DEPLOY_ENV được đọc LÚC BUILD rồi ghi cứng vào trang (kế hoạch mục 5.2, ADR-001).
 * Kiểm ở đây, không kiểm trong code trang: kiểm trong code trang thì build vẫn xanh mà Worker trả lỗi 500.
 */
const SITE_URL = process.env.SITE_URL?.replace(/\/+$/, "");
const DEPLOY_ENV = process.env.DEPLOY_ENV;

if (process.env.NODE_ENV === "production") {
  if (!SITE_URL || !URL.canParse(SITE_URL)) {
    throw new Error("Thiếu SITE_URL lúc build, ví dụ https://tenmien.vn. Chép .env.example thành .env rồi sửa.");
  }
  if (DEPLOY_ENV !== "production" && DEPLOY_ENV !== "preview") {
    throw new Error('DEPLOY_ENV phải là "production" (cho lên Google) hoặc "preview" (chặn Google).');
  }
  if (DEPLOY_ENV === "production" && !SITE_URL.startsWith("https://")) {
    throw new Error("Bản production phải có SITE_URL bắt đầu bằng https://");
  }
}

const dev = process.env.NODE_ENV === "development";

/** Trang dựng sẵn không gắn nonce được, nên script-src phải cho phép mã nội tuyến của Next.js. */
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const baoMat = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
];
const khongLenGoogle = [{ key: "X-Robots-Tag", value: "noindex" }];

const nextConfig: NextConfig = {
  env: { SITE_URL: SITE_URL ?? "http://localhost:3000", DEPLOY_ENV: DEPLOY_ENV ?? "preview" },
  poweredByHeader: false,
  reactStrictMode: true,
  // Ảnh thu nhỏ sẵn bằng scripts/anh.ts, không dùng bộ xử lý ảnh lúc chạy.
  images: { unoptimized: true },
  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } } },
  async headers() {
    return [
      { source: "/:path*", headers: baoMat },
      { source: "/xem/:path*", headers: khongLenGoogle },
      { source: "/:path*", has: [{ type: "host", value: "(?<ten>.*\\.workers\\.dev)" }], headers: khongLenGoogle },
    ];
  },
  // Địa chỉ cũ của món và dịp, ghi ở trường slugCu trong dữ liệu.
  redirects: async () => diaChiCu(),
};

export default nextConfig;
