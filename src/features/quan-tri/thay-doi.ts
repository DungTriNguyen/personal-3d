import type { BoMuc, CoBanDich } from "@/domain/noi-dung";
import { chuQT } from "@/shared/config/chu-quan-tri";
import { giong } from "./giong";

export type Viec = "them" | "sua" | "bo" | "hien" | "an";
export type ThayDoi = { khoa: string; ten: string; viec: Viec[]; href?: string; xem?: string };

/** So bản nháp với bản đang ở trên web, kể từng chỗ sẽ đổi bằng lời của chủ shop. */
export function thayDoi(nhap: BoMuc, web: BoMuc): ThayDoi[] {
  const t = chuQT.dang;
  const [hien, cu] = [nhap["mo-ban"] as string[], web["mo-ban"] as string[]];
  const ds: ThayDoi[] = [];
  for (const k of new Set([...Object.keys(web), ...Object.keys(nhap)])) {
    const [loai, id] = k.split("/");
    if (!id) continue;
    const x = (nhap[k] ?? web[k]) as CoBanDich;
    const viec: Viec[] = [];
    if (!(k in web)) viec.push("them");
    else if (!(k in nhap)) viec.push("bo");
    else if (!giong(nhap[k], web[k])) viec.push("sua");
    if (loai === "mon") {
      const [nay, truoc] = [hien.includes(id), cu.includes(id)];
      if (nay && !truoc) viec.push("hien");
      if (!nay && truoc) viec.push("an");
    }
    if (!viec.length) continue;
    const coMon = loai === "mon" ? hien.includes(id) : false;
    ds.push({
      khoa: k,
      ten: String(x.goc.ten),
      viec,
      ...(k in nhap && { href: `#/${k}` }),
      ...(coMon && { xem: `mon/${String(x.goc.slug)}` }),
    });
  }
  const chung = (a: string[], b: string[]) => a.filter((m) => b.includes(m));
  if (!giong(chung(hien, cu), chung(cu, hien)))
    ds.push({ khoa: "mo-ban", ten: t.thuTu, viec: ["sua"], href: "#/mon", xem: "mon" });
  const rieng = { mau: t.mau, "dieu-khoan": t.khoan, "cua-hang": t.shop };
  for (const [k, ten] of Object.entries(rieng))
    if (!giong(nhap[k], web[k])) ds.push({ khoa: k, ten, viec: ["sua"], href: "#/shop" });
  return ds;
}
