import type { NextConfig } from "next";
// Phải import ở đầu tệp: import() bên trong hàm chạy khi Next.js đã thôi đọc được TypeScript.
import { docBienBuild, kiemNguoiBan, TAM } from "./scripts/bien-build";
import { diaChiCu } from "./scripts/dia-chi-cu";
import { nguoiBan } from "./src/shared/config/nguoi-ban";

/**
 * SITE_URL và DEPLOY_ENV được đọc LÚC BUILD rồi ghi cứng vào trang (kế hoạch mục 5.2, ADR-001).
 * Kiểm ở đây, không kiểm trong code trang: kiểm trong code trang thì build vẫn xanh mà Worker trả lỗi 500.
 */
const env = docBienBuild(process.env.NODE_ENV === "production" ? process.env : { ...TAM, ...process.env });
kiemNguoiBan(nguoiBan, env.DEPLOY_ENV);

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
  // Trang khác mở web này trong cửa sổ con thì không với tay vào được.
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
];
const khongLenGoogle = [{ key: "X-Robots-Tag", value: "noindex" }];

const nextConfig: NextConfig = {
  env,
  poweredByHeader: false,
  reactStrictMode: true,
  // Ảnh thu nhỏ sẵn bằng scripts/anh.ts, không dùng bộ xử lý ảnh lúc chạy.
  images: { unoptimized: true },
  // Hai ngôn ngữ có hai khung <html>, nên trang 404 phải tự có khung riêng (ADR-004).
  experimental: { globalNotFound: true },
  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } } },
  async headers() {
    return [
      { source: "/:path*", headers: baoMat },
      { source: "/xem/:path*", headers: khongLenGoogle },
      { source: "/en/xem/:path*", headers: khongLenGoogle },
      { source: "/quan-tri/:path*", headers: khongLenGoogle },
      { source: "/:path*", has: [{ type: "host", value: "(?<ten>.*\\.workers\\.dev)" }], headers: khongLenGoogle },
    ];
  },
  // Địa chỉ cũ ghi ở trường slugCu trong dữ liệu, và địa chỉ của món, dịp đang ẩn.
  redirects: async () => diaChiCu(),
};

export default nextConfig;
