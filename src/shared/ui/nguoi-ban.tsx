import { MUC_NGUOI_BAN } from "@/domain/nguoi-ban";
import type { NgonNgu } from "@/domain/ngon-ngu";
import { chuTheo } from "@/shared/config/chu-theo";
import { nguoiBan } from "@/shared/config/nguoi-ban";

/** Tên, địa chỉ, mã số thuế của người bán. Mục chủ shop chưa điền thì ghi rõ là đang cập nhật. */
export function NguoiBan({ nn, className }: { nn: NgonNgu; className?: string }) {
  const t = chuTheo(nn).nguoiBan;
  return (
    <dl className={className}>
      {MUC_NGUOI_BAN.map((k) => (
        <div key={k} className="flex flex-wrap gap-x-2 py-1">
          <dt className="text-phu">{t[k]}</dt>
          <dd className="min-w-0 break-words" lang={nguoiBan[k] ? "vi" : undefined}>
            {nguoiBan[k] ?? t.chuaCo}
          </dd>
        </div>
      ))}
    </dl>
  );
}
