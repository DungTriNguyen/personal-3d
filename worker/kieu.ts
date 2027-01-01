import type { KhoNoiDung } from "./kho-noi-dung";

export interface Env {
  /** Không có ở bản dựng thử của nhánh: lúc đó trang quản trị tự đóng. */
  KHO?: DurableObjectNamespace<KhoNoiDung>;
  /** Tên nhóm Zero Trust, ví dụ ten-nhom.cloudflareaccess.com. */
  ACCESS_TEAM?: string;
  /** Application Audience (AUD) Tag của ứng dụng Access. */
  ACCESS_AUD?: string;
  /** Email được vào, nhiều email thì cách nhau bằng dấu phẩy. */
  QUAN_TRI_EMAIL?: string;
  /** Địa chỉ Deploy Hook. Ai có địa chỉ này cũng bắt web dựng lại được, nên đặt dạng bí mật. */
  DEPLOY_HOOK?: string;
  /** Chỉ có lúc chạy thử trên máy, và chỉ có tác dụng ở localhost. */
  QUAN_TRI_THU?: string;
}

export const traLoi = (noiDung: unknown, status = 200): Response =>
  Response.json(noiDung, { status, headers: { "cache-control": "no-store", "x-robots-tag": "noindex" } });
