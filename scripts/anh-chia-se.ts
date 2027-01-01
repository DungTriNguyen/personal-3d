/**
 * Ảnh chia sẻ 1200 × 630 cho từng món, từng dịp và trang chủ: public/og/<tên>.jpg.
 * JPEG vì Zalo, Facebook, Messenger đọc ổn định hơn WebP. Không vẽ chữ để không phụ thuộc phông của máy build.
 * Tự chạy trước mỗi lần build, tệp ra không đưa lên git.
 */
import { mkdir, readFile, readdir, rm } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const W = 1200;
const H = 630;
const RA = "public/og";

type Anh = { tep: string; viTri?: string; dauTrang?: boolean };
type Bang = Record<string, { ma: string; co: number[] }>;
const doc = async <T>(p: string) => JSON.parse(await readFile(p, "utf8")) as T;

async function main() {
  const [mon, dip, bai, bang, brand] = await Promise.all([
    doc<{ slug: string; anh: Anh[] }[]>("src/content/mon.json"),
    doc<{ slug: string; anhBia: Anh }[]>("src/content/chu-de.json"),
    doc<{ slug: string; anhBia: Anh }[]>("src/content/goi-y.json"),
    doc<Bang>("src/content/anh.json"),
    doc<{ colors: { hex: string }[] }>("brand/brand.json"),
  ]);
  const viec: [string, Anh][] = [
    // Cùng ảnh với đầu trang chủ: ảnh thật có ghi dauTrang, chưa có thì ảnh thẻ quà.
    ["trang-chu", mon.flatMap((m) => m.anh).find((a) => a.dauTrang) ?? { tep: "the-qua-khac-ten-1" }],
    ["cach-dat", { tep: "viec-in-lop" }],
    ["lam-rieng", { tep: "lam-rieng-tuong" }],
    ...mon.map((m): [string, Anh] => [`mon-${m.slug}`, m.anh[0]!]),
    ...dip.map((d): [string, Anh] => [`dip-${d.slug}`, d.anhBia]),
    ...bai.map((b): [string, Anh] => [`goi-y-${b.slug}`, b.anhBia]),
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
