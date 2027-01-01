import { DurableObject } from "cloudflare:workers";
import { traLoi, type Env } from "./kieu";

/** Giữ chừng này bản đã đăng, bản cũ hơn tự xóa. */
const SO_BAN = 50;
/** Trình duyệt đã thu nhỏ trước khi gửi, xem features/quan-tri/thu-anh.ts. */
const ANH_TOI_DA = 1_900_000;
const MOT_NGAY = 86_400_000;
const KHOA = /^[a-z0-9-]+(\/[A-Za-z0-9-]+)?$/;
const TEN_ANH = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const KIEU_ANH = new Set(["image/jpeg", "image/webp", "image/png"]);

type DongMuc = { khoa: string; gia: string };
type DongBan = { id: number; luc: number; nguoi: string; ghi_chu: string };
type Doi = Record<string, unknown>;
const laNhanh = (x: unknown): x is Doi => typeof x === "object" && x !== null && !Array.isArray(x);

/**
 * Toàn bộ nội dung mà trang quản trị sửa: bản nháp, các bản đã đăng, ảnh gốc.
 * Chỉ cất và trả, không hiểu bên trong: luật dữ liệu soát ở trình duyệt và lúc build (ADR-005).
 */
export class KhoNoiDung extends DurableObject<Env> {
  private sql = this.ctx.storage.sql;

  constructor(ctx: DurableObjectState, env: Env) {
    super(ctx, env);
    ctx.blockConcurrencyWhile(async () => {
      this.sql.exec(`
        CREATE TABLE IF NOT EXISTS muc (khoa TEXT PRIMARY KEY, gia TEXT NOT NULL);
        CREATE TABLE IF NOT EXISTS phien_ban (
          id INTEGER PRIMARY KEY AUTOINCREMENT, luc INTEGER NOT NULL, nguoi TEXT NOT NULL,
          ghi_chu TEXT NOT NULL, noi_dung TEXT NOT NULL);
        CREATE TABLE IF NOT EXISTS anh (
          ten TEXT PRIMARY KEY, kieu TEXT NOT NULL, rong INTEGER NOT NULL, cao INTEGER NOT NULL,
          nen TEXT NOT NULL, luc INTEGER NOT NULL, du_lieu BLOB NOT NULL);
        CREATE TABLE IF NOT EXISTS dem (ten TEXT PRIMARY KEY, so INTEGER NOT NULL);
        INSERT OR IGNORE INTO dem VALUES ('ban', 0);
      `);
    });
  }

  /** duong: phần sau /quan-tri/api hoặc /noi-dung, do worker/index.ts cắt sẵn. */
  async fetch(req: Request): Promise<Response> {
    const url = new URL(req.url);
    const [, goc, id, viec] = url.pathname.split("/");
    const lenh = `${req.method} ${goc}${id ? "/:id" : ""}${viec ? `/${viec}` : ""}`;
    const nguoi = decodeURIComponent(req.headers.get("x-nguoi") ?? "");
    switch (lenh) {
      case "GET nhap":
        return this.nhap();
      case "POST khoi-tao":
        return this.khoiTao(await this.docJson(req));
      case "PUT muc":
        return this.ghi(await this.docJson(req));
      case "GET phien-ban":
        return traLoi({ ds: this.dsBan() });
      case "GET phien-ban/:id":
        return this.motBan(Number(id));
      case "POST phien-ban/:id/lay-lai":
        return this.layLai(Number(id));
      case "POST dang":
        return this.dang(await this.docJson(req), nguoi);
      case "POST dung-lai":
        return traLoi({ goi: await this.goiDung() });
      case "PUT anh/:id":
        return this.nhanAnh(id!, url.searchParams, req);
      case "GET anh/:id":
        return this.traAnh(id!);
      case "GET cong-khai":
        return this.congKhai();
      case "GET cong-khai/:id":
        return this.dangDung(id!) ? this.traAnh(id!) : traLoi({ loi: "khong-co" }, 404);
      default:
        return traLoi({ loi: "khong-co" }, 404);
    }
  }

  private async docJson(req: Request): Promise<Doi> {
    const x: unknown = await req.json().catch(() => null);
    return laNhanh(x) ? x : {};
  }

