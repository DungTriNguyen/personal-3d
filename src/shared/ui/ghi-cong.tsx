import type { GiayPhep, ThietKe } from "@/domain/mon";
import { chu } from "@/shared/config/chu-giao-dien";

const GIAY_PHEP: Record<GiayPhep, string> = {
  CC0: "https://creativecommons.org/publicdomain/zero/1.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
};
const KHO_MAU: Record<string, string> = { "www.printables.com": "Printables", "www.thingiverse.com": "Thingiverse" };
const LK = "underline underline-offset-4";

/** Một dòng ghi công: tên mẫu, tác giả, nơi đăng, giấy phép. Giấy phép CC BY bắt buộc phải có đủ bốn phần này. */
function MotMau({ mau }: { mau: Omit<ThietKe, "goc"> }) {
  const t = chu.ghiCong;
  const kho = KHO_MAU[new URL(mau.link).hostname] ?? new URL(mau.link).hostname;
  return (
    <>
      <a href={mau.link} rel="noopener" className={LK}>
        {mau.ten}
      </a>{" "}
      {t.cua} {mau.tacGia} {t.tren} {kho}, {t.giayPhep}{" "}
      <a href={GIAY_PHEP[mau.giayPhep]} rel="license noopener" className={LK}>
        {mau.giayPhep}
      </a>
      .
    </>
  );
}

/** Nguồn của một mẫu theo giấy phép: mẫu gốc, mẫu mà tác giả dùng lại, và phần shop đã đổi. gon: chỉ ghi nguồn. */
export function GhiCong({ mau, className, gon }: { mau: ThietKe; className?: string; gon?: boolean }) {
  const t = chu.ghiCong;
  return (
    <p className={className}>
      {!gon && `${t.mauGoc}: `}
      <MotMau mau={mau} />{" "}
      {mau.goc.map((g) => (
        <span key={g.link}>
          {t.dungLai} <MotMau mau={g} />{" "}
        </span>
      ))}
      {!gon && t.shopThem}
      {!gon && mau.giayPhep === "CC BY-SA 4.0" && ` ${t.cungGiayPhep}`}
    </p>
  );
}
