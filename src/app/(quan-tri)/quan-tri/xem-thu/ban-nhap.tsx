"use client";

import type { ThongSoAnh } from "@/domain/mon";
import type { NgonNgu } from "@/domain/ngon-ngu";
import type { NoiDung } from "@/domain/noi-dung";
import { khoTuNhap } from "@/data";
import { Trang as ChuDe } from "@/app/_trang/chu-de";
import { Trang as Mon } from "@/app/_trang/mon";
import { Trang as TatCaMon } from "@/app/_trang/tat-ca-mon";
import { Trang as TrangChu } from "@/app/_trang/trang-chu";
import { XemThu } from "@/features/quan-tri";
import { NgonNguEn } from "@/shared/lib/ngon-ngu-en";
import { NgonNguVi } from "@/shared/lib/ngon-ngu-vi";

/** Gọi đúng hàm dựng trang của web khách, chỉ thay kho dữ liệu, nên xem thử giống hệt trang sẽ lên mạng. */
async function ve(nd: NoiDung, anhThem: Record<string, ThongSoAnh>, trang: string, nn: NgonNgu) {
  const kho = khoTuNhap(nd, anhThem, nn);
  const [loai, slug] = trang.split("/");
  const hinh =
    loai === "mon" && slug
      ? await Mon({ nn, slug, kho })
      : loai === "chu-de" && slug
        ? await ChuDe({ nn, slug, kho })
        : loai === "mon"
          ? await TatCaMon({ nn, kho })
          : await TrangChu({ nn, kho });
  const Nguon = nn === "en" ? NgonNguEn : NgonNguVi;
  return (
    <Nguon>
      <main>{hinh}</main>
    </Nguon>
  );
}

export const BanNhap = () => <XemThu ve={ve} />;
