"use client";

import { useState } from "react";
import { GIAY_PHEP, KIEU_KHAC, type KieuKhac } from "@/domain/mon";
import { khoaDip, khoaMon, type BoMuc, type CoBanDich } from "@/domain/noi-dung";
import { chuQT } from "@/shared/config/chu-quan-tri";
import { DsAnh } from "./anh-sua";
import { bo, dat as ghi, lay } from "./duong";
import { useKho, useMon } from "./kho";
import { homNay } from "./mac-dinh";
import { BaoLoi, DsDoan, idO, KhungForm, OChonMot, OChu, ONgay, OSo, OTich, Phan, toiO, useForm } from "./o";
import { loiMon } from "./soat-nho";
import { DauSua, XoaMuc } from "./sua-chung";

const t = chuQT.mon;
const o = t.o;

/** Bỏ hoặc đổi địa chỉ món trong danh sách món đứng đầu của các dịp. */
function suaMonDau(muc: BoMuc, slug: string, moi: string | null, dip?: string): BoMuc {
  return Object.fromEntries(
    Object.entries(muc).flatMap(([k, v]) => {
      const d = v as CoBanDich;
      const dau = k.startsWith("dip/") ? ((d.goc.monDau as string[] | undefined) ?? []) : [];
      if (!dau.includes(slug) || (dip && k !== khoaDip(dip))) return [];
      const monDau = dau.flatMap((s) => (s !== slug ? [s] : moi ? [moi] : []));
      return [[k, { ...d, goc: { ...d.goc, monDau } }]];
    }),
  );
}

export function SuaMon({ ma }: { ma: string }) {
  const { muc, soSanh, nd, sua } = useKho();
  const x = useMon(ma);
  const [hienThieu, datHienThieu] = useState(false);
  if (!x) return <p className="py-10">{t.khongCo}</p>;
  const loi = loiMon(x);
  const hien = nd.moBan.includes(ma);
  const daDang = khoaMon(ma) in soSanh;
  const slug = String(x.goc.slug);

  return (
    <KhungForm
      x={x}
      loi={loi}
      hienThieu={hienThieu}
      dat={(moi) => {
        const slugMoi = String(moi.goc.slug);
        sua({
          ...(slugMoi !== slug && suaMonDau(muc, slug, slugMoi)),
          [khoaMon(ma)]: { ...moi, goc: { ...moi.goc, capNhat: homNay() } },
        });
      }}
    >
      <DauSua
        ve="#/mon"
        veTen={t.troLai}
        ten={String(x.goc.ten)}
        phu={ma}
        xem={loi.length ? undefined : `mon/${slug}`}
        loi={loi}
        xemThieu={() => {
          datHienThieu(true);
          setTimeout(() => loi[0] && toiO(loi[0]));
        }}
      />
      <OTich
        nhan={t.dangHien}
        ta={t.dangHienTa}
        bat={hien}
        khoa={hien && nd.moBan.length === 1}
        doi={(bat) => sua({ "mo-ban": bat ? [...nd.moBan, ma] : nd.moBan.filter((m) => m !== ma) })}
      />
      <div className="mt-4 border-b border-ke">
        <Phan ten={t.phan.anh} dau={["anh"]} mo>
          <DsAnh />
        </Phan>
        <Phan ten={t.phan.gia} dau={["ten", "slug", "cauTa", "gia", "soNgay", "trangThai", "dip"]}>
          <PhanGia khoaSlug={daDang} />
        </Phan>
        <Phan ten={t.phan.ta} dau={["moTa", "deLamGi", "cachLam", "luuY"]}>
          <DsDoan duong={["moTa"]} nhan={o.moTa}>
            {(d, so) => <OChu songNgu duong={d} nhan={chuQT.ds.so(o.moTa, so)} dong={4} />}
          </DsDoan>
          <OChu songNgu duong={["deLamGi"]} nhan={o.deLamGi} dong={2} />
          <OChu songNgu duong={["cachLam"]} nhan={o.cachLam} dong={2} />
          <DsDoan duong={["luuY"]} nhan={o.luuY}>
            {(d, so) => <OChu songNgu duong={d} nhan={chuQT.ds.so(o.luuY, so)} dong={2} />}
          </DsDoan>
        </Phan>
        <Phan ten={t.phan.khac} dau={["khac", "kieu"]}>
          <PhanKhac />
        </Phan>
        <Phan ten={t.phan.mau} dau={["mau", "kichThuoc", "nhua"]}>
          <PhanMau />
        </Phan>
        <Phan ten={t.phan.google} dau={["seo"]}>
          <OChu songNgu duong={["seo", "tieuDe"]} nhan={o.seoTen} toiDa={70} />
          <OChu songNgu duong={["seo", "moTa"]} nhan={o.seoTa} dong={3} toiDa={170} />
        </Phan>
        <Phan ten={t.phan.nguon} dau={["demo", "ngayInThu", "quyenThietKe", "thietKe", "coDien", "den", "hopQuy"]}>
          <PhanNguon />
        </Phan>
      </div>
      {!daDang && !hien && (
        <XoaMuc
          nut={t.xoa}
          hoi={t.xoaHoi}
          ta={t.xoaTa}
          xoa={() => {
            location.hash = "#/mon";
            sua({ ...suaMonDau(muc, slug, null), [khoaMon(ma)]: null });
          }}
        />
      )}
    </KhungForm>
  );
}

