"use client";

import { useState } from "react";
import { chuQT } from "@/shared/config/chu-quan-tri";
import { BieuTuong } from "@/shared/ui/bieu-tuong";

/** Nút thêm, bấm thì mở ra một ô tên. */
export function TaoMoi({
  them,
  nhan,
  nut,
  tao,
}: {
  them: string;
  nhan: string;
  nut: string;
  tao: (ten: string) => void;
}) {
  const [mo, datMo] = useState(false);
  const [ten, datTen] = useState("");
  if (!mo)
    return (
      <button type="button" className="nut nut-son" onClick={() => datMo(true)}>
        <BieuTuong ten="plus" className="size-5" />
        {them}
      </button>
    );
  return (
    <form
      className="grid w-full gap-3 sm:grid-cols-[1fr_auto_auto] sm:items-end"
      onSubmit={(e) => {
        e.preventDefault();
        if (ten.trim().length < 2) return;
        tao(ten.trim());
        datTen("");
        datMo(false);
      }}
    >
      <label className="grid gap-1.5 text-[.95rem] font-semibold">
        {nhan}
        <input autoFocus type="text" className="o-nhap" value={ten} onChange={(e) => datTen(e.target.value)} />
      </label>
      <button type="submit" className="nut nut-son" disabled={ten.trim().length < 2}>
        {nut}
      </button>
      <button type="button" className="nut nut-vien" onClick={() => datMo(false)}>
        {chuQT.huy}
      </button>
    </form>
  );
}