  private ban = (): number => this.sql.exec<{ so: number }>("SELECT so FROM dem WHERE ten = 'ban'").one().so;
  private banMoi(): number {
    return this.sql.exec<{ so: number }>("UPDATE dem SET so = so + 1 WHERE ten = 'ban' RETURNING so").one().so;
  }
  private docMuc(): Doi {
    const dong = this.sql.exec<DongMuc>("SELECT * FROM muc ORDER BY khoa").toArray();
    return Object.fromEntries(dong.map((d) => [d.khoa, JSON.parse(d.gia) as unknown]));
  }
  private dsBan(): DongBan[] {
    return this.sql.exec<DongBan>("SELECT id, luc, nguoi, ghi_chu FROM phien_ban ORDER BY id DESC").toArray();
  }

  private nhap(): Response {
    return traLoi({
      ban: this.ban(),
      muc: this.docMuc(),
      anh: this.sql.exec("SELECT ten, rong, cao, nen FROM anh").toArray(),
      banDang: this.dsBan()[0] ?? null,
    });
  }

  private datMuc(khoa: string, gia: unknown): void {
    this.sql.exec("INSERT OR REPLACE INTO muc VALUES (?, ?)", khoa, JSON.stringify(gia));
  }

  /** Lần đầu mở trang quản trị: chép nội dung đang có của web vào. Có rồi thì không đụng tới. */
  private khoiTao({ muc }: Doi): Response {
    if (!laNhanh(muc) || !Object.keys(muc).every((k) => KHOA.test(k))) return traLoi({ loi: "sai-du-lieu" }, 400);
    const co = this.sql.exec<{ n: number }>("SELECT count(*) AS n FROM muc").one().n;
    if (!co)
      this.ctx.storage.transactionSync(() => {
        this.banMoi();
        for (const [k, g] of Object.entries(muc)) this.datMuc(k, g);
      });
    return this.nhap();
  }

  /** ban: số bản nháp mà trình duyệt đang cầm. Máy khác đã sửa sau số đó thì báo trùng, không ghi đè. */
  private ghi({ ban, doi }: Doi): Response {
    if (!laNhanh(doi) || !Object.keys(doi).every((k) => KHOA.test(k))) return traLoi({ loi: "sai-du-lieu" }, 400);
    if (ban !== this.ban()) return traLoi({ loi: "trung" }, 409);
    const moi = this.ctx.storage.transactionSync(() => {
      for (const [k, g] of Object.entries(doi))
        if (g === null) this.sql.exec("DELETE FROM muc WHERE khoa = ?", k);
        else this.datMuc(k, g);
      return this.banMoi();
    });
    return traLoi({ ban: moi });
  }

  private motBan(id: number): Response {
    const d = this.sql.exec<{ noi_dung: string }>("SELECT noi_dung FROM phien_ban WHERE id = ?", id).toArray()[0];
    return d ? traLoi({ id, muc: JSON.parse(d.noi_dung) as unknown }) : traLoi({ loi: "khong-co" }, 404);
  }

  /** Thay cả bản nháp bằng một bản đã đăng. Web chưa đổi cho tới khi bấm Đăng. */
  private layLai(id: number): Response {
    const d = this.sql.exec<{ noi_dung: string }>("SELECT noi_dung FROM phien_ban WHERE id = ?", id).toArray()[0];
    if (!d) return traLoi({ loi: "khong-co" }, 404);
    this.ctx.storage.transactionSync(() => {
      this.banMoi();
      this.sql.exec("DELETE FROM muc");
      for (const [k, g] of Object.entries(JSON.parse(d.noi_dung) as Doi)) this.datMuc(k, g);
    });
    return this.nhap();
  }

  /** Cất bản nháp thành một bản đã đăng rồi gọi Cloudflare dựng lại web. */
  private async dang({ ban, ghiChu }: Doi, nguoi: string): Promise<Response> {
    if (ban !== this.ban()) return traLoi({ loi: "trung" }, 409);
    const banDang = this.ctx.storage.transactionSync(() => {
      this.sql.exec(
        "INSERT INTO phien_ban (luc, nguoi, ghi_chu, noi_dung) VALUES (?, ?, ?, ?)",
        Date.now(),
        nguoi,
        typeof ghiChu === "string" ? ghiChu.slice(0, 200) : "",
        JSON.stringify(this.docMuc()),
      );
      this.sql.exec(
        "DELETE FROM phien_ban WHERE id NOT IN (SELECT id FROM phien_ban ORDER BY id DESC LIMIT ?)",
        SO_BAN,
      );
      this.donAnh();
      return this.dsBan()[0]!;
    });
    return traLoi({ banDang, goi: await this.goiDung() });
  }

