// @ts-ignore tệp này do opennextjs-cloudflare tạo lúc build, lúc kiểm kiểu có thể chưa có
import web from "../.open-next/worker.js";
import { cungNguon, vaoCua } from "./cua";
import { traLoi, type Env } from "./kieu";

export { KhoNoiDung } from "./kho-noi-dung";

const API = "/quan-tri/api/";
const CONG_KHAI = "/noi-dung/";

/** Chuyển yêu cầu vào kho. Cả web chỉ có một kho. */
function vaoKho(req: Request, env: Env, duong: string, nguoi = "", ten = "chinh"): Promise<Response> {
  if (!env.KHO) return Promise.resolve(traLoi({ loi: "chua-cai" }, 503));
  const url = new URL(req.url);
  const moi = new Request(new URL(duong + url.search, "http://kho"), req);
  moi.headers.set("x-nguoi", encodeURIComponent(nguoi));
  return env.KHO.getByName(ten, { locationHint: "apac" }).fetch(moi);
}

async function quanTri(req: Request, env: Env, duong: string): Promise<Response> {
  const cua = await vaoCua(req, env);
  if ("loi" in cua) return traLoi({ loi: cua.loi }, cua.loi === "chua-cai" ? 503 : 401);
  if (req.method !== "GET" && !cungNguon(req)) return traLoi({ loi: "khac-nguon" }, 403);
  if (duong === "/toi") return traLoi({ nguoi: cua.nguoi, noiHook: Boolean(env.DEPLOY_HOOK) });
  if (duong.startsWith("/cong-khai")) return traLoi({ loi: "khong-co" }, 404);
  // Bài thử tự động dùng kho riêng cho từng bài, chỉ nhận ở localhost.
  const ten = cua.thu ? (req.headers.get("x-kho") ?? undefined) : undefined;
  return vaoKho(req, env, duong, cua.nguoi, ten);
}

/** Trang khách đi thẳng vào Next.js. Chỉ hai nhóm địa chỉ dưới đây do phần này trả lời (ADR-005). */
const worker: ExportedHandler<Env> = {
  async fetch(req, env, ctx) {
    const { pathname } = new URL(req.url);
    if (pathname.startsWith(API)) return quanTri(req, env, pathname.slice(API.length - 1));
    if (pathname.startsWith(CONG_KHAI) && req.method === "GET") {
      const con = pathname.slice(CONG_KHAI.length);
      if (con === "da-dang.json") return vaoKho(req, env, "/cong-khai");
      if (con.startsWith("anh/")) return vaoKho(req, env, `/cong-khai/${con.slice(4)}`);
    }
    return (web as Required<Pick<ExportedHandler<Env>, "fetch">>).fetch(req, env, ctx);
  },
};
export default worker;
