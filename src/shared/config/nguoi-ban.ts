import type { NguoiBan } from "@/domain/nguoi-ban";
import type { CuaHang } from "@/domain/noi-dung";
import cuaHang from "./cua-hang.json";

/**
 * Người bán, hiện ở chân trang và trang Liên hệ. Ghi ở cua-hang.json hoặc sửa trong trang quản trị.
 * Còn thiếu một mục thì bản thử vẫn chạy và ghi "đang cập nhật", bản thật (DEPLOY_ENV=production) không build được.
 */
export const nguoiBan: NguoiBan = (cuaHang as CuaHang).nguoiBan;
