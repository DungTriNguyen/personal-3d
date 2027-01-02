"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type { Duong } from "@/domain/ban-dich";
import type { CoBanDich } from "@/domain/noi-dung";
import type { Loi } from "@/domain/soat";
import { chuQT } from "@/shared/config/chu-quan-tri";
import { BieuTuong } from "@/shared/ui/bieu-tuong";
import { chuyen, datChu, lay, suaDs } from "./duong";

/** Các ô nhập của trang quản trị. Mỗi ô chỉ cần biết mình nằm ở đâu trong dữ liệu. */
type Form = { x: CoBanDich; loi: Loi[]; hienThieu: boolean; dat: (x: CoBanDich) => void };
const FormCtx = createContext<Form | null>(null);

export function KhungForm({ children, ...form }: Form & { children: ReactNode }) {
  return <FormCtx value={form}>{children}</FormCtx>;
}
export function useForm(): Form {
  const f = useContext(FormCtx);
  if (!f) throw new Error("Ô nhập phải nằm trong KhungForm");
  return f;
}

export const idO = (nn: "vi" | "en", duong: Duong) => ["o", nn, ...duong].join("-");
const trong = (x: unknown) => x === undefined || x === "" || (Array.isArray(x) && !x.length);

/** Chỗ còn trống thì chỉ báo sau khi đã ghé qua hoặc khi bấm xem chỗ cần sửa, để món mới không đỏ cả trang. */
function useO(nn: "vi" | "en", duong: Duong) {
  const { x, loi, hienThieu, dat } = useForm();
  const [daGhe, datDaGhe] = useState(false);
  const gia = lay(nn === "vi" ? x.goc : x.en, duong);
  const id = idO(nn, duong);
  const l = loi.find((k) => k.nn === nn && k.duong.join("-") === duong.join("-"));
  const bao = l && (hienThieu || daGhe || !trong(gia)) ? l.cau : undefined;
  return {
    gia,
    bao,
    dat: (g: unknown) => dat(datChu(x, nn, duong, g)),
    thuoc: {
      id,
      "aria-invalid": bao ? (true as const) : undefined,
      "aria-describedby": bao ? `${id}-loi` : undefined,
      onBlur: () => datDaGhe(true),
    },
  };
}

export function BaoLoi({ id, cau }: { id: string; cau?: string }) {
  return cau ? (
    <span id={`${id}-loi`} className="text-[.95rem] text-diem">
      {cau}
    </span>
  ) : null;
}

const NHAN = "grid content-start gap-1.5 text-[.95rem] font-semibold";
type Chung = { duong: Duong; nhan: string; ta?: string };

function MotO({
  nn,
  duong,
  nhan,
  ta,
  dong,
  toiDa,
  goiY,
}: Chung & { nn: "vi" | "en"; dong?: number; toiDa?: number; goiY?: string }) {
  const { gia, bao, dat, thuoc } = useO(nn, duong);
  const chu = typeof gia === "string" ? gia : "";
  const chung = {
    ...thuoc,
    className: "o-nhap",
    value: chu,
    lang: nn,
    placeholder: goiY,
    onChange: (e: { currentTarget: { value: string } }) => dat(e.currentTarget.value),
  };
  return (
    <label className={NHAN}>
      <span className="flex justify-between gap-3">
        <span>
          {nhan}
          {nn === "en" && <span className="font-normal text-phu"> {chuQT.tiengAnh}</span>}
        </span>
        {toiDa && (
          <span className={`font-normal tabular-nums ${chu.length > toiDa ? "text-diem" : "text-phu"}`}>
            {chu.length}/{toiDa}
          </span>
        )}
      </span>
      {ta && nn === "vi" && <span className="font-normal text-phu">{ta}</span>}
      {dong ? <textarea rows={dong} {...chung} className="o-nhap o-dai" /> : <input type="text" {...chung} />}
      <BaoLoi id={thuoc.id} cau={bao} />
    </label>
  );
}

/** Ô chữ. songNgu thì có thêm ô tiếng Anh ngay cạnh, để dịch mà vẫn nhìn thấy câu gốc. */
export function OChu({ songNgu, ...o }: Chung & { songNgu?: boolean; dong?: number; toiDa?: number; goiY?: string }) {
  if (!songNgu) return <MotO nn="vi" {...o} />;
  return (
    <div className="grid gap-x-5 gap-y-3 lg:grid-cols-2">
      <MotO nn="vi" {...o} />
      <MotO nn="en" {...o} goiY={undefined} />
    </div>
  );
}

export function OSo({ duong, nhan, donVi, le }: Chung & { donVi?: string; le?: boolean }) {
  const { gia, bao, dat, thuoc } = useO("vi", duong);
  // Giữ nguyên chữ đang gõ, vì "1," hay "0" chưa phải số cuối cùng.
  const [go, datGo] = useState<string | null>(null);
  const so = typeof gia === "number" ? (le ? String(gia).replace(".", ",") : gia.toLocaleString("vi-VN")) : "";
  return (
    <label className={NHAN}>
      {nhan}
      <span className="relative">
        <input
          type="text"
          inputMode={le ? "decimal" : "numeric"}
          className="o-nhap pr-14 tabular-nums"
          value={go ?? so}
          {...thuoc}
          onChange={(e) => {
            const chu = e.target.value;
            datGo(chu);
            const sach = le ? chu.replace(",", ".").replace(/[^\d.]/g, "") : chu.replace(/\D/g, "");
            dat(sach === "" || Number.isNaN(Number(sach)) ? undefined : Number(sach));
          }}
          onBlur={() => {
            datGo(null);
            thuoc.onBlur();
          }}
        />
        {donVi && (
          <span className="pointer-events-none absolute inset-y-0 right-3.5 grid place-items-center font-normal text-phu">
            {donVi}
          </span>
        )}
      </span>
      <BaoLoi id={thuoc.id} cau={bao} />
    </label>
  );
}

