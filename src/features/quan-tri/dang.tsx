"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { khoaMon, type CoBanDich } from "@/domain/noi-dung";
import { locMonDoDang, soatTungMuc } from "@/domain/soat";
import { chuQT } from "@/shared/config/chu-quan-tri";
import { api, banDangChay, type BanDang, type GoiDung } from "./goi-api";
import { useKho } from "./kho";
import { LinkXemThu } from "./sua-chung";
import { thayDoi } from "./thay-doi";

const t = chuQT.dang;
const GIO = new Intl.DateTimeFormat("vi-VN", {
  timeZone: "Asia/Ho_Chi_Minh",
  hour: "2-digit",
  minute: "2-digit",
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});
const HOI_LAI_MS = 10_000;
const TOI_DA_MS = 10 * 60_000;

type Dung = "cho" | "xong" | "lau" | "chua-noi" | "loi";

export function ManDang({ dung, datDung }: { dung: Dung | null; datDung: (d: Dung | null) => void }) {
  const { muc, soSanh, banDang, dang } = useKho();
  const [ghiChu, datGhiChu] = useState("");
  const [dangGui, datDangGui] = useState(false);
  const [chay, datChay] = useState<number | null>(null);
  const [lan, datLan] = useState(0);

  const doi = useMemo(() => thayDoi(muc, soSanh), [muc, soSanh]);
  const { chan, doDang } = useSoat();

  useEffect(() => {
    void banDangChay().then(datChay);
  }, [dung]);

  const nhan = (goi: GoiDung) => datDung(goi === "xong" ? "cho" : goi);
  const gui = async () => {
    datDangGui(true);
    const r = await dang(ghiChu.trim());
    datDangGui(false);
    if (!r.ok) return;
    datGhiChu("");
    datLan((n) => n + 1);
    nhan(r.goi);
  };
  const khoa = dangGui || !doi.length || chan === null || chan.length > 0;

  return (
    <>
      <h1>{t.de}</h1>
      <div role="status" className="mt-4">
        {dung && (
          <div className="border-l-3 border-nhan bg-o px-4 py-3">
            <p>{{ cho: t.cho, xong: t.xong, lau: t.lau, "chua-noi": t.chuaNoi, loi: t.hookLoi }[dung]}</p>
          </div>
        )}
      </div>
      {doi.length === 0 ? (
        <p className="mt-4 text-phu">{t.khongDoi}</p>
      ) : (
        <section className="mt-6">
          <h2 className="tieu-muc">{t.thayDoi(doi.length)}</h2>
          <ul className="mt-3 border-t border-ke">
            {doi.map((d) => (
              <li key={d.khoa} className="border-b border-ke">
                <DongDoi href={d.href}>
                  <span className="min-w-0 [overflow-wrap:anywhere]">{d.ten}</span>
                  <span className="text-phu">{d.viec.map((v) => t.doi[v]).join(", ")}</span>
                </DongDoi>
              </li>
            ))}
          </ul>
        </section>
      )}
      {chan === null && <p className="mt-6 text-phu">{t.dangSoat}</p>}
      {chan && chan.length > 0 && (
        <section className="mt-8">
          <h2 className="tieu-muc text-diem">{t.chan}</h2>
          <ul className="mt-3 border-t border-ke">
            {chan.map((c) => (
              <li key={c.khoa} className="border-b border-ke">
                <DongDoi href={c.href}>
                  <span className="min-w-0">
                    <b className="font-semibold">{c.ten}</b>
                    {c.cau.map((x) => (
                      <span key={x} className="block text-[.95rem] [overflow-wrap:anywhere]">
                        {x}
                      </span>
                    ))}
                  </span>
                </DongDoi>
              </li>
            ))}
          </ul>
        </section>
      )}
      {doDang.length > 0 && <p className="mt-5 text-[.95rem] text-phu">{t.doDang(doDang.join(", "))}</p>}
      {doi.length > 0 && chan?.length === 0 && (
        <section className="mt-8 grid gap-5">
          <div>
            <h2 className="tieu-muc">{t.xemThu}</h2>
            <div className="flex flex-wrap gap-x-6">
              <LinkXemThu trang="" chu={t.trangChu} className="nut-chu inline-flex items-center" />
              <LinkXemThu trang="mon" chu={t.tatCa} className="nut-chu inline-flex items-center" />
              {doi
                .filter((d) => d.xem)
                .slice(0, 6)
                .map((d) => (
                  <LinkXemThu key={d.khoa} trang={d.xem!} chu={d.ten} className="nut-chu inline-flex items-center" />
                ))}
            </div>
          </div>
          <label className="grid gap-1.5 text-[.95rem] font-semibold">
            {t.ghiChu}
            <input
              type="text"
              maxLength={200}
              className="o-nhap"
              value={ghiChu}
              onChange={(e) => datGhiChu(e.target.value)}
            />
          </label>
          <button
            type="button"
            className="nut nut-son w-full sm:w-auto sm:justify-self-start"
            disabled={khoa}
            onClick={() => void gui()}
          >
            {dangGui ? t.dangGui : t.nut}
          </button>
        </section>
      )}
      <CacBan
        lan={lan}
        chay={chay}
        dungLai={
          banDang &&
          (async () => {
            const r = await api.dungLai();
            nhan(r.ok ? r.goi : "loi");
          })
        }
      />
    </>
  );
}

