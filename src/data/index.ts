import { z } from "zod";
import {
  baiSchema,
  chinhSachSchema,
  dienSo,
  type Bai,
  type BaiDayDu,
  type ChinhSach,
  type ChinhSachDayDu,
  type MucDayDu,
} from "@/domain/bai-viet";
import { ghepBanDich } from "@/domain/ban-dich";
import { dieuKhoanSchema, hoiDapSchema, type DieuKhoan, type HoiDap } from "@/domain/dieu-khoan";
import {
  chonBia,
  dipSchema,
  mauNhuaSchema,
  monSchema,
  nguonAnhSchema,
  thongSoAnhSchema,
  type AnhDayDu,
  type AnhMon,
  type Dip,
  type DipDayDu,
  type Mon,
  type MonDayDu,
  type NguonAnh,
  type ThongSoAnh,
} from "@/domain/mon";
import { xepDip } from "@/domain/lich";
import { MON_TOI_THIEU, monDangHien, soMonCuaDip } from "@/domain/mo-ban";
import type { NgonNgu } from "@/domain/ngon-ngu";
import type { NoiDung } from "@/domain/noi-dung";
import chinhSach from "@/content/chinh-sach.json";
import chuDe from "@/content/chu-de.json";
import dieuKhoan from "@/content/dieu-khoan.json";
import goiY from "@/content/goi-y.json";
import hoiDap from "@/content/hoi-dap.json";
import mauNhua from "@/content/mau-nhua.json";
import moBan from "@/content/mo-ban.json";
import mon from "@/content/mon.json";
import nguonAnh from "@/content/nguon-anh.json";
import bangAnh from "@/content/anh.json";
import chinhSachEn from "@/content/en/chinh-sach.json";
import chuDeEn from "@/content/en/chu-de.json";
import goiYEn from "@/content/en/goi-y.json";
import hoiDapEn from "@/content/en/hoi-dap.json";
import mauNhuaEn from "@/content/en/mau-nhua.json";
import monEn from "@/content/en/mon.json";
import nguonAnhEn from "@/content/en/nguon-anh.json";

/** Nơi duy nhất đọc dữ liệu. Các tệp JSON có thể vừa được scripts/noi-dung.ts ghi lại từ bản đã đăng. */
export interface Kho {
  /** Món đang hiện trên web, theo thứ tự ở mo-ban.json. Món ẩn không hàm nào trả ra. */
  dsMon(): Promise<MonDayDu[]>;
  mon(slug: string): Promise<MonDayDu | null>;
  /** Dịp đủ món để hiện, dịp đang nhận và gần ngày đứng trước. */
  dsDip(luc?: number): Promise<DipDayDu[]>;
  dip(slug: string): Promise<DipDayDu | null>;
  monCuaDip(slug: string): Promise<MonDayDu[]>;
  anh(a: AnhMon): AnhDayDu;
  hoiDap(): Promise<HoiDap[]>;
  dieuKhoan(): Promise<DieuKhoan>;
  dsChinhSach(): Promise<ChinhSachDayDu[]>;
  dsBai(): Promise<BaiDayDu[]>;
  nguonAnh(): Promise<NguonAnh[]>;
}

export type DuLieuTho = Record<
  "mon" | "moBan" | "dip" | "mau" | "anh" | "hoiDap" | "dieuKhoan" | "chinhSach" | "goiY" | "nguonAnh",
  unknown
>;

/** Điền các con số của dieu-khoan.json vào mọi câu chữ trong một khối dữ liệu. */
function dienHet<T>(x: T, khoan: DieuKhoan, nn: NgonNgu): T {
  if (typeof x === "string") return dienSo(x, khoan, nn) as T;
  if (Array.isArray(x)) return x.map((y: unknown) => dienHet(y, khoan, nn)) as T;
  if (x && typeof x === "object")
    return Object.fromEntries(Object.entries(x).map(([k, y]) => [k, dienHet(y as unknown, khoan, nn)])) as T;
  return x;
}

function kiemTrung(ten: string, ds: string[]): void {
  const trung = ds.filter((x, i) => ds.indexOf(x) !== i);
  if (trung.length) throw new Error(`${ten} bị trùng: ${[...new Set(trung)].join(", ")}`);
}