/** giuTrong: xóa ngày thì để trống chứ không bỏ hẳn trường, để ô không biến mất khi đang sửa. */
export function ONgay({ duong, nhan, giuTrong }: Chung & { giuTrong?: boolean }) {
  const { gia, bao, dat, thuoc } = useO("vi", duong);
  return (
    <label className={NHAN}>
      {nhan}
      <input
        type="date"
        className="o-nhap"
        value={typeof gia === "string" ? gia : ""}
        {...thuoc}
        onChange={(e) => dat(e.target.value || (giuTrong ? "" : undefined))}
      />
      <BaoLoi id={thuoc.id} cau={bao} />
    </label>
  );
}

export function OChonMot({ duong, nhan, ds }: Chung & { ds: readonly (readonly [id: string, ten: string])[] }) {
  const { gia, bao, dat, thuoc } = useO("vi", duong);
  return (
    <label className={NHAN}>
      {nhan}
      <select className="o-nhap" value={String(gia ?? "")} {...thuoc} onChange={(e) => dat(e.target.value)}>
        {!ds.some(([id]) => id === gia) && <option value={String(gia ?? "")}>–</option>}
        {ds.map(([id, ten]) => (
          <option key={id} value={id}>
            {ten}
          </option>
        ))}
      </select>
      <BaoLoi id={thuoc.id} cau={bao} />
    </label>
  );
}

/** Ô đánh dấu, cả dòng đều bấm được. */
export function OTich({
  nhan,
  ta,
  bat,
  doi,
  id,
  khoa,
}: {
  nhan: ReactNode;
  ta?: string;
  bat: boolean;
  doi: (bat: boolean) => void;
  id?: string;
  khoa?: boolean;
}) {
  return (
    <label className="grid min-h-11 cursor-pointer grid-cols-[24px_1fr] items-center gap-x-3 py-1.5">
      <input
        id={id}
        type="checkbox"
        className="o-tich"
        checked={bat}
        disabled={khoa}
        onChange={(e) => doi(e.target.checked)}
      />
      <span>{nhan}</span>
      {ta && <span className="col-start-2 text-[.95rem] text-phu">{ta}</span>}
    </label>
  );
}

/** Danh sách đoạn văn hoặc cặp câu: thêm, xóa, đổi chỗ ở cả hai ngôn ngữ cùng lúc. */
export function DsDoan({
  duong,
  nhan,
  moi = "",
  them = chuQT.ds.them,
  children,
}: {
  duong: Duong;
  nhan: string;
  moi?: string | object;
  them?: string;
  children: (duong: Duong, so: number) => ReactNode;
}) {
  const { x, dat, loi } = useForm();
  const ds = (lay(x.goc, duong) ?? []) as unknown[];
  const bao = loi.find((l) => l.nn === "vi" && l.duong.join("-") === duong.join("-"));
  const id = idO("vi", duong);
  return (
    <fieldset id={id} tabIndex={-1} className="grid gap-4">
      <legend className="sr-only">{nhan}</legend>
      {ds.map((_, i) => (
        <div key={i} className="grid gap-2">
          {children([...duong, i], i + 1)}
          <div className="flex flex-wrap gap-x-5">
            {i > 0 && (
              <button
                type="button"
                className="nut-chu"
                onClick={() => dat(suaDs(x, duong, (d) => chuyen(d, i, i - 1)))}
              >
                {chuQT.ds.len}
              </button>
            )}
            <button
              type="button"
              className="nut-chu"
              onClick={() => dat(suaDs(x, duong, (d) => d.filter((__, k) => k !== i)))}
            >
              {chuQT.ds.bo(i + 1)}
            </button>
          </div>
        </div>
      ))}
      <BaoLoi id={id} cau={bao?.cau} />
      <button
        type="button"
        className="nut nut-vien justify-self-start"
        onClick={() => dat(suaDs(x, duong, (d, nn) => [...d, typeof moi === "object" && nn === "en" ? {} : moi]))}
      >
        <BieuTuong ten="plus" className="size-5" />
        {them}
      </button>
    </fieldset>
  );
}

/** Một phần của biểu mẫu, mở đóng được. Còn chỗ sai bên trong thì ghi số ở tiêu đề. */
export function Phan({
  ten,
  dau,
  mo,
  children,
}: {
  ten: string;
  dau: readonly string[];
  mo?: boolean;
  children: ReactNode;
}) {
  const { loi } = useForm();
  const n = loi.filter((l) => dau.includes(String(l.duong[0]))).length;
  return (
    <details className="gap-mo" open={mo}>
      <summary>
        <span className="flex-1">{ten}</span>
        {n > 0 && <span className="text-[.95rem] font-normal text-diem">{chuQT.mon.thieu(n)}</span>}
      </summary>
      <div className="grid gap-5 pt-1 pb-6">{children}</div>
    </details>
  );
}

/** Mở đúng phần rồi đưa con trỏ tới ô còn sai. */
export function toiO(l: Loi) {
  for (let n = l.duong.length; n > 0; n--) {
    const o = document.getElementById(idO(l.nn, l.duong.slice(0, n)));
    if (!o) continue;
    o.closest("details")?.setAttribute("open", "");
    o.scrollIntoView({ block: "center" });
    return o.focus({ preventScroll: true });
  }
}
