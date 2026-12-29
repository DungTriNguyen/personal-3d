/**
 * Đi hết các trang của web đang chạy và kiểm luật SEO ở kế hoạch mục 5.6.
 * Chạy: npm run preview, rồi ở cửa sổ khác: npm run kiem-seo -- http://localhost:8787
 */
import { existsSync } from "node:fs";
import { get } from "node:http";
import { getKho } from "@/data";
import { DS_TRANG } from "@/shared/config/trang-thong-tin";

if (existsSync(".env")) process.loadEnvFile(".env");
const GOC = (process.argv[2] ?? "http://localhost:8787").replace(/\/+$/, "");
const SITE = (process.env.SITE_URL ?? "http://localhost:3000").replace(/\/+$/, "");
const THAT = process.env.DEPLOY_ENV === "production";

const loi: string[] = [];
const bao = (duong: string, cau: string) => loi.push(`${duong}: ${cau}`);
const boMa = (s: string) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
const the = (html: string, re: RegExp) => [...html.matchAll(re)].map((m) => boMa(m[1] ?? ""));
const meta = (html: string, ten: string) =>
  the(html, new RegExp(`<meta (?:name|property)="${ten}" content="([^"]*)"`, "g"));

type Trang = { duong: string; html: string; chan: boolean };
const trang = new Map<string, Trang>();
const hang = ["/"];
const thay = new Set(hang);

