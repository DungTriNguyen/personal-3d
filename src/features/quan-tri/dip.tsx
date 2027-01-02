"use client";

import { useState } from "react";
import { ngayDu } from "@/domain/lich";
import { MON_TOI_THIEU, soMonCuaDip } from "@/domain/mo-ban";
import { chonBia, type AnhMon } from "@/domain/mon";
import { khoaDip, khoaMon, type CoBanDich, type Tho } from "@/domain/noi-dung";
import { chuQT } from "@/shared/config/chu-quan-tri";
import { Anh } from "@/shared/ui/anh";
import { bo, chuyen, dat as ghi, thanhSlug } from "./duong";
import { giong } from "./giong";
import { useKho } from "./kho";
import { dipMoi, homNay, slugTrong } from "./mac-dinh";
import { AnhCuaMon } from "./mon-ds";
import { BaoLoi, DsDoan, idO, KhungForm, OChu, ONgay, OTich, Phan, toiO, useForm } from "./o";
import { loiDip } from "./soat-nho";
import { DauSua, XoaMuc } from "./sua-chung";
import { TaoMoi } from "./tao-moi";
import { DsXep } from "./xep";

const t = chuQT.dip;
const o = t.o;
const thuTu = (d: Tho) => Number(d.thuTu);

/** Số món đang hiện và đang nhận đặt của một dịp, đúng cách web đếm. */
function useSoMon() {
  const { nd } = useKho();
  const hien = nd.mon.filter((m) => nd.moBan.includes(String(m.ma))) as { dip: string[]; trangThai: string }[];
  return (slug: string) => soMonCuaDip(slug, hien);
}

