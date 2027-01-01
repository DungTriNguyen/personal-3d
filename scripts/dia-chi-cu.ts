import { readFileSync } from "node:fs";
import { MON_TOI_THIEU, monDangHien, soMonCuaDip } from "../src/domain/mo-ban";
import { duongTheo, NGON_NGU } from "../src/domain/ngon-ngu";

type CoSlug = { slug: string; slugCu?: string[] };
type Mon = CoSlug & { ma: string; dip: string[]; trangThai: string };
type Chuyen = { source: string; destination: string; permanent: boolean };

/**
 * Chuyển hướng ở cả hai ngôn ngữ.
 * Địa chỉ cũ ghi ở slugCu: vĩnh viễn, sang địa chỉ mới.
 * Món và dịp đang ẩn: tạm thời, về trang tất cả món. Tạm thời vì mở lại thì địa chỉ đó phải chạy như cũ.
 */
export function diaChiCu(goc = "src/content"): Chuyen[] {
  const docTep = (tep: string): unknown => JSON.parse(readFileSync(`${goc}/${tep}`, "utf8"));
  const doc = (tep: string) => docTep(tep) as CoSlug[];
  const cua = (ds: CoSlug[], duong: string) =>
    ds.flatMap((x) =>
      (x.slugCu ?? []).map((cu) => ({
        source: `${duong}/${cu}`,
        destination: `${duong}/${x.slug}`,
        permanent: true,
      })),
    );
  const mon = docTep("mon.json") as Mon[];
  const hien = monDangHien(mon, docTep("mo-ban.json") as string[]);
  const an = [
    ...mon.filter((m) => !hien.includes(m)).flatMap((m) => [`/mon/${m.slug}`, `/xem/${m.slug}`]),
    ...doc("chu-de.json")
      .filter((d) => soMonCuaDip(d.slug, hien) < MON_TOI_THIEU)
      .map((d) => `/chu-de/${d.slug}`),
  ];
  return [
    ...an.map((source): Chuyen => ({ source, destination: "/mon", permanent: false })),
    ...cua(mon, "/mon"),
    ...cua(doc("chu-de.json"), "/chu-de"),
    ...cua(doc("goi-y.json"), "/goi-y"),
    ...cua(doc("chinh-sach.json"), "/chinh-sach"),
  ].flatMap((x) =>
    NGON_NGU.map((nn) => ({
      ...x,
      source: duongTheo(nn, x.source),
      destination: duongTheo(nn, x.destination),
    })),
  );
}
