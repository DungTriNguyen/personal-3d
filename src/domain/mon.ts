import { z } from "zod";
import { laChuViet } from "./ngon-ngu";

/** Kiểu và luật dữ liệu của món, dịp. Dữ liệu sai thì build dừng (kế hoạch mục 5.4). */

export const slugSchema = z
  .string()
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Địa chỉ chỉ gồm chữ thường không dấu, số và dấu gạch nối");
export const ngaySchema = z.iso.date();

export const KIEU_KHAC = ["chim", "noi", "xuyen-sang"] as const;
export type KieuKhac = (typeof KIEU_KHAC)[number];

/** Dịp có màu nhấn riêng, khai trong brand/mau.css. */
export const BANG_MAU = ["tet"] as const;
export type BangMau = (typeof BANG_MAU)[number];

export const PHONG_KHAC = ["lon", "nho"] as const;
export type PhongKhac = (typeof PHONG_KHAC)[number];

/**
 * that: ảnh món shop đã in. xem-thu: hình dựng trên máy.
 * tac-gia: ảnh bản in của người vẽ mẫu, tên trong ảnh chỉ là ví dụ. tam: ảnh minh họa.
 * Hai loại sau là ảnh của người khác, chỉ dùng cho món demo.
 */
const phanTram = z.number().min(0).max(100);

/**
 * Chỗ trống trên ảnh món thật để web đặt tên khách gõ vào. Bốn số đầu tính bằng phần trăm của ảnh,
 * đo từ góc trên bên trái. Ảnh phải chụp món chưa có chữ ở chỗ đó, không thì hai cái tên chồng lên nhau.
 */