/** Danh sách ô đánh dấu ghi vào một mảng, giữ thứ tự của ds. */
function ChonNhieu({
  duong,
  nhan,
  ds,
  doi,
}: {
  duong: string;
  nhan: string;
  ds: { id: string; ten: string; mau?: string; phu?: string }[];
  doi?: (id: string, bat: boolean) => void;
}) {
  const { x, loi, dat, hienThieu } = useForm();
  const co = (x.goc[duong] as string[] | undefined) ?? [];
  const l = hienThieu ? loi.find((k) => k.nn === "vi" && k.duong.join("-") === duong) : undefined;
  return (
    <fieldset id={idO("vi", [duong])} tabIndex={-1}>
      <legend className="text-[.95rem] font-semibold">{nhan}</legend>
      <div className="grid gap-x-5 sm:grid-cols-2">
        {ds.map((m) => (
          <OTich
            key={m.id}
            bat={co.includes(m.id)}
            doi={(bat) => {
              dat({ ...x, goc: { ...x.goc, [duong]: bat ? [...co, m.id] : co.filter((c) => c !== m.id) } });
              doi?.(m.id, bat);
            }}
            nhan={
              <span className="flex items-center gap-2.5">
                {m.mau && (
                  <i aria-hidden="true" className="size-6 flex-none border border-ke" style={{ background: m.mau }} />
                )}
                <span>
                  {m.ten}
                  {m.phu && <span className="text-phu">, {m.phu}</span>}
                </span>
              </span>
            }
          />
        ))}
      </div>
      <BaoLoi id={idO("vi", [duong])} cau={l?.cau} />
    </fieldset>
  );
}

function PhanGia({ khoaSlug }: { khoaSlug: boolean }) {
  const { x, dat } = useForm();
  const { nd, muc, sua } = useKho();
  return (
    <>
      <OChu songNgu duong={["ten"]} nhan={o.ten} />
      {khoaSlug ? (
        <p className="text-[.95rem]">
          <b className="font-semibold">{o.slug}</b>{" "}
          <span className="[overflow-wrap:anywhere] text-phu">/mon/{String(x.goc.slug)}</span>
        </p>
      ) : (
        <OChu duong={["slug"]} nhan={o.slug} ta={o.slugTa} />
      )}
      <OChu songNgu duong={["cauTa"]} nhan={o.cauTa} dong={2} />
      <div className="grid gap-x-5 gap-y-3 sm:grid-cols-3">
        <OSo duong={["gia"]} nhan={o.gia} donVi={chuQT.donVi.dong} />
        <OSo duong={["soNgay", 0]} nhan={o.ngayIt} donVi={chuQT.donVi.ngay} />
        <OSo duong={["soNgay", 1]} nhan={o.ngayNhieu} donVi={chuQT.donVi.ngay} />
      </div>
      <OTich
        nhan={o.giaTu}
        bat={Boolean(x.goc.giaTu)}
        doi={(bat) => dat({ ...x, goc: ghi(x.goc, ["giaTu"], bat || undefined) })}
      />
      <OChonMot
        duong={["trangThai"]}
        nhan={o.trangThai}
        ds={[
          ["nhan-dat", o.nhanDat],
          ["sap-co", o.sapCo],
        ]}
      />
      <ChonNhieu
        duong="dip"
        nhan={o.dip}
        ds={nd.dip.map((d) => ({ id: String(d.slug), ten: String(d.ten) }))}
        doi={(dip, bat) => !bat && sua(suaMonDau(muc, String(x.goc.slug), null, dip))}
      />
    </>
  );
}