/** Kiểm toàn bộ dữ liệu rồi ghép lại. Sai chỗ nào thì ném lỗi, build dừng ngay. */
export function taoKho(tho: DuLieuTho, nn: NgonNgu = "vi"): Kho {
  const dsMon: Mon[] = z.array(monSchema).parse(tho.mon);
  const dsDip: Dip[] = z.array(dipSchema).parse(tho.dip);
  const mau = new Map(
    z
      .array(mauNhuaSchema)
      .parse(tho.mau)
      .map((m) => [m.id, m]),
  );
  const anhGoc = z.record(z.string(), thongSoAnhSchema).parse(tho.anh);
  const dsNguonAnh = z.array(nguonAnhSchema).parse(tho.nguonAnh);
  const khoan = dieuKhoanSchema.parse(tho.dieuKhoan);
  const hoi = dienHet(z.array(hoiDapSchema).parse(tho.hoiDap), khoan, nn);
  const dsChinhSach: ChinhSach[] = dienHet(z.array(chinhSachSchema).parse(tho.chinhSach), khoan, nn);
  const dsBai: Bai[] = dienHet(z.array(baiSchema).parse(tho.goiY), khoan, nn);
  const coSeo = [...dsMon, ...dsDip, ...dsChinhSach, ...dsBai];

  kiemTrung(
    "Mã món",
    dsMon.map((m) => m.ma),
  );
  kiemTrung(
    "Địa chỉ món",
    dsMon.flatMap((m) => [m.slug, ...m.slugCu]),
  );
  kiemTrung(
    "Địa chỉ dịp",
    dsDip.flatMap((d) => [d.slug, ...d.slugCu]),
  );
  kiemTrung(
    "Địa chỉ chính sách",
    dsChinhSach.flatMap((x) => [x.slug, ...x.slugCu]),
  );
  kiemTrung(
    "Địa chỉ bài gợi ý",
    dsBai.flatMap((x) => [x.slug, ...x.slugCu]),
  );
  kiemTrung(
    "Tiêu đề SEO",
    coSeo.map((x) => x.seo.tieuDe),
  );
  kiemTrung(
    "Mô tả SEO",
    coSeo.map((x) => x.seo.moTa),
  );

  const anh = (a: AnhMon): AnhDayDu => {
    const t = anhGoc[a.tep];
    if (!t) throw new Error(`Thiếu ảnh ${a.tep}: đặt ảnh gốc vào assets-src/ rồi chạy npm run anh`);
    return { ...a, ...t };
  };
  const hien = z.array(z.string()).parse(tho.moBan);
  const tatCaMon = dsMon.map((m): MonDayDu => {
    for (const d of m.dip) if (!dsDip.some((x) => x.slug === d)) throw new Error(`${m.slug}: không có dịp ${d}`);
    const cacMau = m.mau.map((id) => {
      const x = mau.get(id);
      if (!x) throw new Error(`${m.slug}: không có màu nhựa ${id}`);
      return x;
    });
    const conHang = cacMau.filter((x) => x.conHang);
    // Món đang ẩn hết màu thì thôi, món đang hiện mà không còn màu nào để chọn thì phải ẩn đi.
    if (!conHang.length && hien.includes(m.ma))
      throw new Error(`Món ${m.ten} hết cả màu nhựa, ẩn món này hoặc chọn thêm màu còn nhựa`);
    return {
      ...m,
      mau: conHang.length ? conHang : cacMau,
      anh: m.anh.map(anh),
    };
  });
  const monDayDu = monDangHien(tatCaMon, hien);
  if (tatCaMon.flatMap((m) => m.anh).filter((a) => a.dauTrang).length > 1)
    throw new Error("Cả web chỉ một ảnh ghi dauTrang");
  /** Bài viết nhắc tới món đang ẩn thì bỏ món đó ra khỏi bài, để shop ẩn món nào cũng đăng được. */
  const monTrongBai = (noi: string, slug: readonly string[]): MonDayDu[] =>
    slug.flatMap((s) => {
      if (!tatCaMon.some((x) => x.slug === s)) throw new Error(`${noi}: không có món ${s}`);
      return monDayDu.filter((x) => x.slug === s);
    });
  /** Mục theo khoảng giá: món đổi giá ra ngoài khoảng thì thôi không xếp vào mục đó. */
  const mucDayDu = (noi: string, muc: ChinhSach["muc"]): MucDayDu[] =>
    muc.map((x) => ({
      ...x,
      mon: monTrongBai(noi, x.mon).filter((m) => !x.gia || (m.gia >= x.gia[0] && m.gia <= x.gia[1])),
    }));
  const chinhSachDayDu = dsChinhSach.map((x) => ({ ...x, muc: mucDayDu(x.slug, x.muc) }));
  const baiDayDu = dsBai.map((x): BaiDayDu => {
    if (!dsDip.some((d) => d.slug === x.dip)) throw new Error(`${x.slug}: không có dịp ${x.dip}`);
    const muc = mucDayDu(x.slug, x.muc);
    const monKhac = x.khac && monTrongBai(x.slug, x.khac.mon);
    return {
      ...x,
      muc,
      anhBia: chonBia(anh(x.anhBia), [...(monKhac ?? []), ...muc.flatMap((m) => m.mon)], monDayDu),
      khac: x.khac && { ...x.khac, mon: monKhac?.length ? monKhac : monDayDu.slice(0, 4) },
    };
  });
  for (const d of dsDip)
    for (const m of d.monDau)
      if (!dsMon.some((x) => x.slug === m && x.dip.includes(d.slug)))
        throw new Error(`Dịp ${d.slug}: món đứng đầu ${m} không có hoặc không thuộc dịp này`);
  const monCuaDip = (d: Dip): MonDayDu[] => {
    // Món nhận đặt đứng trước món sắp có, rồi tới thứ tự shop chọn, rồi tới thứ tự trong tệp.
    const hang = (m: MonDayDu) =>
      (m.trangThai === "nhan-dat" ? 0 : 100) + (d.monDau.includes(m.slug) ? d.monDau.indexOf(m.slug) : 50);
    return monDayDu.filter((m) => m.dip.includes(d.slug)).sort((x, y) => hang(x) - hang(y));
  };
  const dipDayDu = dsDip
    .map((d) => ({ ...d, soMon: soMonCuaDip(d.slug, monDayDu) }))
    .filter((d) => d.soMon >= MON_TOI_THIEU)
    .map((d): DipDayDu => ({ ...d, anhBia: chonBia(anh(d.anhBia), monCuaDip(d), monDayDu) }));

  return {
    dsMon: async () => monDayDu,
    mon: async (slug) => monDayDu.find((m) => m.slug === slug) ?? null,
    dsDip: async (luc = Date.now()) => xepDip(dipDayDu, luc),
    dip: async (slug) => dipDayDu.find((d) => d.slug === slug) ?? null,
    monCuaDip: async (slug) => {
      const d = dsDip.find((x) => x.slug === slug);
      return d ? monCuaDip(d) : [];
    },
    anh,
    hoiDap: async () => hoi,
    dieuKhoan: async () => khoan,
    dsChinhSach: async () => chinhSachDayDu,
    dsBai: async () => baiDayDu,
    nguonAnh: async () => dsNguonAnh,
  };
}