while (hang.length) {
  const duong = hang.shift()!;
  const r = await fetch(GOC + duong, { redirect: "manual" });
  if (r.status !== 200) {
    bao(duong, `trả về ${r.status}, có link trong web trỏ tới`);
    continue;
  }
  const html = await r.text();
  const robots = [...meta(html, "robots"), r.headers.get("x-robots-tag") ?? ""].join(",");
  trang.set(duong, { duong, html, chan: robots.includes("noindex") });
  for (const href of the(html, /<a [^>]*href="([^"]*)"/g)) {
    if (!href.startsWith("/") || href.startsWith("//")) continue;
    const sach = href.split(/[?#]/)[0] || "/";
    if (!thay.has(sach)) {
      thay.add(sach);
      hang.push(sach);
    }
  }
}

for (const d of [
  ...(await getKho().dsMon()).map((m) => `/mon/${m.slug}`),
  ...(await getKho().dsDip()).map((x) => `/chu-de/${x.slug}`),
  ...(await getKho().dsBai()).map((x) => `/goi-y/${x.slug}`),
  ...(await getKho().dsChinhSach()).map((x) => `/chinh-sach/${x.slug}`),
  ...DS_TRANG.map((x) => `/${x}`),
])
  if (!thay.has(d)) bao(d, "không trang nào dẫn tới, khách và Google không tìm ra");

const trungLap = new Map<string, string>();
const anhChiaSe = new Set<string>();
for (const { duong, html } of trang.values()) {
  const tieuDe = the(html, /<title>([^<]*)<\/title>/g);
  const moTa = meta(html, "description");
  if (tieuDe.length !== 1) bao(duong, `cần đúng một thẻ title, đang có ${tieuDe.length}`);
  else if (tieuDe[0]!.length < 15 || tieuDe[0]!.length > 65)
    bao(duong, `title dài ${tieuDe[0]!.length} ký tự, nên 15 đến 65`);
  if (moTa.length !== 1) bao(duong, `cần đúng một mô tả, đang có ${moTa.length}`);
  else if (moTa[0]!.length < 70 || moTa[0]!.length > 160)
    bao(duong, `mô tả dài ${moTa[0]!.length} ký tự, nên 70 đến 160`);
  for (const [loai, x] of [
    ["title", tieuDe[0]],
    ["mô tả", moTa[0]],
  ] as const) {
    const khoa = `${loai} ${x}`;
    if (trungLap.has(khoa)) bao(duong, `trùng ${loai} với ${trungLap.get(khoa)}`);
    else trungLap.set(khoa, duong);
  }
  const h1 = the(html, /<h1[\s>]([\s\S]*?)<\/h1>/g).length;
  if (h1 !== 1) bao(duong, `cần đúng một h1, đang có ${h1}`);
  const chuan = the(html, /<link rel="canonical" href="([^"]*)"/g);
  const dung = SITE + (duong === "/" ? "" : duong);
  if (chuan.length !== 1 || chuan[0]!.replace(/\/$/, "") !== dung)
    bao(duong, `địa chỉ chuẩn là ${chuan.join(", ")}, phải là ${dung}`);
  if (!/<html lang="vi"/.test(html)) bao(duong, "thiếu lang=vi");
  if (!meta(html, "viewport")[0]?.includes("width=device-width")) bao(duong, "thiếu viewport cho điện thoại");
  const og = meta(html, "og:image");
  if (!og.length) bao(duong, "thiếu ảnh chia sẻ");
  og.forEach((x) => anhChiaSe.add(x));
  for (const k of the(html, /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      const d = JSON.parse(k) as { "@type"?: string };
      if (!d["@type"]) bao(duong, "dữ liệu có cấu trúc thiếu @type");
      if (/aggregateRating|"review"/.test(k))
        bao(duong, "có điểm đánh giá trong dữ liệu có cấu trúc, web chưa có đánh giá thật");
    } catch {
      bao(duong, "dữ liệu có cấu trúc sai cú pháp JSON");
    }
  }
  for (const anh of html.match(/<img [^>]*>/g) ?? []) {
    if (!/ alt="/.test(anh)) bao(duong, `ảnh thiếu alt: ${anh.slice(0, 90)}`);
    if (!/ width="/.test(anh) || !/ height="/.test(anh)) bao(duong, `ảnh thiếu kích thước: ${anh.slice(0, 90)}`);
  }
}
for (const x of anhChiaSe) {
  const r = await fetch(x.replace(SITE, GOC));
  if (!r.ok || !r.headers.get("content-type")?.startsWith("image/")) bao(x, `ảnh chia sẻ không mở được (${r.status})`);
}

const sitemap = the(await (await fetch(`${GOC}/sitemap.xml`)).text(), /<loc>([^<]*)<\/loc>/g).map(
  (u) => u.replace(SITE, "") || "/",
);
const choPhep = [...trang.values()].filter((t) => !t.chan).map((t) => t.duong);
for (const d of sitemap) if (!choPhep.includes(d)) bao(d, "có trong sitemap mà bị noindex hoặc không có link tới");
for (const d of choPhep) if (!sitemap.includes(d)) bao(d, "cho lên Google mà không có trong sitemap");
if (!THAT && choPhep.length) bao(choPhep.join(" "), "bản preview mà không chặn Google");

const robots = await (await fetch(`${GOC}/robots.txt`)).text();
if (/^Disallow: \S/m.test(robots)) bao("/robots.txt", "đang chặn trang, chặn thì Google không đọc được thẻ noindex");
if (THAT !== robots.includes("Sitemap:"))
  bao("/robots.txt", THAT ? "thiếu dòng Sitemap" : "bản preview không được ghi Sitemap");

const xem = await fetch(`${GOC}/xem/bang-ten-de-ban?ten=An`);
if (!xem.headers.get("x-robots-tag")?.includes("noindex")) bao("/xem", "thiếu X-Robots-Tag: noindex");
if (!meta(await (await fetch(`${GOC}/danh-sach`)).text(), "robots")[0]?.includes("noindex"))
  bao("/danh-sach", "danh sách riêng của từng khách mà cho lên Google");
const khongCo = await fetch(`${GOC}/trang-khong-co`);
if (khongCo.status !== 404) bao("/trang-khong-co", `trả về ${khongCo.status}, phải là 404`);

/** Địa chỉ xem thử workers.dev phải chặn Google ở cả trang lẫn ảnh, tên miền thật thì không được chặn nhầm. */
const nhanChan = (duong: string, host: string) =>
  new Promise<string>((xong, hong) => {
    get(GOC + duong, { headers: { host } }, (r) => {
      r.resume();
      xong(String(r.headers["x-robots-tag"] ?? ""));
    }).on("error", hong);
  });
const anhTrang = the(trang.get("/")?.html ?? "", /<img [^>]*src="(\/[^"]*)"/g)[0];
if (!anhTrang) bao("/", "không thấy ảnh nào để kiểm địa chỉ xem thử");
for (const d of ["/", "/mon", ...(anhTrang ? [anhTrang] : [])]) {
  if (!(await nhanChan(d, "personal-3d.vi-du.workers.dev")).includes("noindex"))
    bao(d, "mở qua workers.dev mà không chặn Google");
  if ((await nhanChan(d, "vi-du.vn")).includes("noindex")) bao(d, "mở qua tên miền thật mà bị chặn Google");
}

console.log(
  `Đã kiểm ${trang.size} trang, ${anhChiaSe.size} ảnh chia sẻ. Cho lên Google: ${choPhep.length}, sitemap: ${sitemap.length}.`,
);
if (loi.length) {
  console.error(`\n${loi.length} lỗi:\n- ${loi.join("\n- ")}`);
  process.exit(1);
}
console.log("Không có lỗi.");
