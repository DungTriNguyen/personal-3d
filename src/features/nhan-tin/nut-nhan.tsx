"use client";

import type { ReactNode } from "react";
import { TIN_CHUNG } from "@/domain/tin-nhan";
import { moNhanTin } from "./kho";

export function NutNhan({
  loi = TIN_CHUNG,
  className,
  children,
}: {
  loi?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <button type="button" className={className} onClick={() => moNhanTin(loi)}>
      {children}
    </button>
  );
}
