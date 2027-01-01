"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { ThongSoAnh } from "@/domain/mon";
import { ghepNoiDung, khoaMon, type BoMuc, type CoBanDich, type NoiDung } from "@/domain/noi-dung";
import { api, diaChiAnh, type AnhTai, type BanDang, type LoiApi, type Nhap } from "./goi-api";

/** Ngừng sửa chừng này thì tự lưu nháp. */
const CHO_LUU_MS = 900;

export type TrangThaiLuu = "da-luu" | "cho-luu" | "dang-luu" | LoiApi;
export type CongCu = {
  /** Nội dung có sẵn trong bản web này, dùng cho lần mở đầu tiên và để so khi chưa đăng lần nào. */
  goc: BoMuc;
  /** Dựng thử cả web bằng bản nháp, trả về các lỗi mà soát từng mục không thấy. */
  dungThu: (nd: NoiDung, anhThem: Record<string, ThongSoAnh>) => Promise<string[]>;
  coSan: (tep: string) => ThongSoAnh | undefined;
  /** Bản thật thì bắt buộc đủ thông tin người bán. */
  banThat: boolean;
};

type GiaTri = {
  muc: BoMuc;
  nd: NoiDung;
  /** Bản đang ở trên web, để biết cái gì mới. */
  soSanh: BoMuc;
  banDang: BanDang | null;
  nguoi: string;
  luu: TrangThaiLuu;
  congCu: CongCu;
  /** null: xóa mục đó. */
  sua: (doi: BoMuc) => void;
  luuNgay: () => Promise<boolean>;
  /** Bỏ chỗ chưa lưu rồi tải lại, dùng khi bản nháp đã bị máy khác sửa. */
  taiLai: () => void;
  anh: (tep: string) => ThongSoAnh | undefined;
  anhThem: Record<string, ThongSoAnh>;
  themAnh: (a: AnhTai) => void;
  dang: (ghiChu: string) => ReturnType<typeof api.dang>;
  layLai: (id: number) => Promise<LoiApi | null>;
};

const Ctx = createContext<GiaTri | null>(null);
export function useKho(): GiaTri {
  const k = useContext(Ctx);
  if (!k) throw new Error("Thành phần này phải nằm trong KhoNhap");
  return k;
}

/** Thông số để vẽ ảnh vừa tải lên: chưa có các cỡ nhỏ nên dùng thẳng ảnh gốc. */
const thongSo = ({ ten, rong, cao, nen }: AnhTai): ThongSoAnh => ({
  ma: "moi",
  rong,
  cao,
  co: [rong],
  nen,
  nguon: diaChiAnh(ten),
});
export const bangAnhTai = (ds: readonly AnhTai[]): Record<string, ThongSoAnh> =>
  Object.fromEntries(ds.map((a) => [a.ten, thongSo(a)]));

/** Mỗi lần lưu xong thì báo, để thẻ xem thử đang mở tự vẽ lại. */
export const KENH_XEM_THU = "quan-tri-da-luu";
function baoXemThu() {
  const kenh = new BroadcastChannel(KENH_XEM_THU);
  kenh.postMessage(null);
  kenh.close();
}

export type MoDau = { nguoi: string; nhap: Nhap; soSanh: BoMuc };

/** Lấy người đang đăng nhập, bản nháp, và bản đã đăng gần nhất để so. */
export async function moKho(goc: BoMuc): Promise<MoDau | LoiApi> {
  const toi = await api.toi();
  if (!toi.ok) return toi.loi;
  let nhap = await api.nhap();
  if (nhap.ok && !Object.keys(nhap.muc).length) nhap = await api.khoiTao(goc);
  if (!nhap.ok) return nhap.loi;
  const ban = nhap.banDang && (await api.motBan(nhap.banDang.id));
  if (ban && !ban.ok) return ban.loi;
  return { nguoi: toi.nguoi, nhap, soSanh: ban ? ban.muc : goc };
}