const choTenSchema = z
  .object({
    x: phanTram,
    y: phanTram,
    rong: phanTram.positive(),
    cao: phanTram.positive(),
    xoay: z.number().min(-45).max(45).default(0),
    /** Màu chữ của món trong ảnh. */
    mauChu: z.string().regex(/^#[0-9a-f]{6}$/),
  })
  .refine((c) => c.x + c.rong <= 100 && c.y + c.cao <= 100, "chỗ đặt tên tràn ra ngoài ảnh");
export type ChoTen = z.infer<typeof choTenSchema>;

export const anhSchema = z
  .object({
    tep: z.string().min(1),
    ta: z.string().min(12, "Lời tả ảnh quá ngắn"),
    loai: z.enum(["that", "xem-thu", "tac-gia", "tam"]),
    viTri: z.string().optional(),
    /** Ảnh lớn đầu trang chủ, trang giới thiệu và ảnh chia sẻ của trang chủ. Cả web chỉ một ảnh. */
    dauTrang: z.boolean().optional(),
    /** Tên đọc được trên món trong ảnh. */
    tenTrongAnh: z.string().min(1).optional(),
    choTen: choTenSchema.optional(),
  })
  .superRefine((a, ctx) => {
    const loi = (path: string, message: string) => ctx.addIssue({ code: "custom", path: [path], message });
    if (a.dauTrang && a.loai !== "that") loi("dauTrang", "ảnh đầu trang phải là ảnh món shop đã in");
    if (a.dauTrang && !laChuViet(a.tenTrongAnh ?? ""))
      loi("tenTrongAnh", "ảnh đầu trang phải có tên tiếng Việt có dấu, ví dụ Bảo Châu");
    if (a.choTen && a.loai !== "that") loi("choTen", "chỉ đặt tên lên ảnh món shop đã in");
  });
export type AnhMon = z.infer<typeof anhSchema>;

export const seoSchema = z.object({
  tieuDe: z.string().min(10).max(70),
  moTa: z.string().min(60).max(170),
});

/** Chỉ ba giấy phép này cho in bán và cho sửa mẫu, nên mới khắc thêm tên được (ADR-003). */
export const GIAY_PHEP = ["CC0", "CC BY 4.0", "CC BY-SA 4.0"] as const;
export type GiayPhep = (typeof GIAY_PHEP)[number];

const nguonMauSchema = z.object({
  ten: z.string().min(2),
  tacGia: z.string().min(2),
  link: z.url({ protocol: /^https$/ }),
  giayPhep: z.enum(GIAY_PHEP),
});
/** goc: mẫu mà tác giả đã dựa vào, cũng phải ghi tên. */
const thietKeSchema = nguonMauSchema.extend({ goc: z.array(nguonMauSchema).default([]) });
export type ThietKe = z.infer<typeof thietKeSchema>;

/** Ảnh không phải ảnh món: ghi tên người chụp ở trang nguồn mẫu. */
export const nguonAnhSchema = z.object({
  anh: z.string().min(8),
  nguoiChup: z.string().min(2),
  link: z.url({ protocol: /^https$/ }),
  doi: z.string().min(8).optional(),
});
export type NguonAnh = z.infer<typeof nguonAnhSchema>;

export const monSchema = z
  .object({
    slug: slugSchema,
    ma: z.string().regex(/^P3-\d{2,3}$/, "Mã món có dạng P3-01"),
    ten: z.string().min(2),
    cauTa: z.string().min(20),
    moTa: z.array(z.string().min(40)).min(1),
    deLamGi: z.string().min(20),
    cachLam: z.string().min(20),
    luuY: z.array(z.string().min(8)).min(1),
    seo: seoSchema,
    slugCu: z.array(slugSchema).default([]),
    capNhat: ngaySchema,
    dip: z.array(slugSchema).min(1),
    trangThai: z.enum(["nhan-dat", "sap-co"]),
    gia: z.number().int().positive(),
    giaTu: z.boolean().default(false),
    kieu: z.array(z.object({ id: z.enum(KIEU_KHAC), cong: z.number().int().nonnegative().default(0) })).min(1),
    mau: z.array(slugSchema).min(1),
    kichThuoc: z.string().min(4),
    nhua: z.string().min(3),
    soNgay: z.tuple([z.number().int().positive(), z.number().int().positive()]),
    /**
     * Vùng khắc tính bằng mm. phong ghi theo thứ tự ưu tiên: chữ quá dài cho phông đầu thì thử phông sau.
     * Cỡ chữ nhỏ nhất in được của từng phông nằm ở brand/brand.json.
     */
    khac: z.object({
      nhan: z.string().min(3),
      goiY: z.string().min(1),
      rongMm: z.number().positive(),
      caoMm: z.number().positive(),
      phong: z.array(z.enum(PHONG_KHAC)).min(1),
    }),
    anh: z.array(anhSchema).min(1),
    den: z
      .object({
        nguon: z.string().min(3),
        congSuatToiDaW: z.number().positive().max(9),
      })
      .optional(),
    coDien: z.boolean().default(false),
    hopQuy: z.object({ so: z.string().min(3), noiCap: z.string().min(3), hetHan: ngaySchema }).optional(),
    quyenThietKe: z.enum(["tu-ve", "giay-phep-ban"]),
    thietKe: thietKeSchema.optional(),
    ngayInThu: ngaySchema.optional(),
    demo: z.boolean().default(false),
  })
  .superRefine((m, ctx) => {
    const loi = (path: string, message: string) =>
      ctx.addIssue({ code: "custom", path: [path], message: `${m.slug}: ${message}` });
    if (m.soNgay[0] > m.soNgay[1]) loi("soNgay", "số ngày làm bị ngược");
    if (m.coDien && m.trangThai === "nhan-dat" && !m.hopQuy)
      loi("hopQuy", "món có điện chưa có giấy hợp quy thì chưa được nhận đặt (kế hoạch mục 8.1)");
    if (m.coDien !== Boolean(m.den)) loi("den", "món có điện phải ghi nguồn và công suất, món khác thì không");
    if ((m.quyenThietKe === "giay-phep-ban") !== Boolean(m.thietKe))
      loi("thietKe", "mẫu theo giấy phép phải ghi tác giả, link gốc và giấy phép, mẫu tự vẽ thì không");
    if (!m.demo) {
      if (!m.anh.some((a) => a.loai === "that")) loi("anh", "món thật phải có ảnh món thật");
      if (m.anh.some((a) => a.loai === "tam" || a.loai === "tac-gia"))
        loi("anh", "còn ảnh của người khác, phải thay bằng ảnh món shop in");
      if (m.den && m.anh.length < 2) loi("anh", "đèn phải có ảnh lúc tắt và lúc bật");
      if (!m.ngayInThu) loi("ngayInThu", "chưa ghi ngày in thử");
    }
  });
export type Mon = z.infer<typeof monSchema>;

export const dipSchema = z
  .object({
    slug: slugSchema,
    ten: z.string().min(2),
    tieuDe: z.string().min(4),
    cauTa: z.string().min(8),
    moDau: z.array(z.string().min(40)).min(1),
    goiY: z.array(z.object({ de: z.string().min(3), ta: z.string().min(20) })).default([]),
    seo: seoSchema,
    slugCu: z.array(slugSchema).default([]),
    capNhat: ngaySchema,
    /** Trang dịp đổi màu nhấn, nền vẫn theo giao diện sáng tối. */
    bangMau: z.enum(BANG_MAU).optional(),
    anhBia: anhSchema,
    /** Món muốn đứng đầu trang dịp, theo thứ tự. Món khác xếp sau. */
    monDau: z.array(slugSchema).default([]),
    ngayLe: ngaySchema.optional(),
    moTu: ngaySchema.optional(),
    hanDat: ngaySchema.optional(),
    thuTu: z.number().int(),
  })
  .superRefine((d, ctx) => {
    const co = [d.ngayLe, d.moTu, d.hanDat].filter(Boolean).length;
    if (co !== 0 && co !== 3)
      ctx.addIssue({
        code: "custom",
        path: ["ngayLe"],
        message: `${d.slug}: dịp có ngày lễ phải ghi đủ ngày lễ, ngày mở, hạn đặt`,
      });
    if (d.moTu && d.hanDat && d.ngayLe && !(d.moTu < d.hanDat && d.hanDat < d.ngayLe))
      ctx.addIssue({
        code: "custom",
        path: ["hanDat"],
        message: `${d.slug}: thứ tự phải là ngày mở, hạn đặt, ngày lễ`,
      });
  });
export type Dip = z.infer<typeof dipSchema>;

export const mauNhuaSchema = z.object({
  id: slugSchema,
  ten: z.string().min(2),
  hex: z.string().regex(/^#[0-9a-f]{6}$/),
  /** Màu chữ trên mẫu xem thử. Nhựa hai màu thì là màu thứ hai, một màu thì là sắc đậm hoặc nhạt hơn cho dễ đọc. */
  hexChu: z.string().regex(/^#[0-9a-f]{6}$/),
  conHang: z.boolean().default(true),
});
export type MauNhua = z.infer<typeof mauNhuaSchema>;

/** Thông số ảnh đã thu nhỏ, do scripts/anh.ts ghi ra. */
export const thongSoAnhSchema = z.object({
  ma: z.string(),
  rong: z.number().int().positive(),
  cao: z.number().int().positive(),
  co: z.array(z.number().int().positive()).min(1),
  nen: z.string().regex(/^#[0-9a-f]{6}$/),
  /** Địa chỉ ảnh gốc, chỉ có ở ảnh vừa tải lên trang quản trị và chưa dựng vào web. */
  nguon: z.string().optional(),
});
export type ThongSoAnh = z.infer<typeof thongSoAnhSchema>;

/** Ảnh sẵn sàng để hiện: lời tả đi kèm thông số. */
export type AnhDayDu = AnhMon & ThongSoAnh;

export type MonDayDu = Omit<Mon, "mau" | "anh"> & { mau: MauNhua[]; anh: AnhDayDu[] };

/** Ảnh lớn đầu trang. Chưa có ảnh thật nào được đánh dấu thì lấy ảnh đầu của món dự phòng, món đó ẩn thì món đầu tiên. */
export function chonAnhDauTrang(
  ds: readonly MonDayDu[],
  duPhong: string,
): { mon: MonDayDu; anh: AnhDayDu } | undefined {
  const tim = (dung: (m: MonDayDu) => AnhDayDu | undefined) => {
    for (const mon of ds) {
      const anh = dung(mon);
      if (anh) return { mon, anh };
    }
  };
  return (
    tim((m) => m.anh.find((a) => a.dauTrang)) ??
    tim((m) => (m.slug === duPhong ? m.anh[0] : undefined)) ??
    tim((m) => m.anh[0])
  );
}

type CoAnh<A> = { anh: readonly A[] };
/**
 * Ảnh bìa của dịp và bài viết. Ảnh của tác giả mẫu phải thuộc một món đang hiện, vì trang nguồn mẫu chỉ ghi tên
 * tác giả của món đang hiện. Món đó đã ẩn hoặc đã có ảnh shop chụp thì lấy ảnh đầu của món liên quan.
 */
export function chonBia<A extends { tep: string; loai: string }>(
  bia: A,
  lienQuan: readonly CoAnh<A>[],
  hien: readonly CoAnh<A>[],
): A {
  if (bia.loai !== "tac-gia" || hien.some((m) => m.anh.some((x) => x.tep === bia.tep))) return bia;
  return [...lienQuan, ...hien].find((m) => m.anh.length)?.anh[0] ?? bia;
}

/** Món gợi ý thêm: cùng nhiều dịp hơn thì đứng trước, ngang nhau thì lấy từ món kế tiếp để mỗi trang gợi ý một khác. */
export function monCungDip<T extends Pick<Mon, "slug" | "dip" | "trangThai">>(
  mon: T,
  ds: readonly T[],
  so: number,
): T[] {
  const i = ds.findIndex((m) => m.slug === mon.slug);
  const chung = (m: T) => m.dip.filter((d) => mon.dip.includes(d)).length;
  return [...ds.slice(i + 1), ...ds.slice(0, Math.max(i, 0))]
    .filter((m) => m.trangThai === "nhan-dat" && chung(m) > 0)
    .sort((a, b) => chung(b) - chung(a))
    .slice(0, so);
}

export type DipDayDu = Omit<Dip, "anhBia"> & { anhBia: AnhDayDu; soMon: number };