type Kieu = { id: KieuKhac; cong?: number };
function PhanKhac() {
  const { x, dat, loi, hienThieu } = useForm();
  const kieu = (x.goc.kieu as Kieu[] | undefined) ?? [];
  const phong = (lay(x.goc, ["khac", "phong"]) as string[] | undefined)?.join() ?? "";
  const l = hienThieu ? loi.find((k) => k.duong.join("-") === "kieu") : undefined;
  return (
    <>
      <OChu songNgu duong={["khac", "nhan"]} nhan={o.nhan} />
      <OChu duong={["khac", "goiY"]} nhan={o.goiY} />
      <div className="grid gap-x-5 gap-y-3 sm:grid-cols-2">
        <OSo duong={["khac", "rongMm"]} nhan={o.rongMm} donVi={chuQT.donVi.mm} le />
        <OSo duong={["khac", "caoMm"]} nhan={o.caoMm} donVi={chuQT.donVi.mm} le />
      </div>
      <label className="grid gap-1.5 text-[.95rem] font-semibold">
        {o.phong}
        <select
          className="o-nhap"
          value={phong}
          onChange={(e) => dat({ ...x, goc: ghi(x.goc, ["khac", "phong"], e.target.value.split(",")) })}
        >
          {Object.entries(chuQT.phong).map(([k, ten]) => (
            <option key={k} value={k}>
              {ten}
            </option>
          ))}
        </select>
      </label>
      <fieldset id={idO("vi", ["kieu"])} tabIndex={-1} className="grid gap-1">
        <legend className="text-[.95rem] font-semibold">{o.kieu}</legend>
        {KIEU_KHAC.map((id) => {
          const i = kieu.findIndex((k) => k.id === id);
          return (
            <div key={id} className="grid items-start gap-x-5 sm:grid-cols-2">
              <OTich
                nhan={chuQT.kieu[id]}
                bat={i >= 0}
                doi={(bat) =>
                  dat({ ...x, goc: { ...x.goc, kieu: bat ? [...kieu, { id }] : kieu.filter((k) => k.id !== id) } })
                }
              />
              {/* Giá gốc đi với kiểu đầu tiên, các kiểu sau mới có phần cộng thêm. */}
              {i > 0 && <OSo duong={["kieu", i, "cong"]} nhan={o.cong} donVi={chuQT.donVi.dong} />}
            </div>
          );
        })}
        <BaoLoi id={idO("vi", ["kieu"])} cau={l?.cau} />
      </fieldset>
    </>
  );
}

function PhanMau() {
  const { nd } = useKho();
  return (
    <>
      <ChonNhieu
        duong="mau"
        nhan={o.mau}
        ds={nd.mau.map((m) => ({
          id: String(m.id),
          ten: String(m.ten),
          mau: String(m.hex),
          phu: m.conHang === false ? o.hetNhua : undefined,
        }))}
      />
      <OChu songNgu duong={["kichThuoc"]} nhan={o.kichThuoc} />
      <OChu songNgu duong={["nhua"]} nhan={o.nhua} />
    </>
  );
}