type Chan = { khoa: string; ten: string; cau: string[]; href?: string };
/** Soát cả bản nháp: từng mục trước, rồi dựng thử để bắt lỗi chéo giữa các mục. chan là null khi chưa soát xong. */
function useSoat(): { chan: Chan[] | null; doDang: string[] } {
  const { muc, nd, soSanh, congCu, anhThem } = useKho();
  const loc = useMemo(() => {
    const { noiDung, doDang } = locMonDoDang(nd);
    // Món từng đăng mà đang ẩn và viết dở thì phải sửa cho xong, bỏ ra khỏi bản đăng là địa chỉ cũ hỏng.
    const moi = doDang.filter((ma) => !(khoaMon(ma) in soSanh));
    const loi = soatTungMuc(nd, congCu.banThat);
    for (const ma of moi) delete loi[khoaMon(ma)];
    return { noiDung, moi, loi };
  }, [nd, soSanh, congCu]);
  const coLoi = Object.keys(loc.loi).length > 0;
  const [thu, datThu] = useState<{ cua: typeof loc; cau: string[] } | null>(null);
  useEffect(() => {
    if (coLoi) return;
    let bo = false;
    void congCu.dungThu(loc.noiDung, anhThem).then((cau) => !bo && datThu({ cua: loc, cau }));
    return () => {
      bo = true;
    };
  }, [coLoi, loc, congCu, anhThem]);

  const doDang = loc.moi.map((ma) => tenMuc(muc, khoaMon(ma)));
  if (!coLoi) {
    const cau = thu?.cua === loc ? thu.cau : null;
    return { doDang, chan: cau && cau.map((c) => ({ khoa: c, ten: t.chanChung, cau: [c] })) };
  }
  const chan = Object.entries(loc.loi).map(([k, l]): Chan => {
    const laShop = k.startsWith("mau/") || !k.includes("/");
    return {
      khoa: k,
      ten: tenMuc(muc, k),
      cau: [...new Set(l.map((x) => x.cau))].slice(0, 4),
      href: laShop ? "#/shop" : `#/${k}`,
    };
  });
  return { chan, doDang };
}

function tenMuc(muc: Record<string, unknown>, k: string): string {
  if (k === "cua-hang") return t.shop;
  if (k === "dieu-khoan") return t.khoan;
  if (k.startsWith("mau/")) return t.mau;
  return String((muc[k] as CoBanDich | undefined)?.goc.ten ?? k);
}

function DongDoi({ href, children }: { href?: string; children: ReactNode }) {
  const lop = "flex min-h-12 items-center justify-between gap-5 py-2.5";
  return href ? (
    <a href={href} className={lop}>
      {children}
    </a>
  ) : (
    <div className={lop}>{children}</div>
  );
}

/** Đăng xong thì hỏi web đang chạy tới khi thấy đúng bản vừa đăng. Chạy cả khi người dùng sang màn hình khác. */
export function useCanhDung(): [Dung | null, (d: Dung | null) => void] {
  const { banDang } = useKho();
  const [dung, datDung] = useState<Dung | null>(null);
  useEffect(() => {
    if (dung !== "cho" || !banDang) return;
    const dau = Date.now();
    const hen = setInterval(() => {
      void banDangChay().then((so) => {
        if (so !== null && so >= banDang.id) datDung("xong");
        else if (Date.now() - dau > TOI_DA_MS) datDung("lau");
      });
    }, HOI_LAI_MS);
    return () => clearInterval(hen);
  }, [dung, banDang]);
  return [dung, datDung];
}

function CacBan({ lan, chay, dungLai }: { lan: number; chay: number | null; dungLai: (() => Promise<void>) | null }) {
  const { layLai } = useKho();
  const [ds, datDs] = useState<BanDang[] | null>(null);
  const [hoi, datHoi] = useState<number | null>(null);
  const [loi, datLoi] = useState<string | null>(null);
  useEffect(() => {
    void api.dsBan().then((r) => (r.ok ? datDs(r.ds) : datLoi(chuQT.loi[r.loi].de)));
  }, [lan]);

  return (
    <section className="mt-12 border-t border-ke pt-6">
      <div className="flex flex-wrap items-center justify-between gap-x-6">
        <h2 className="tieu-muc">{t.cacBan}</h2>
        {dungLai && (
          <button type="button" className="nut-chu" onClick={() => void dungLai()}>
            {t.dungLai}
          </button>
        )}
      </div>
      {loi && <p className="text-diem">{loi}</p>}
      {ds?.length === 0 && <p className="text-phu">{t.chuaCo}</p>}
      <ul>
        {ds?.map((b) => (
          <li key={b.id} className="border-b border-ke py-3">
            <div className="flex items-center justify-between gap-5">
              <div className="min-w-0">
                <b className="font-semibold tabular-nums">{t.ban(b.id)}</b>
                {b.id === chay && <span className="text-diem"> {t.dangChay}</span>}
                <span className="block text-[.95rem] text-phu">{GIO.format(b.luc)}</span>
                {b.ghi_chu && <span className="block [overflow-wrap:anywhere]">{b.ghi_chu}</span>}
              </div>
              <button
                type="button"
                className="nut-chu flex-none"
                aria-label={`${t.layLai} ${t.ban(b.id).toLowerCase()}`}
                onClick={() => datHoi(hoi === b.id ? null : b.id)}
              >
                {t.layLai}
              </button>
            </div>
            {hoi === b.id && (
              <div className="mt-3 grid gap-3">
                <p>
                  <b className="font-semibold">{t.layLaiHoi(b.id)}</b> {t.layLaiTa}
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    className="nut nut-son"
                    onClick={async () => {
                      const l = await layLai(b.id);
                      datLoi(l && chuQT.loi[l].de);
                      datHoi(null);
                    }}
                  >
                    {t.layLaiNut}
                  </button>
                  <button type="button" className="nut nut-vien" onClick={() => datHoi(null)}>
                    {chuQT.huy}
                  </button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
