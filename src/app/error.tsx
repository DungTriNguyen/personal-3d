"use client";

import { chu } from "@/shared/config/chu-giao-dien";

export default function Hong({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="grid min-h-[60svh] content-center justify-items-start gap-5 bien py-20">
      <h1>{chu.loi.hong}</h1>
      <p className="max-w-[52ch] text-[1.1rem] text-phu">{chu.loi.hongTa}</p>
      <button type="button" className="nut nut-son" onClick={reset}>
        {chu.loi.thuLai}
      </button>
    </div>
  );
}
