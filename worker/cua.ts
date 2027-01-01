import { createRemoteJWKSet, jwtVerify, type JWTVerifyGetKey } from "jose";

/** Những biến mà cửa cần đọc. */
export type BienCua = Partial<Record<"ACCESS_TEAM" | "ACCESS_AUD" | "QUAN_TRI_EMAIL" | "QUAN_TRI_THU", string>>;
export type KetQuaCua = { nguoi: string; thu?: true } | { loi: "chua-cai" | "khong-duoc-vao" };

/** Nhận cả ba cách ghi: ten, ten.cloudflareaccess.com, https://ten.cloudflareaccess.com. */
export function diaChiNhom(ghi: string): string | null {
  const ten = ghi
    .trim()
    .toLowerCase()
    .replace(/^https:\/\//, "")
    .replace(/\/+$/, "")
    .replace(/\.cloudflareaccess\.com$/, "");
  return /^[a-z0-9-]+$/.test(ten) ? `https://${ten}.cloudflareaccess.com` : null;
}

const khoaTheoNhom = new Map<string, JWTVerifyGetKey>();
function khoaCuaNhom(nhom: string): JWTVerifyGetKey {
  let k = khoaTheoNhom.get(nhom);
  if (!k) khoaTheoNhom.set(nhom, (k = createRemoteJWKSet(new URL(`${nhom}/cdn-cgi/access/certs`))));
  return k;
}

const TREN_MAY = new Set(["localhost", "127.0.0.1"]);

/**
 * Ai đang gọi. Cloudflare Access đã chặn từ ngoài, ở đây kiểm lại thẻ vào cửa,
 * để lỡ Access bị tắt hay chưa phủ hết địa chỉ thì dữ liệu vẫn không lộ.
 */
export async function vaoCua(
  req: Request,
  env: BienCua,
  layKhoa: (nhom: string) => JWTVerifyGetKey = khoaCuaNhom,
): Promise<KetQuaCua> {
  if (env.QUAN_TRI_THU === "1" && TREN_MAY.has(new URL(req.url).hostname)) return { nguoi: "chạy thử", thu: true };
  const nhom = diaChiNhom(env.ACCESS_TEAM ?? "");
  const email = (env.QUAN_TRI_EMAIL ?? "")
    .split(",")
    .map((x) => x.trim().toLowerCase())
    .filter(Boolean);
  const aud = env.ACCESS_AUD?.trim();
  if (!nhom || !aud || !email.length) return { loi: "chua-cai" };
  const the = req.headers.get("cf-access-jwt-assertion");
  if (!the) return { loi: "khong-duoc-vao" };
  try {
    const { payload } = await jwtVerify(the, layKhoa(nhom), { issuer: nhom, audience: aud, algorithms: ["RS256"] });
    const nguoi = typeof payload.email === "string" ? payload.email.toLowerCase() : "";
    return email.includes(nguoi) ? { nguoi } : { loi: "khong-duoc-vao" };
  } catch {
    return { loi: "khong-duoc-vao" };
  }
}

/** Lệnh ghi phải bấm từ chính trang quản trị, không nhận từ trang web khác. */
export const cungNguon = (req: Request): boolean => req.headers.get("origin") === new URL(req.url).origin;