  /** Ảnh không còn nằm trong bản nháp hay bản đã đăng nào, và đã tải lên quá bảy ngày, thì xóa. */
  private donAnh(): void {
    this.sql.exec(
      `DELETE FROM anh WHERE luc < ?
        AND NOT EXISTS (SELECT 1 FROM muc WHERE instr(gia, '"' || anh.ten || '"'))
        AND NOT EXISTS (SELECT 1 FROM phien_ban WHERE instr(noi_dung, '"' || anh.ten || '"'))`,
      Date.now() - 7 * MOT_NGAY,
    );
  }

  private async goiDung(): Promise<"xong" | "chua-noi" | "loi"> {
    const hook = this.env.DEPLOY_HOOK?.trim();
    if (!hook) return "chua-noi";
    try {
      return (await fetch(hook, { method: "POST" })).ok ? "xong" : "loi";
    } catch {
      return "loi";
    }
  }

  private async nhanAnh(ten: string, q: URLSearchParams, req: Request): Promise<Response> {
    const kieu = req.headers.get("content-type") ?? "";
    const [rong, cao] = [Number(q.get("rong")), Number(q.get("cao"))];
    const nen = q.get("nen") ?? "";
    const dung = (n: number) => Number.isInteger(n) && n > 0 && n <= 10_000;
    if (!TEN_ANH.test(ten) || !KIEU_ANH.has(kieu) || !dung(rong) || !dung(cao) || !/^#[0-9a-f]{6}$/.test(nen))
      return traLoi({ loi: "sai-du-lieu" }, 400);
    if (Number(req.headers.get("content-length") ?? 0) > ANH_TOI_DA) return traLoi({ loi: "anh-nang" }, 413);
    const duLieu = await req.arrayBuffer();
    if (!duLieu.byteLength || duLieu.byteLength > ANH_TOI_DA) return traLoi({ loi: "anh-nang" }, 413);
    // Ảnh đã có tên thì không thay ruột: tên gắn với nội dung nên trình duyệt được giữ lâu.
    const moi = this.sql.exec(
      "INSERT OR IGNORE INTO anh VALUES (?, ?, ?, ?, ?, ?, ?)",
      ten,
      kieu,
      rong,
      cao,
      nen,
      Date.now(),
      duLieu,
    );
    return moi.rowsWritten ? traLoi({ ten, rong, cao, nen }) : traLoi({ loi: "trung" }, 409);
  }

  private traAnh(ten: string): Response {
    const a = this.sql
      .exec<{ kieu: string; du_lieu: ArrayBuffer }>("SELECT kieu, du_lieu FROM anh WHERE ten = ?", ten)
      .toArray()[0];
    if (!a) return traLoi({ loi: "khong-co" }, 404);
    return new Response(a.du_lieu, {
      headers: {
        "content-type": a.kieu,
        "cache-control": "private, max-age=31536000, immutable",
        "x-content-type-options": "nosniff",
        "x-robots-tag": "noindex",
      },
    });
  }

  /** Bản đã đăng mới nhất, cho lúc build. Không kèm email người đăng. */
  private congKhai(): Response {
    const d = this.sql
      .exec<{ id: number; luc: number; noi_dung: string }>(
        "SELECT id, luc, noi_dung FROM phien_ban ORDER BY id DESC LIMIT 1",
      )
      .toArray()[0];
    return traLoi(
      d ? { phienBan: d.id, luc: d.luc, muc: JSON.parse(d.noi_dung) as unknown } : { phienBan: null, muc: null },
    );
  }
  private dangDung(ten: string): boolean {
    return (
      TEN_ANH.test(ten) &&
      this.sql
        .exec<{ co: number }>(
          "SELECT instr(noi_dung, ?) AS co FROM phien_ban ORDER BY id DESC LIMIT 1",
          JSON.stringify(ten),
        )
        .toArray()
        .some((d) => d.co > 0)
    );
  }
}