/** Phần nội dung sửa được ở trang quản trị, đúng như lúc dựng web này (ADR-005). */
export const noiDungGoc: Omit<NoiDung, "cuaHang"> = {
  mon,
  monEn,
  moBan,
  dip: chuDe,
  dipEn: chuDeEn,
  mau: mauNhua,
  mauEn: mauNhuaEn,
  dieuKhoan,
};

/** Kho dựng từ bản nháp, để soát và xem thử. Ảnh vừa tải lên thì lấy thông số ở anhThem. */
export function khoTuNhap(nd: Omit<NoiDung, "cuaHang">, anhThem: Record<string, ThongSoAnh>, nn: NgonNgu): Kho {
  const vi = {
    ...doc[nn](),
    mon: nd.mon,
    moBan: nd.moBan,
    dip: nd.dip,
    mau: nd.mau,
    dieuKhoan: nd.dieuKhoan,
    anh: { ...anhThem, ...bangAnh },
  };
  if (nn === "vi") return taoKho(vi, nn);
  return taoKho(
    {
      ...vi,
      mon: ghepBanDich("món", nd.mon, nd.monEn, "slug"),
      dip: ghepBanDich("dịp", nd.dip, nd.dipEn, "slug"),
      mau: ghepBanDich("màu nhựa", nd.mau, nd.mauEn, "id"),
    },
    nn,
  );
}
/** Ảnh đã nằm trong web đang chạy. */
export const coSan = (tep: string): ThongSoAnh | undefined => (bangAnh as Record<string, ThongSoAnh>)[tep];

const thoVi = { mon, moBan, dip: chuDe, mau: mauNhua, anh: bangAnh, hoiDap, dieuKhoan, chinhSach, goiY, nguonAnh };

/** Câu hỏi đáp tìm bản dịch theo chính câu hỏi tiếng Việt, nên sửa câu hỏi thì phải xem lại bản dịch. */
const doc: Record<NgonNgu, () => DuLieuTho> = {
  vi: () => thoVi,
  en: () => ({
    ...thoVi,
    mon: ghepBanDich("món", mon, monEn, "slug"),
    dip: ghepBanDich("dịp", chuDe, chuDeEn, "slug"),
    mau: ghepBanDich("màu nhựa", mauNhua, mauNhuaEn, "id"),
    hoiDap: ghepBanDich("hỏi đáp", hoiDap, hoiDapEn, "hoi"),
    chinhSach: ghepBanDich("chính sách", chinhSach, chinhSachEn, "slug"),
    goiY: ghepBanDich("gợi ý", goiY, goiYEn, "slug"),
    nguonAnh: ghepBanDich("nguồn ảnh", nguonAnh, nguonAnhEn, "link"),
  }),
};
const daTao: Partial<Record<NgonNgu, Kho>> = {};

export function getKho(nn: NgonNgu): Kho {
  return (daTao[nn] ??= taoKho(doc[nn](), nn));
}
