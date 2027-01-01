/**
 * Ảnh chia sẻ 1200 × 630 cho từng món, từng dịp và trang chủ: public/og/<tên>.jpg.
 * JPEG vì Zalo, Facebook, Messenger đọc ổn định hơn WebP. Không vẽ chữ để không phụ thuộc phông của máy build.
 * Tự chạy trước mỗi lần build, tệp ra không đưa lên git.
 */
import { mkdir, readFile, readdir, rm } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { chonBia } from "../src/domain/mon";
import { monDangHien } from "../src/domain/mo-ban";

const W = 1200;
const H = 630;
const RA = "public/og";

type Anh = { tep: string; loai: string; viTri?: string; dauTrang?: boolean };
type Mon = { slug: string; ma: string; dip: string[]; anh: Anh[] };
type Bai = { slug: string; anhBia: Anh; muc: { mon?: string[] }[]; khac?: { mon: string[] } };
type Bang = Record<string, { ma: string; co: number[] }>;
const doc = async <T>(p: string) => JSON.parse(await readFile(p, "utf8")) as T;

async function main() {
  const [mon, moBan, dip, bai, bang, brand] = await Promise.all([
    doc<Mon[]>("src/content/mon.json"),
    doc<string[]>("src/content/mo-ban.json"),
    doc<{ slug: string; anhBia: Anh }[]>("src/content/chu-de.json"),
    doc<Bai[]>("src/content/goi-y.json"),
    doc<Bang>("src/content/anh.json"),
    doc<{ colors: { hex: string }[] }>("brand/brand.json"),
  ]);
  const hien = monDangHien(mon, moBan);
  const anhHien = hien.flatMap((m) => m.anh);
  const nhac = (b: Bai) => {
    const slug = [...(b.khac?.mon ?? []), ...b.muc.flatMap((m) => m.mon ?? [])];
    return slug.flatMap((s) => hien.filter((m) => m.slug === s));
  };
  const viec: [string, Anh][] = [
    // Cùng ảnh với đầu trang chủ (chonAnhDauTrang): ảnh thật có ghi dauTrang, chưa có thì ảnh thẻ quà, rồi món đầu tiên.
    [
      "trang-chu",
      anhHien.find((a) => a.dauTrang) ?? hien.find((m) => m.slug === "the-qua-khac-ten")?.anh[0] ?? anhHien[0]!,
    ],
    ["cach-dat", { tep: "viec-in-lop", loai: "tam" }],
    ["lam-rieng", { tep: "lam-rieng-tuong", loai: "tam" }],
    ...mon.map((m): [string, Anh] => [`mon-${m.slug}`, m.anh[0]!]),
    ...dip.map((d): [string, Anh] => [
      `dip-${d.slug}`,
      chonBia(
        d.anhBia,
        hien.filter((m) => m.dip.includes(d.slug)),
        hien,
      ),
    ]),
    ...bai.map((b): [string, Anh] => [`goi-y-${b.slug}`, chonBia(b.anhBia, nhac(b), hien)]),
  ];
  await mkdir(RA, { recursive: true });
  const nen = brand.colors[0]!.hex;
  const logo = await sharp("brand/logo/svg/logo-khac-nen-toi.svg", { density: 200 })
    .resize({ width: 250 })
    .png()
    .toBuffer();
  const logoCao = (await sharp(logo).metadata()).height ?? 0;
  const dai = 330;

  await Promise.all(
    viec.map(async ([ten, a]) => {
      const t = bang[a.tep];
      if (!t) throw new Error(`Ảnh ${a.tep} chưa có trong src/content/anh.json, chạy npm run anh`);
      const co = t.co.find((c) => c >= W - dai) ?? t.co.at(-1)!;
      const anh = await sharp(join("public/anh", `${a.tep}.${t.ma}-${co}.webp`))
        .resize({
          width: W - dai,
          height: H,
          fit: "cover",
          position: "centre",
        })
        .toBuffer();
      await sharp({ create: { width: W, height: H, channels: 3, background: nen } })
        .composite([
          { input: anh, left: dai, top: 0 },
          { input: logo, left: 40, top: Math.round((H - logoCao) / 2) },
        ])
        .jpeg({ quality: 84, mozjpeg: true })
        .toFile(join(RA, `${ten}.jpg`));
    }),
  );
  const giu = new Set(viec.map(([t]) => `${t}.jpg`));
  for (const f of await readdir(RA)) if (!giu.has(f)) await rm(join(RA, f));
  console.log(`og: ${giu.size} ảnh trong ${RA}/`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
