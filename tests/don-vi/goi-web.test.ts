import { existsSync, globSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, expect, it } from "vitest";

const NHAP = /(?:^|\n)\s*(?:import|export)\s+(?!type\b)(?:[^;"']*?\sfrom\s+)?["']([^"']+)["']/g;
function tim(tu: string, den: string): string | null {
  const goc = den.startsWith("@/") ? join("src", den.slice(2)) : den.startsWith(".") ? join(dirname(tu), den) : null;
  if (!goc) return null;
  const thu = [goc, `${goc}.ts`, `${goc}.tsx`, `${goc}/index.ts`];
  return thu.find((p) => existsSync(p) && statSync(p).isFile()) ?? null;
}
/** Đường đi từ một tệp chạy trên trình duyệt tới tệp cấm, rỗng là không với tới. */
function duongToi(dau: string, cam: string): string[] {
  const truoc = new Map<string, string | null>([[dau, null]]);
  for (const tep of truoc.keys()) {
    if (tep === cam) {
      const duong: string[] = [];
      for (let t: string | null = tep; t; t = truoc.get(t) ?? null) duong.unshift(t);
      return duong;
    }
    if (!/\.tsx?$/.test(tep)) continue;
    for (const [, den] of readFileSync(tep, "utf8").matchAll(NHAP)) {
      const t = tim(tep, den!);
      if (t && !truoc.has(t)) truoc.set(t, tep);
    }
  }
  return [];
}
const chayOTrinhDuyet = globSync("src/**/*.{ts,tsx}").filter((p) =>
  /^\s*["']use client["']/.test(readFileSync(p, "utf8")),
);
const laQuanTri = (p: string) => p.includes("quan-tri");

describe("phần chạy trên trình duyệt của web khách", () => {
  it.each(["src/shared/config/chu-theo.ts", "src/data/index.ts", "src/shared/config/chu-quan-tri.ts"])(
    "không kéo theo %s",
    (cam) => {
      const ds = chayOTrinhDuyet.filter((p) => !laQuanTri(p));
      expect(ds.length).toBeGreaterThan(15);
      expect(ds.map((p) => duongToi(p, cam)).filter((d) => d.length)).toEqual([]);
    },
  );
  it("phép dò có bắt được thật", () => {
    const xem = chayOTrinhDuyet.find((p) => p.endsWith("ban-nhap.tsx"))!;
    expect(duongToi(xem, "src/shared/config/chu-theo.ts").length).toBeGreaterThan(1);
  });
});
