import { readFileSync } from "node:fs";

/** Địa chỉ cũ ghi ở slugCu trong dữ liệu, chuyển hướng vĩnh viễn sang địa chỉ mới. */
type CoSlug = { slug: string; slugCu?: string[] };

export function diaChiCu(goc = "src/content"): { source: string; destination: string; permanent: true }[] {
  const doc = (tep: string) => JSON.parse(readFileSync(`${goc}/${tep}`, "utf8")) as CoSlug[];
  const cua = (ds: CoSlug[], duong: string) =>
    ds.flatMap((x) =>
      (x.slugCu ?? []).map((cu) => ({
        source: `${duong}/${cu}`,
        destination: `${duong}/${x.slug}`,
        permanent: true as const,
      })),
    );
  return [
    ...cua(doc("mon.json"), "/mon"),
    ...cua(doc("chu-de.json"), "/chu-de"),
    ...cua(doc("goi-y.json"), "/goi-y"),
    ...cua(doc("chinh-sach.json"), "/chinh-sach"),
  ];
}
