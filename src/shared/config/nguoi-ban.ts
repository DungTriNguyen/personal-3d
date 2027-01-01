import type { NguoiBan } from "@/domain/nguoi-ban";

/**
 * Người bán, hiện ở chân trang và trang Liên hệ. Chủ shop tự điền, chưa có thì để null.
 * Còn thiếu một mục thì bản thử vẫn chạy và ghi "đang cập nhật", bản thật (DEPLOY_ENV=production) không build được.
 */
export const nguoiBan: NguoiBan = {
  ten: null,
  diaChi: null,
  maSoThue: null,
};
