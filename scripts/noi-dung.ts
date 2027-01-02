/**
 * Lấy nội dung đã đăng ở trang quản trị về src/content trước khi build (ADR-005).
 *
 *   Tự chạy trước mỗi lần build. Có biến NGUON_NOI_DUNG thì lấy từ web đó, không có thì dùng nội dung trong repo.
 *   npm run noi-dung -- https://dia-chi-web      chép bản đã đăng về máy, để đưa vào repo
 *
 * Có biến mà lấy không được thì dừng: thà giữ web cũ còn hơn đưa nội dung cũ trong repo đè lên.
 */
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { z } from "zod";
import { ghiDuong } from "../src/domain/ban-dich";
import { thongSoAnhSchema, type ThongSoAnh } from "../src/domain/mon";
import { anhCanDung, ghepNoiDung, type BoMuc, type NoiDung } from "../src/domain/noi-dung";
import { locMonDoDang, soatTungMuc } from "../src/domain/soat";

const ND = "src/content";
const GOC = "assets-src";
const RA = "public/anh";
const GHI_BAN = "public/phien-ban.json";
const TEN_ANH = /^[a-z0-9]+(-[a-z0-9]+)*$/;

const daDangSchema = z.object({
  phienBan: z.number().int().nullable(),
  luc: z.number().optional(),
  muc: z.record(z.string(), z.unknown()).nullable(),
});
const banWebSchema = z.object({ anh: z.record(z.string().regex(TEN_ANH), thongSoAnhSchema) });

async function lay(link: string): Promise<Response> {
  let loi: unknown;
  for (const cho of [0, 2000, 6000]) {
    await new Promise((r) => setTimeout(r, cho));
    try {
      const r = await fetch(link, { signal: AbortSignal.timeout(30_000) });
      if (r.ok) return r;
      loi = `trả về ${r.status}`;
    } catch (e) {
      loi = e instanceof Error ? e.message : e;
    }
  }
  throw new Error(`Không lấy được ${link}: ${String(loi)}`);
}

const docJson = async <T>(p: string) => JSON.parse(await readFile(p, "utf8")) as T;
const ghi = (p: string, x: unknown) => writeFile(p, `${JSON.stringify(x, null, 2)}\n`);

const cacTep = (nd: NoiDung): [string, unknown][] => [
  [`${ND}/mon.json`, nd.mon],
  [`${ND}/en/mon.json`, nd.monEn],
  [`${ND}/mo-ban.json`, nd.moBan],
  [`${ND}/chu-de.json`, nd.dip],
  [`${ND}/en/chu-de.json`, nd.dipEn],
  [`${ND}/mau-nhua.json`, nd.mau],
  [`${ND}/en/mau-nhua.json`, nd.mauEn],
  [`${ND}/dieu-khoan.json`, nd.dieuKhoan],
  ["src/shared/config/cua-hang.json", nd.cuaHang],
];

async function taiVe(link: string, ra: string) {
  await writeFile(ra, Buffer.from(await (await lay(link)).arrayBuffer()));
}

/**
 * Ảnh đã thu nhỏ ở lần dựng trước thì chép lại từ web đang chạy, ảnh mới thì tải ảnh gốc về để thu nhỏ.
 * Trả về thông số của những ảnh không nằm trong repo.
 */
async function layAnh(nguon: string, ten: string[]): Promise<Record<string, ThongSoAnh>> {
  const bang = await docJson<Record<string, ThongSoAnh>>(`${ND}/anh.json`);
  const thieu = ten.filter((t) => !bang[t]);
  const la = thieu.filter((t) => !TEN_ANH.test(t));
  if (la.length) throw new Error(`Tên ảnh sai: ${la.join(", ")}`);
  if (!thieu.length) return {};
  await Promise.all([mkdir(GOC, { recursive: true }), mkdir(RA, { recursive: true })]);
  const cu = await fetch(`${nguon}/phien-ban.json`, { signal: AbortSignal.timeout(15_000) })
    .then((r) => r.json())
    .then((x) => banWebSchema.parse(x).anh)
    .catch((): Record<string, ThongSoAnh> => ({}));
  const moi: string[] = [];
  for (const t of thieu) {
    const a = cu[t];
    try {
      if (!a) throw new Error("ảnh mới");
      const tep = a.co.flatMap((c) => ["avif", "webp"].map((d) => `${t}.${a.ma}-${c}.${d}`));
      await Promise.all(tep.map((f) => taiVe(`${nguon}/anh/${f}`, join(RA, f))));
      bang[t] = a;
    } catch {
      await taiVe(`${nguon}/noi-dung/anh/${t}`, join(GOC, `${t}.jpg`));
      moi.push(t);
    }
  }
  await ghi(`${ND}/anh.json`, bang);
  if (moi.length) execFileSync("npx", ["tsx", "scripts/anh.ts"], { stdio: "inherit" });
  const xong = await docJson<Record<string, ThongSoAnh>>(`${ND}/anh.json`);
  return Object.fromEntries(thieu.map((t) => [t, xong[t]!]));
}

async function main() {
  if (existsSync(".env")) process.loadEnvFile(".env");
  const tay = process.argv[2];
  const nguon = (tay ?? process.env.NGUON_NOI_DUNG ?? "").trim().replace(/\/+$/, "");
  await mkdir("public", { recursive: true });
  if (!nguon) {
    await ghi(GHI_BAN, { phienBan: null, anh: {} });
    return console.log("noi-dung: dùng nội dung trong repo");
  }
  const da = daDangSchema.parse(await (await lay(`${nguon}/noi-dung/da-dang.json`)).json());
  if (da.phienBan === null || !da.muc) {
    await ghi(GHI_BAN, { phienBan: null, anh: {} });
    return console.log("noi-dung: trang quản trị chưa đăng lần nào, dùng nội dung trong repo");
  }
  const { noiDung, doDang } = locMonDoDang(ghepNoiDung(da.muc as BoMuc));
  const loi = Object.entries(soatTungMuc(noiDung, process.env.DEPLOY_ENV === "production")).flatMap(([k, ds]) =>
    ds.map((l) => `${k}${ghiDuong(l.duong)} (${l.nn}): ${l.cau}`),
  );
  if (loi.length) throw new Error(`Bản đã đăng số ${da.phienBan} còn lỗi:\n- ${loi.join("\n- ")}`);
  const anh = await layAnh(nguon, anhCanDung(noiDung));
  const tep = cacTep(noiDung);
  for (const [p, x] of tep) await ghi(p, x);
  await ghi(GHI_BAN, { phienBan: da.phienBan, luc: da.luc, anh });
  // Chép về repo thì xếp lại cho khác biệt dễ đọc, lúc build thì không cần.
  if (tay) execFileSync("npx", ["prettier", "--write", "--log-level", "warn", ...tep.map(([p]) => p)]);
  console.log(
    `noi-dung: bản đã đăng số ${da.phienBan}, ${noiDung.moBan.length} món đang hiện` +
      (doDang.length ? `, bỏ qua món ẩn chưa viết xong: ${doDang.join(", ")}` : ""),
  );
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
