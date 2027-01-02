import type { NgonNgu } from "@/domain/ngon-ngu";
import { chuVi, type Chu } from "./chu-giao-dien";
import { chuEn } from "./chu-giao-dien.en";
import { chuTrangVi, type ChuTrang } from "./chu-trang";
import { chuTrangEn } from "./chu-trang.en";

/**
 * Chữ theo ngôn ngữ, dùng ở phần chạy trên máy chủ. Trình duyệt dùng useChu() để không phải tải cả hai thứ tiếng.
 * Không khai "server-only" vì trang xem thử của quản trị vẽ cả trang ở trình duyệt, nên tests/don-vi/goi-web.test.ts
 * canh giúp: phần chạy trên trình duyệt của web khách mà với tới tệp này thì bài thử đỏ.
 */
export const chuTheo = (nn: NgonNgu): Chu => (nn === "en" ? chuEn : chuVi);
export const chuTrangTheo = (nn: NgonNgu): ChuTrang => (nn === "en" ? chuTrangEn : chuTrangVi);
