/** Kênh nhắn tin của shop. */
export const DS_KENH = ["zalo", "messenger", "instagram", "telegram"] as const;
export type Kenh = (typeof DS_KENH)[number];

/** Tên miền chấp nhận cho từng kênh, để không dán nhầm link của kênh khác. */
const MIEN: Record<Kenh, RegExp> = {
  zalo: /^(www\.)?zalo\.me$/,
  messenger: /^(www\.)?(m\.me|messenger\.com|facebook\.com)$/,
  instagram: /^(www\.)?(ig\.me|instagram\.com)$/,
  telegram: /^(t\.me|telegram\.me)$/,
};

/** Chưa có link thì hợp lệ. Có thì phải là https và đúng trang của kênh đó. */
export function linkDung(kenh: Kenh, link: string | null): boolean {
  if (!link) return true;
  if (!URL.canParse(link)) return false;
  const u = new URL(link);
  return u.protocol === "https:" && MIEN[kenh].test(u.hostname) && u.pathname.length > 1;
}
