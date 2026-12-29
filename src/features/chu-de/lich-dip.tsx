"use client";

import { cauLich, type LichDip as Lich } from "@/domain/lich";
import { useLuc } from "@/shared/lib/dung-trinh-duyet";

/** Số ngày còn lại tính ở trình duyệt theo giờ Việt Nam. Trong HTML dựng sẵn là câu tả cố định của dịp. */
export function LichDip({ lich, cauTa }: { lich: Lich; cauTa: string }) {
  const luc = useLuc();
  return <>{(luc !== null && cauLich(lich, luc)) || cauTa}</>;
}