export function ManDip() {
  const { nd, muc, soSanh, sua } = useKho();
  const soMon = useSoMon();
  const ds = [...nd.dip].sort((a, b) => thuTu(a) - thuTu(b));
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1>{chuQT.ngan.dip}</h1>
        <TaoMoi
          them={t.them}
          nhan={t.tenMoi}
          nut={t.tao}
          tao={(ten) => {
            const slug = slugTrong(nd.dip, thanhSlug(ten) || "dip");
            sua({ [khoaDip(slug)]: dipMoi(slug, ten, Math.max(0, ...nd.dip.map(thuTu)) + 1) });
            location.hash = `#/dip/${slug}`;
          }}
        />
      </div>
      <ul className="mt-8 border-t border-ke">
        {ds.map((d) => {
          const slug = String(d.slug);
          const x = muc[khoaDip(slug)] as CoBanDich;
          const thieu = loiDip(x).length;
          const so = soMon(slug);
          const ngay =
            d.hanDat && d.ngayLe
              ? `${o.ngayLe} ${ngayDu(String(d.ngayLe), "vi")}, ${o.hanDat.toLowerCase()} ${ngayDu(String(d.hanDat), "vi")}`
              : t.quanhNam;
          const ghiChu = [
            thieu > 0 && chuQT.mon.thieu(thieu),
            so < MON_TOI_THIEU && t.an(so),
            !giong(x, soSanh[khoaDip(slug)]) && chuQT.mon.daSua,
          ].filter(Boolean);
          return (
            <li key={slug} className="border-b border-ke">
              <a href={`#/dip/${slug}`} className="grid min-h-[72px] content-center py-3">
                <b className="text-[1.1rem] font-semibold">{String(d.ten)}</b>
                <span className="text-phu">{ngay}</span>
                {ghiChu.length > 0 && (
                  <span className={`text-[.95rem] ${thieu ? "text-diem" : "text-phu"}`}>{ghiChu.join(". ")}</span>
                )}
              </a>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export function SuaDip({ slug }: { slug: string }) {
  const { muc, soSanh, nd, sua } = useKho();
  const [hienThieu, datHienThieu] = useState(false);
  const x = muc[khoaDip(slug)] as CoBanDich | undefined;
  const so = useSoMon()(slug);
  if (!x) return <p className="py-10">{t.khongCo}</p>;
  const loi = loiDip(x);
  const dat = (moi: CoBanDich) => sua({ [khoaDip(slug)]: { ...moi, goc: { ...moi.goc, capNhat: homNay() } } });
  const coNgay = ["ngayLe", "moTu", "hanDat"].some((k) => k in x.goc);

  return (
    <KhungForm x={x} loi={loi} hienThieu={hienThieu} dat={dat}>
      <DauSua
        ve="#/dip"
        veTen={t.troLai}
        ten={String(x.goc.ten)}
        phu={so < MON_TOI_THIEU ? t.an(so) : undefined}
        xem={loi.length || so < MON_TOI_THIEU ? undefined : `chu-de/${slug}`}
        loi={loi}
        xemThieu={() => {
          datHienThieu(true);
          setTimeout(() => loi[0] && toiO(loi[0]));
        }}
      />
      <div className="border-b border-ke">
        <Phan ten={t.phan.ngay} dau={["ngayLe", "moTu", "hanDat"]} mo>
          <OTich
            nhan={o.coNgay}
            bat={coNgay}
            doi={(bat) => {
              const con = bo(x.goc, "ngayLe", "moTu", "hanDat");
              dat({ ...x, goc: bat ? { ...con, ngayLe: "", moTu: "", hanDat: "" } : con });
            }}
          />
          {coNgay && (
            <div className="grid gap-x-5 gap-y-3 sm:grid-cols-3">
              <ONgay duong={["moTu"]} nhan={o.moTu} giuTrong />
              <ONgay duong={["hanDat"]} nhan={o.hanDat} giuTrong />
              <ONgay duong={["ngayLe"]} nhan={o.ngayLe} giuTrong />
            </div>
          )}
        </Phan>
        <Phan ten={t.phan.mon} dau={["monDau"]} mo>
          <MonTrongDip slug={slug} />
        </Phan>
        <Phan ten={t.phan.chu} dau={["ten", "tieuDe", "cauTa", "moDau"]}>
          <OChu songNgu duong={["ten"]} nhan={o.ten} />
          <OChu songNgu duong={["tieuDe"]} nhan={o.tieuDe} />
          <OChu songNgu duong={["cauTa"]} nhan={o.cauTa} dong={2} />
          <DsDoan duong={["moDau"]} nhan={o.moDau}>
            {(d, i) => <OChu songNgu duong={d} nhan={chuQT.ds.so(o.moDau, i)} dong={4} />}
          </DsDoan>
          <OTich
            nhan={o.tet}
            bat={x.goc.bangMau === "tet"}
            doi={(bat) => dat({ ...x, goc: ghi(x.goc, ["bangMau"], bat ? "tet" : undefined) })}
          />
        </Phan>
        <Phan ten={t.phan.goiY} dau={["goiY"]}>
          <DsDoan duong={["goiY"]} nhan={o.goiY} moi={{ de: "", ta: "" }}>
            {(d, i) => (
              <div className="grid gap-3">
                <OChu songNgu duong={[...d, "de"]} nhan={chuQT.ds.so(o.goiYDe, i)} />
                <OChu songNgu duong={[...d, "ta"]} nhan={chuQT.ds.so(o.goiYTa, i)} dong={2} />
              </div>
            )}
          </DsDoan>
        </Phan>
        <Phan ten={t.phan.anh} dau={["anhBia"]}>
          <AnhBia slug={slug} />
        </Phan>
        <Phan ten={t.phan.google} dau={["seo"]}>
          <OChu songNgu duong={["seo", "tieuDe"]} nhan={chuQT.mon.o.seoTen} toiDa={70} />
          <OChu songNgu duong={["seo", "moTa"]} nhan={chuQT.mon.o.seoTa} dong={3} toiDa={170} />
        </Phan>
      </div>
      {!(khoaDip(slug) in soSanh) && !nd.mon.some((m) => (m.dip as string[]).includes(slug)) && (
        <XoaMuc
          nut={t.xoa}
          hoi={t.xoaHoi}
          ta={t.xoaTa}
          xoa={() => {
            location.hash = "#/dip";
            sua({ [khoaDip(slug)]: null });
          }}
        />
      )}
    </KhungForm>
  );
}

/** Món của dịp theo đúng thứ tự trên web: món shop xếp trước, món còn lại theo thứ tự ở trang Món. */
function useMonDip(slug: string): Tho[] {
  const { nd, muc } = useKho();
  const dau = ((muc[khoaDip(slug)] as CoBanDich).goc.monDau as string[] | undefined) ?? [];
  const hang = (m: Tho) => {
    const [i, j] = [dau.indexOf(String(m.slug)), nd.moBan.indexOf(String(m.ma))];
    return i >= 0 ? i : j >= 0 ? 1000 + j : 9000;
  };
  return nd.mon.filter((m) => (m.dip as string[]).includes(slug)).sort((a, b) => hang(a) - hang(b));
}

function MonTrongDip({ slug }: { slug: string }) {
  const { x, dat } = useForm();
  const { nd, muc, sua } = useKho();
  const ds = useMonDip(slug);
  const ngoai = nd.mon.filter((m) => !ds.includes(m));
  const doiDip = (m: Tho, doi: (dip: string[]) => string[]) => {
    const k = khoaMon(String(m.ma));
    const cu = muc[k] as CoBanDich;
    sua({ [k]: { ...cu, goc: { ...cu.goc, dip: doi(cu.goc.dip as string[]), capNhat: homNay() } } });
  };
  const datDau = (slugs: string[]) => dat({ ...x, goc: { ...x.goc, monDau: slugs } });
  const slugs = ds.map((m) => String(m.slug));
  const hien = (m: Tho) => nd.moBan.includes(String(m.ma));
  return (
    <>
      <p className="text-[.95rem] text-phu">{t.monTa}</p>
      <DsXep
        ds={ds}
        khoa={(m) => String(m.ma)}
        ten={(m) => String(m.ten)}
        doi={(tu, toi) => datDau(chuyen(slugs, tu, toi))}
      >
        {(m) => (
          <div className="flex items-center gap-3 py-2">
            <AnhCuaMon mon={m} />
            <span className="min-w-0 flex-1 leading-snug">
              {String(m.ten)}
              {!hien(m) && <span className="block text-[.95rem] text-phu">{chuQT.mon.an}</span>}
            </span>
            <button
              type="button"
              className="nut-chu px-1"
              aria-label={`${o.boMon}: ${String(m.ten)}`}
              onClick={() => {
                doiDip(m, (d) => d.filter((s) => s !== slug));
                datDau(((x.goc.monDau as string[]) ?? []).filter((s) => s !== m.slug));
              }}
            >
              {o.boMonNgan}
            </button>
          </div>
        )}
      </DsXep>
      <label className="grid gap-1.5 text-[.95rem] font-semibold">
        {o.themMon}
        <select
          className="o-nhap"
          value=""
          onChange={(e) => {
            const m = nd.mon.find((k) => k.ma === e.target.value);
            if (m) doiDip(m, (d) => [...d, slug]);
          }}
        >
          <option value="">{o.chonMon}</option>
          {[...ngoai]
            .sort((a, b) => Number(hien(b)) - Number(hien(a)))
            .map((m) => (
              <option key={String(m.ma)} value={String(m.ma)}>
                {String(m.ten)}
                {hien(m) ? "" : ` (${chuQT.mon.an.toLowerCase()})`}
              </option>
            ))}
        </select>
      </label>
    </>
  );
}

function AnhBia({ slug }: { slug: string }) {
  const { x, dat, loi, hienThieu } = useForm();
  const { anh, muc, nd } = useKho();
  const ds = useMonDip(slug) as (Tho & { anh: AnhMon[] })[];
  const hien = nd.mon.filter((m) => nd.moBan.includes(String(m.ma))) as { anh: AnhMon[] }[];
  const bia = x.goc.anhBia as AnhMon | undefined;
  // Ảnh bìa cũ của tác giả mẫu không dùng được nữa thì web tự lấy ảnh khác, ở đây tô đúng ảnh đó.
  const dang =
    bia &&
    chonBia(
      bia,
      ds.filter((m) => hien.includes(m)),
      hien,
    ).tep;
  const l = hienThieu || bia ? loi.find((k) => k.duong[0] === "anhBia") : undefined;
  return (
    <fieldset id={idO("vi", ["anhBia"])} tabIndex={-1}>
      <legend className="mb-3 text-[.95rem] font-semibold">{o.anhBia}</legend>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
        {ds.flatMap((m) =>
          m.anh.flatMap((a, i) => {
            const so = anh(a.tep);
            if (!so) return [];
            const en = ((muc[khoaMon(String(m.ma))] as CoBanDich).en.anh as { ta?: string }[] | undefined)?.[i];
            return [
              <button
                key={a.tep}
                type="button"
                aria-pressed={dang === a.tep}
                aria-label={a.ta || String(m.ten)}
                className="relative aspect-square outline-offset-2 aria-pressed:outline-3 aria-pressed:outline-nhan"
                onClick={() =>
                  dat({
                    goc: {
                      ...x.goc,
                      anhBia: { tep: a.tep, ta: a.ta, loai: a.loai, ...(a.viTri && { viTri: a.viTri }) },
                    },
                    en: { ...x.en, anhBia: { ta: en?.ta ?? "" } },
                  })
                }
              >
                <Anh anh={{ ...a, ...so }} sizes="160px" trangTri className="absolute inset-0 size-full object-cover" />
              </button>,
            ];
          }),
        )}
      </div>
      <BaoLoi id={idO("vi", ["anhBia"])} cau={l?.cau} />
    </fieldset>
  );
}
