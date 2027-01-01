"use client";

import { NGON_NGU } from "@/domain/ngon-ngu";
import { tachNoiDung } from "@/domain/noi-dung";
import { coSan, khoTuNhap, noiDungGoc } from "@/data";
import { QuanTri, type CongCu } from "@/features/quan-tri";
import { thuongHieu } from "@/shared/config/brand";
import cuaHang from "@/shared/config/cua-hang.json";

const congCu: CongCu = {
  goc: tachNoiDung({ ...noiDungGoc, cuaHang }),
  dungThu: async (nd, anhThem) => {
    const loi = new Set<string>();
    for (const nn of NGON_NGU)
      try {
        khoTuNhap(nd, anhThem, nn);
      } catch (e) {
        loi.add(e instanceof Error ? e.message : String(e));
      }
    return [...loi];
  },
  coSan,
  banThat: process.env.DEPLOY_ENV === "production",
};

export const ManHinh = () => <QuanTri ten={thuongHieu.ten} congCu={congCu} />;
