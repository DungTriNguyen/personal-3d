"use client";

import { useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import type { AnhDayDu, AnhMon, ChoTen, PhongKhac } from "@/domain/mon";
import { khoaMon, type CoBanDich } from "@/domain/noi-dung";
import { TenTrenAnh, useVuaMon } from "@/features/thu-chu";
import { chuQT } from "@/shared/config/chu-quan-tri";
import { Anh } from "@/shared/ui/anh";
import { BieuTuong } from "@/shared/ui/bieu-tuong";
import { chuyen, dat as ghiVao, suaDs } from "./duong";
import { api } from "./goi-api";
import { useKho } from "./kho";
import { CHO_TEN } from "./mac-dinh";
import { BaoLoi, OChonMot, OChu, OTich, useForm } from "./o";
import { RONG_NEN_CO, thuAnh } from "./thu-anh";

const t = chuQT.anh;
const kep = (n: number, tu: number, toi: number) => Math.round(Math.min(Math.max(n, tu), toi) * 10) / 10;

/** Nút chọn ảnh từ máy. Ảnh được thu nhỏ ở đây rồi mới gửi lên. */
export function TaiAnh({ tenDau, nhan, xong }: { tenDau: string; nhan: string; xong: (ten: string[]) => void }) {
  const { themAnh } = useKho();
  const o = useRef<HTMLInputElement>(null);
  const [dang, datDang] = useState(false);
  const [bao, datBao] = useState<string[]>([]);

  const gui = async (ds: File[]) => {
    datDang(true);
    datBao([]);
    const ten: string[] = [];
    const cau: string[] = [];
    for (const f of ds) {
      const x = await thuAnh(f, tenDau);
      if (!x) {
        cau.push(t.khongMo(f.name));
        continue;
      }
      const r = await api.guiAnh(x.anh, x.duLieu);
      if (!r.ok) {
        cau.push(`${f.name}: ${chuQT.loi[r.loi].de}. ${chuQT.loi[r.loi].ta}`);
        continue;
      }
      if (x.anh.rong < RONG_NEN_CO) cau.push(t.nho(f.name, x.anh.rong));
      themAnh(x.anh);
      ten.push(x.anh.ten);
    }
    datBao(cau);
    datDang(false);
    if (ten.length) xong(ten);
  };

  return (
    <div>
      <input
        ref={o}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={(e) => {
          const ds = [...(e.target.files ?? [])];
          e.target.value = "";
          if (ds.length) void gui(ds);
        }}
      />
      <button type="button" className="nut nut-vien" disabled={dang} onClick={() => o.current?.click()}>
        <BieuTuong ten="plus" className="size-5" />
        {dang ? t.dangTai : nhan}
      </button>
      <div role="status" className="mt-2 grid gap-1 text-[.95rem] text-diem">
        {bao.map((c) => (
          <p key={c}>{c}</p>
        ))}
      </div>
    </div>
  );
}

/** Khung kéo được, đặt đè lên đúng chỗ tên sẽ hiện. */
function KhungChoTen({ cho, dat }: { cho: ChoTen; dat: (c: ChoTen) => void }) {
  const keo = (e: ReactPointerEvent<HTMLElement>, doiCo: boolean) => {
    if (e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();
    const nut = e.currentTarget;
    nut.setPointerCapture(e.pointerId);
    const khung = nut.closest("[data-anh]")!.getBoundingClientRect();
    const [x0, y0] = [e.clientX, e.clientY];
    const chay = (m: PointerEvent) => {
      const dx = ((m.clientX - x0) / khung.width) * 100;
      const dy = ((m.clientY - y0) / khung.height) * 100;
      dat(dich(cho, dx, dy, doiCo));
    };
    const tha = () => {
      nut.removeEventListener("pointermove", chay);
      nut.removeEventListener("pointerup", tha);
      nut.removeEventListener("pointercancel", tha);
    };
    nut.addEventListener("pointermove", chay);
    nut.addEventListener("pointerup", tha);
    nut.addEventListener("pointercancel", tha);
  };
  return (
    <div
      role="group"
      tabIndex={0}
      aria-label={t.khung}
      className="khung-cho-ten"
      style={{
        left: `${cho.x}%`,
        top: `${cho.y}%`,
        width: `${cho.rong}%`,
        height: `${cho.cao}%`,
        rotate: `${cho.xoay}deg`,
        color: cho.mauChu,
      }}
      onPointerDown={(e) => keo(e, false)}
      onKeyDown={(e) => {
        const buoc = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
        if (!buoc) return;
        e.preventDefault();
        dat(dich(cho, buoc[0]!, buoc[1]!, e.shiftKey));
      }}
    >
      <span
        aria-hidden="true"
        title={t.goc}
        className="absolute -right-[22px] -bottom-[22px] grid size-11 cursor-nwse-resize touch-none place-items-center"
        onPointerDown={(e) => keo(e, true)}
      >
        <i className="size-4 border-2 border-tren-nhan bg-nhan" />
      </span>
    </div>
  );
}
const dich = (c: ChoTen, dx: number, dy: number, doiCo: boolean): ChoTen =>
  doiCo
    ? { ...c, rong: kep(c.rong + dx, 5, 100 - c.x), cao: kep(c.cao + dy, 3, 100 - c.y) }
    : { ...c, x: kep(c.x + dx, 0, 100 - c.rong), y: kep(c.y + dy, 0, 100 - c.cao) };

function SuaChoTen({ anh, cho, dat }: { anh: AnhDayDu; cho: ChoTen; dat: (c: ChoTen) => void }) {
  const { x } = useForm();
  const khac = x.goc.khac as { goiY?: string; rongMm?: number; caoMm?: number; phong?: PhongKhac[] };
  const chu = khac.goiY || CHU_THU;
  const { phong, rongEm } = useVuaMon(chu, {
    rongMm: khac.rongMm || 100,
    caoMm: khac.caoMm || 30,
    phong: khac.phong?.length ? khac.phong : ["lon"],
  });
  return (
    <div className="grid gap-4">
      <p className="text-[.95rem] text-phu">{t.choTenTa}</p>
      <div data-anh className="relative">
        <TenTrenAnh chu={chu} phong={phong} rongEm={rongEm} anh={{ ...anh, choTen: cho }} />
        <KhungChoTen cho={cho} dat={dat} />
      </div>
      <div className="grid grid-cols-[1fr_auto] gap-5">
        <label className="grid gap-1.5 text-[.95rem] font-semibold">
          <span>
            {t.xoay} <span className="font-normal text-phu tabular-nums">{cho.xoay}°</span>
          </span>
          <input
            type="range"
            min={-45}
            max={45}
            value={cho.xoay}
            className="min-h-11 w-full accent-nhan"
            onChange={(e) => dat({ ...cho, xoay: Number(e.target.value) })}
          />
        </label>
        <label className="grid gap-1.5 text-[.95rem] font-semibold">
          {t.mauChu}
          <input
            type="color"
            value={cho.mauChu}
            className="h-11 w-16"
            onChange={(e) => dat({ ...cho, mauChu: e.target.value })}
          />
        </label>
      </div>
    </div>
  );
}
const CHU_THU = "Bảo Châu";

/** Một ảnh và mọi thứ khai kèm theo nó. duong: chỗ của ảnh trong dữ liệu, ví dụ ["anh", 0]. */
export function MotAnh({ duong, cuaMon }: { duong: (string | number)[]; cuaMon?: boolean }) {
  const { x, dat, loi } = useForm();
  const kho = useKho();
  const a = duong.reduce<unknown>((n, k) => (n as Record<string | number, unknown>)[k], x.goc) as AnhMon;
  const thongSo = kho.anh(a.tep);
  const ghi = (doi: Partial<Record<keyof AnhMon, unknown>>) => {
    const moi = Object.fromEntries(Object.entries({ ...a, ...doi }).filter(([, v]) => v !== undefined));
    dat({ ...x, goc: ghiVao(x.goc, duong, moi) });
  };
  const laThat = a.loai === "that";
  const loiDau = loi.find((l) => l.duong.join() === [...duong, "dauTrang"].join());
  const loai = (Object.entries(t.cacLoai) as [AnhMon["loai"], string][]).filter(
    ([k]) => k === "that" || k === "xem-thu" || k === a.loai,
  );
  if (!thongSo) return null;
  const day: AnhDayDu = { ...a, ...thongSo };

  return (
    <div className="grid gap-4">
      {a.choTen ? (
        <SuaChoTen anh={day} cho={{ ...CHO_TEN, ...a.choTen }} dat={(choTen) => ghi({ choTen })} />
      ) : (
        <div>
          <button
            type="button"
            aria-label={`${t.viTri}. ${t.viTriTa}`}
            className="relative block w-full max-w-[420px] cursor-crosshair"
            onClick={(e) => {
              if (e.detail === 0) return;
              const r = e.currentTarget.getBoundingClientRect();
              const so = (n: number) => `${Math.round(Math.min(Math.max(n, 0), 1) * 100)}%`;
              ghi({ viTri: `${so((e.clientX - r.left) / r.width)} ${so((e.clientY - r.top) / r.height)}` });
            }}
          >
            <Anh anh={day} sizes="(min-width: 1024px) 420px, 92vw" className="h-auto w-full" />
            <i
              aria-hidden="true"
              className="absolute size-5 -translate-1/2 rounded-full border-2 border-tren-nhan bg-nhan"
              style={{ left: (a.viTri ?? "50% 50%").split(" ")[0], top: (a.viTri ?? "50% 50%").split(" ")[1] }}
            />
          </button>
          <p className="mt-2 text-[.95rem] text-phu">{t.viTriTa}</p>
        </div>
      )}
      <OChu songNgu duong={[...duong, "ta"]} nhan={t.loiTa} dong={2} />
      <OChonMot duong={[...duong, "loai"]} nhan={t.loai} ds={loai} />
      {cuaMon && laThat && (
        <div>
          <OTich nhan={t.choTen} bat={Boolean(a.choTen)} doi={(bat) => ghi({ choTen: bat ? CHO_TEN : undefined })} />
          <OTich
            nhan={t.dauTrang}
            ta={t.dauTrangTa}
            bat={Boolean(a.dauTrang)}
            doi={(bat) => {
              if (bat) kho.sua(boDauTrang(kho.muc, khoaMon(String(x.goc.ma))));
              const anh = (x.goc.anh as AnhMon[]).map((b, i) =>
                i === duong.at(-1) && bat ? { ...b, dauTrang: true } : khongDau(b),
              );
              dat({ ...x, goc: { ...x.goc, anh } });
            }}
          />
          <BaoLoi id="dau-trang" cau={loiDau?.cau} />
          {a.dauTrang && <OChu duong={[...duong, "tenTrongAnh"]} nhan={t.tenTrongAnh} goiY={CHU_THU} />}
        </div>
      )}
    </div>
  );
}

const khongDau = (a: AnhMon): AnhMon => ({ ...a, dauTrang: undefined });
/** Cả web chỉ một ảnh đầu trang, nên bỏ dấu ở các món khác. */
function boDauTrang(muc: Record<string, unknown>, tru: string): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(muc).flatMap(([k, v]) => {
      const m = v as CoBanDich;
      if (!k.startsWith("mon/") || k === tru || !(m.goc.anh as AnhMon[]).some((a) => a.dauTrang)) return [];
      const anh = (m.goc.anh as AnhMon[]).map(khongDau);
      return [[k, { ...m, goc: { ...m.goc, anh } }]];
    }),
  );
}