export function KhoNhap({ dau, congCu, children }: { dau: MoDau; congCu: CongCu; children: ReactNode }) {
  const [muc, datMuc] = useState(dau.nhap.muc);
  const [soSanh, datSoSanh] = useState(dau.soSanh);
  const [banDang, datBanDang] = useState(dau.nhap.banDang);
  const [anhTai, datAnhTai] = useState(dau.nhap.anh);
  const [luu, datLuu] = useState<TrangThaiLuu>("da-luu");
  const ban = useRef(dau.nhap.ban);
  const moiNhat = useRef(muc);
  const cho = useRef(new Set<string>());
  const dangXa = useRef<Promise<boolean> | null>(null);
  const hen = useRef<ReturnType<typeof setTimeout>>(undefined);

  const luuNgay = useCallback((): Promise<boolean> => {
    clearTimeout(hen.current);
    dangXa.current ??= (async () => {
      while (cho.current.size) {
        const khoa = [...cho.current];
        cho.current.clear();
        datLuu("dang-luu");
        const r = await api.ghi(ban.current, Object.fromEntries(khoa.map((k) => [k, moiNhat.current[k] ?? null])));
        if (!r.ok) {
          for (const k of khoa) cho.current.add(k);
          datLuu(r.loi);
          return false;
        }
        ban.current = r.ban;
      }
      datLuu("da-luu");
      baoXemThu();
      return true;
    })().finally(() => {
      dangXa.current = null;
    });
    return dangXa.current;
  }, []);

  const sua = useCallback(
    (doi: BoMuc) => {
      const moi = { ...moiNhat.current, ...doi };
      for (const [k, g] of Object.entries(doi)) {
        if (g === null) delete moi[k];
        cho.current.add(k);
      }
      moiNhat.current = moi;
      datMuc(moi);
      datLuu((l) => (l === "trung" ? l : "cho-luu"));
      clearTimeout(hen.current);
      hen.current = setTimeout(() => void luuNgay(), CHO_LUU_MS);
    },
    [luuNgay],
  );

  const taiLai = useCallback(() => {
    clearTimeout(hen.current);
    cho.current.clear();
    location.reload();
  }, []);

  const nhanNhap = useCallback((n: Nhap) => {
    clearTimeout(hen.current);
    cho.current.clear();
    ban.current = n.ban;
    moiNhat.current = n.muc;
    datMuc(n.muc);
    datBanDang(n.banDang);
    datAnhTai(n.anh);
    datLuu("da-luu");
  }, []);

  // Rời trang khi còn chỗ chưa lưu: lưu ngay lúc chuyển thẻ, và hỏi lại nếu đóng hẳn.
  useEffect(() => {
    const an = () => document.visibilityState === "hidden" && cho.current.size && void luuNgay();
    const dong = (e: BeforeUnloadEvent) => (cho.current.size || dangXa.current) && e.preventDefault();
    document.addEventListener("visibilitychange", an);
    addEventListener("beforeunload", dong);
    return () => {
      document.removeEventListener("visibilitychange", an);
      removeEventListener("beforeunload", dong);
    };
  }, [luuNgay]);

  const anhThem = useMemo(() => bangAnhTai(anhTai), [anhTai]);
  const nd = useMemo(() => ghepNoiDung(muc), [muc]);
  const giaTri = useMemo(
    (): GiaTri => ({
      muc,
      nd,
      soSanh,
      banDang,
      nguoi: dau.nguoi,
      luu,
      congCu,
      sua,
      luuNgay,
      taiLai,
      anhThem,
      anh: (tep) => congCu.coSan(tep) ?? anhThem[tep],
      themAnh: (a) => datAnhTai((ds) => [...ds, a]),
      dang: async (ghiChu) => {
        if (!(await luuNgay())) return { ok: false, loi: "khac" };
        const r = await api.dang(ban.current, ghiChu);
        if (r.ok) {
          datSoSanh(moiNhat.current);
          datBanDang(r.banDang);
        }
        return r;
      },
      layLai: async (id) => {
        const r = await api.layLai(id);
        if (!r.ok) return r.loi;
        nhanNhap(r);
        return null;
      },
    }),
    [muc, nd, soSanh, banDang, dau.nguoi, luu, congCu, sua, luuNgay, taiLai, anhThem, nhanNhap],
  );
  return <Ctx value={giaTri}>{children}</Ctx>;
}

/** Các món theo mã, kèm bản dịch. */
export function useMon(ma: string): CoBanDich | undefined {
  return useKho().muc[khoaMon(ma)] as CoBanDich | undefined;
}
