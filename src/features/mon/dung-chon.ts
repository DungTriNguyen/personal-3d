"use client";

import { useMemo, useState } from "react";
import { chuanHoa, DAI_TOI_DA } from "@/domain/chu-khac";
import type { LuaChon } from "@/domain/gia";
import { docThamSo, thamSo } from "@/domain/lien-ket";
import { datTen, useTen } from "@/features/thu-chu";
import { useThamSo } from "@/shared/lib/dung-trinh-duyet";
import type { MonGon } from "./mon-gon";

/** Lựa chọn của khách: lấy từ link, thiếu tên thì lấy tên đã gõ ở trang khác, rồi tới những gì khách vừa sửa. */
export function useLuaChon(mon: MonGon) {
  const tim = useThamSo();
  const tenDaGo = useTen();
  const tuLink = useMemo(() => docThamSo(tim, mon), [tim, mon]);
  const [sua, datSua] = useState<Partial<LuaChon>>({});
  const chon: LuaChon = { ...tuLink.chon, chu: tuLink.coTen ? tuLink.chon.chu : tenDaGo, ...sua };

  return {
    chon,
    dat(moi: Partial<LuaChon>) {
      if (moi.chu !== undefined) {
        moi = { ...moi, chu: moi.chu.slice(0, DAI_TOI_DA) };
        datTen(moi.chu!);
      }
      datSua((cu) => ({ ...cu, ...moi }));
    },
  };
}

export function linkXem(mon: Pick<MonGon, "slug">, chon: LuaChon): string {
  return `/xem/${mon.slug}?${thamSo({ ...chon, chu: chuanHoa(chon.chu) })}`;
}