export function DsAnh() {
  const { x, dat, loi } = useForm();
  const ds = x.goc.anh as AnhMon[];
  const chung = loi.filter((l) => l.nn === "vi" && l.duong.join() === "anh");
  return (
    <div id="o-vi-anh" tabIndex={-1} className="grid gap-8">
      <p className="text-[.95rem] text-phu">{t.ta}</p>
      {ds.map((a, i) => (
        <div key={a.tep} className="grid gap-2 border-b border-ke pb-4">
          <MotAnh duong={["anh", i]} cuaMon />
          <div className="flex flex-wrap gap-x-6">
            {i > 0 && (
              <button type="button" className="nut-chu" onClick={() => dat(suaDs(x, ["anh"], (d) => chuyen(d, i, 0)))}>
                {chuQT.ds.dau}
              </button>
            )}
            {i > 0 && (
              <button
                type="button"
                className="nut-chu"
                onClick={() => dat(suaDs(x, ["anh"], (d) => chuyen(d, i, i - 1)))}
              >
                {chuQT.ds.len}
              </button>
            )}
            <button
              type="button"
              className="nut-chu"
              onClick={() => dat(suaDs(x, ["anh"], (d) => d.filter((_, k) => k !== i)))}
            >
              {t.bo}
            </button>
          </div>
        </div>
      ))}
      {chung.map((l) => (
        <BaoLoi key={l.cau} id="anh" cau={l.cau} />
      ))}
      <TaiAnh
        nhan={t.them}
        tenDau={String(x.goc.slug)}
        xong={(ten) =>
          dat(
            suaDs(x, ["anh"], (d, nn) => [
              ...d,
              ...ten.map((tep) => (nn === "en" ? {} : { tep, ta: "", loai: "that" })),
            ]),
          )
        }
      />
    </div>
  );
}
