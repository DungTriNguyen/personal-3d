"use client";

import type { ReactNode } from "react";
import { DS_KENH, linkDung, type Kenh } from "@/domain/kenh";
import { MUC_NGUOI_BAN } from "@/domain/nguoi-ban";
import type { CoBanDich, CuaHang, Tho } from "@/domain/noi-dung";
import { soatCuaHang, soatKhoan, soatMau, type Loi } from "@/domain/soat";
import { chuQT } from "@/shared/config/chu-quan-tri";
import { bo, thanhSlug } from "./duong";
import { useKho } from "./kho";
import { MAU_MOI, slugTrong } from "./mac-dinh";
import { KhungForm, OChu, OSo, OTich } from "./o";
import { TaoMoi } from "./tao-moi";

const t = chuQT.shop;
const TEN_KENH: Record<Kenh, string> = {
  zalo: "Zalo",
  messenger: "Messenger",
  instagram: "Instagram",
  telegram: "Telegram",
};

export function ManShop() {
  return (
    <>
      <h1>{chuQT.ngan.shop}</h1>
      <LienHe />
      <SoChinhSach />
      <MauNhua />
    </>
  );
}

function Muc({ de, ta, children }: { de: string; ta: string; children: ReactNode }) {
  return (
    <section className="mt-10 border-t border-ke pt-6">
      <h2 className="tieu-muc">{de}</h2>
      <p className="mb-5 text-[.95rem] text-phu">{ta}</p>
      {children}
    </section>
  );
}

/** Ô chữ của mục cửa hàng: để trống thì ghi null, không ghi chuỗi rỗng. */
function OCuaHang({
  nhan,
  gia,
  loi,
  goiY,
  kieu = "text",
  ghi,
}: {
  nhan: string;
  gia: string | null;
  loi?: Loi;
  goiY?: string;
  kieu?: "text" | "url";
  ghi: (x: string | null) => void;
}) {
  const id = `o-${loi?.duong.join("-") ?? thanhSlug(nhan)}`;
  return (
    <label className="grid content-start gap-1.5 text-[.95rem] font-semibold">
      {nhan}
      <input
        type={kieu}
        inputMode={kieu}
        className="o-nhap"
        placeholder={goiY}
        value={gia ?? ""}
        aria-invalid={loi ? true : undefined}
        aria-describedby={loi ? `${id}-loi` : undefined}
        onChange={(e) => ghi(e.target.value || null)}
        onBlur={(e) => e.target.value !== e.target.value.trim() && ghi(e.target.value.trim() || null)}
      />
      {loi && (
        <span id={`${id}-loi`} className="text-[.95rem] text-diem">
          {loi.cau}
        </span>
      )}
    </label>
  );
}