function PhanNguon() {
  const { x, dat } = useForm();
  const g = x.goc;
  const dien = Boolean(g.coDien);
  const giayPhep = g.quyenThietKe === "giay-phep-ban";
  return (
    <>
      <OTich
        nhan={o.that}
        ta={o.thatTa}
        bat={!g.demo}
        doi={(bat) => dat({ ...x, goc: bat ? bo(g, "demo") : { ...g, demo: true } })}
      />
      <ONgay duong={["ngayInThu"]} nhan={o.ngayIn} />
      <label className="grid gap-1.5 text-[.95rem] font-semibold">
        {o.quyen}
        <select
          className="o-nhap"
          value={String(g.quyenThietKe)}
          onChange={(e) => {
            const quyenThietKe = e.target.value;
            if (quyenThietKe === "tu-ve") dat({ goc: { ...bo(g, "thietKe"), quyenThietKe }, en: bo(x.en, "thietKe") });
            else dat({ ...x, goc: { ...g, quyenThietKe, thietKe: { ten: "", tacGia: "", link: "", giayPhep: "" } } });
          }}
        >
          <option value="tu-ve">{o.tuVe}</option>
          <option value="giay-phep-ban">{o.giayPhep}</option>
        </select>
      </label>
      {giayPhep && (
        <div className="grid gap-x-5 gap-y-3 sm:grid-cols-2">
          <OChu duong={["thietKe", "ten"]} nhan={o.mauTen} />
          <OChu duong={["thietKe", "tacGia"]} nhan={o.mauTacGia} />
          <OChu duong={["thietKe", "link"]} nhan={o.mauLink} />
          <OChonMot duong={["thietKe", "giayPhep"]} nhan={o.mauGiay} ds={GIAY_PHEP.map((p) => [p, p] as const)} />
        </div>
      )}
      <OTich
        nhan={o.coDien}
        ta={o.coDienTa}
        bat={dien}
        doi={(bat) =>
          dat(
            bat
              ? { ...x, goc: { ...g, coDien: true, den: { nguon: "" } } }
              : { goc: bo(g, "coDien", "den", "hopQuy"), en: bo(x.en, "den") },
          )
        }
      />
      {dien && (
        <>
          <OChu songNgu duong={["den", "nguon"]} nhan={o.nguonDien} />
          <OSo duong={["den", "congSuatToiDaW"]} nhan={o.congSuat} donVi={chuQT.donVi.w} le />
          <div id={idO("vi", ["hopQuy"])} tabIndex={-1} className="grid gap-x-5 gap-y-3 sm:grid-cols-3">
            <OHopQuy khoa="so" nhan={o.hopQuySo} />
            <OHopQuy khoa="noiCap" nhan={o.hopQuyNoi} />
            <OHopQuy khoa="hetHan" nhan={o.hopQuyHan} />
          </div>
        </>
      )}
    </>
  );
}

/** Ba ô giấy hợp quy: xóa trống cả ba thì coi như chưa có giấy. */
function OHopQuy({ khoa, nhan }: { khoa: "so" | "noiCap" | "hetHan"; nhan: string }) {
  const { x, dat, loi } = useForm();
  const co = (x.goc.hopQuy as Record<string, string> | undefined) ?? {};
  const l = loi.find((k) => k.duong.join("-") === `hopQuy-${khoa}`);
  const id = idO("vi", ["hopQuy", khoa]);
  return (
    <label className="grid content-start gap-1.5 text-[.95rem] font-semibold">
      {nhan}
      <input
        id={id}
        type={khoa === "hetHan" ? "date" : "text"}
        className="o-nhap"
        value={co[khoa] ?? ""}
        aria-invalid={l ? true : undefined}
        aria-describedby={l ? `${id}-loi` : undefined}
        onChange={(e) => {
          const moi = { ...co, [khoa]: e.target.value };
          const goc = ghi(x.goc, ["hopQuy"], Object.values(moi).some(Boolean) ? moi : undefined);
          dat({ ...x, goc });
        }}
      />
      <BaoLoi id={id} cau={l?.cau} />
    </label>
  );
}