function LienHe() {
  const { nd, sua } = useKho();
  const c = nd.cuaHang;
  const loi = soatCuaHang(c);
  const loiO = (...d: string[]) => loi.find((l) => l.duong.join() === d.join());
  const ghi = (doi: Partial<CuaHang>) => sua({ "cua-hang": { ...c, ...doi } });
  return (
    <>
      <Muc de={t.lienHe} ta={t.lienHeTa}>
        <div className="grid gap-5">
          {DS_KENH.map((k) => {
            const link = c.lienHe[k];
            return (
              <div key={k} className="grid gap-x-5 gap-y-1 sm:flex sm:items-end sm:*:first:flex-1">
                <OCuaHang
                  kieu="url"
                  nhan={TEN_KENH[k]}
                  goiY={t.viDu[k]}
                  gia={link}
                  loi={loiO("lienHe", k)}
                  ghi={(x) => ghi({ lienHe: { ...c.lienHe, [k]: x } })}
                />
                {link && linkDung(k, link) && (
                  <a href={link} target="_blank" rel="noreferrer" className="nut-chu inline-flex items-center">
                    {t.moThu} {TEN_KENH[k]}
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </Muc>
      <Muc de={t.nguoiBan} ta={t.nguoiBanTa}>
        <div className="grid gap-5">
          {MUC_NGUOI_BAN.map((k) => (
            <OCuaHang
              key={k}
              nhan={t.o[k]}
              gia={c.nguoiBan[k]}
              loi={loiO("nguoiBan", k)}
              ghi={(x) => ghi({ nguoiBan: { ...c.nguoiBan, [k]: x } })}
            />
          ))}
        </div>
      </Muc>
    </>
  );
}

const DUONG_SO: Record<string, (string | number)[]> = {
  giaoIt: ["giaoHangNgay", 0],
  giaoNhieu: ["giaoHangNgay", 1],
};
function SoChinhSach() {
  const { nd, sua } = useKho();
  return (
    <Muc de={t.so} ta={t.soTa}>
      <KhungForm
        x={{ goc: nd.dieuKhoan, en: {} }}
        loi={soatKhoan(nd.dieuKhoan)}
        hienThieu
        dat={(x) => sua({ "dieu-khoan": x.goc })}
      >
        <div className="grid grid-cols-2 gap-x-5 gap-y-4 lg:grid-cols-4">
          {Object.entries(t.cacSo).map(([k, [nhan, donVi]]) => (
            <OSo key={k} duong={DUONG_SO[k] ?? [k]} nhan={nhan} donVi={donVi} />
          ))}
        </div>
      </KhungForm>
    </Muc>
  );
}

function MauNhua() {
  const { nd, sua, soSanh } = useKho();
  const daDang = new Set((soSanh.mau as { ds: Tho[] }).ds.map((m) => String(m.id)));
  const ghi = (ds: Tho[], en = nd.mauEn) => sua({ mau: { ds, en } });
  return (
    <Muc de={t.mau} ta={t.mauTa}>
      <ul className="mb-6 border-t border-ke">
        {nd.mau.map((goc, i) => {
          const id = String(goc.id);
          const dung = nd.mon.filter((m) => (m.mau as string[]).includes(id)).length;
          const x: CoBanDich = { goc, en: (nd.mauEn[id] ?? {}) as Tho };
          const dat = (moi: CoBanDich) =>
            ghi(
              nd.mau.map((m, k) => (k === i ? moi.goc : m)),
              { ...nd.mauEn, [id]: moi.en },
            );
          return (
            <li key={id} className="grid gap-4 border-b border-ke py-5">
              <KhungForm x={x} loi={soatMau(x)} hienThieu dat={dat}>
                <div className="flex flex-wrap items-end gap-x-6 gap-y-3">
                  <OMau nhan={t.mauO.hex} gia={String(goc.hex)} ghi={(hex) => dat({ ...x, goc: { ...goc, hex } })} />
                  <OMau
                    nhan={t.mauO.hexChu}
                    gia={String(goc.hexChu)}
                    ghi={(hexChu) => dat({ ...x, goc: { ...goc, hexChu } })}
                  />
                  <OTich
                    nhan={t.mauO.conHang}
                    bat={goc.conHang !== false}
                    doi={(conHang) => dat({ ...x, goc: { ...goc, conHang } })}
                  />
                  <span className="min-h-11 content-center text-[.95rem] text-phu">{t.mauDung(dung)}</span>
                </div>
                <OChu songNgu duong={["ten"]} nhan={t.mauO.ten} />
              </KhungForm>
              {!dung && !daDang.has(id) && (
                <button
                  type="button"
                  className="nut-chu justify-self-start"
                  onClick={() =>
                    ghi(
                      nd.mau.filter((m) => m !== goc),
                      bo(nd.mauEn, id),
                    )
                  }
                >
                  {t.mauO.bo}
                </button>
              )}
            </li>
          );
        })}
      </ul>
      <TaoMoi
        them={t.mauO.them}
        nhan={t.mauO.ten}
        nut={t.mauO.them}
        tao={(ten) => {
          const ds = nd.mau.map((m) => ({ slug: m.id }));
          ghi([...nd.mau, { id: slugTrong(ds, thanhSlug(ten) || "mau"), ten, ...MAU_MOI }]);
        }}
      />
    </Muc>
  );
}

function OMau({ nhan, gia, ghi }: { nhan: string; gia: string; ghi: (x: string) => void }) {
  return (
    <label className="grid gap-1.5 text-[.95rem] font-semibold">
      {nhan}
      <input type="color" className="h-11 w-20" value={gia} onChange={(e) => ghi(e.target.value)} />
    </label>
  );
}
