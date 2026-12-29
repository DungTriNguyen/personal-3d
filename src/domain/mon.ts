import { z } from "zod";

/** Kiểu và luật dữ liệu của món, dịp. Dữ liệu sai thì build dừng (kế hoạch mục 5.4). */

const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Địa chỉ chỉ gồm chữ thường không dấu, số và dấu gạch nối");
const ngay = z.iso.date();

export const KIEU_KHAC = ["chim", "noi", "xuyen-sang"] as const;
export type KieuKhac = (typeof KIEU_KHAC)[number];

export const BANG_MAU = ["dem", "son", "nga"] as const;
export type BangMau = (typeof BANG_MAU)[number];

export const CHAT_LIEU = ["then", "son", "nga", "go"] as const;
export type ChatLieu = (typeof CHAT_LIEU)[number];

export const PHONG_KHAC = ["lon", "nho"] as const;
export type PhongKhac = (typeof PHONG_KHAC)[number];

/** that: ảnh món thật. xem-thu: hình dựng trên máy. tam: ảnh mượn, chỉ dùng cho món demo. */
export const anhSchema = z.object({
  tep: z.string().min(1),
  ta: z.string().min(12, "Lời tả ảnh quá ngắn"),
  loai: z.enum(["that", "xem-thu", "tam"]),
  viTri: z.string().optional(),
});
export type AnhMon = z.infer<typeof anhSchema>;

/** Hai ảnh chụp cùng một chỗ đặt máy, và vị trí chụp đèn trong ảnh tính bằng điểm ảnh của ảnh gốc. */
const canhDenSchema = z.object({
  bat: z.string().min(1),
  tat: z.string().min(1),
  ta: z.string().min(12),
  tamX: z.number().positive(),
  tamY: z.number().positive(),
  banKinh: z.number().positive(),
  /** Mặt trụ nhìn chếch từ trên xuống thì chữ cong xuống bấy nhiêu lần bán kính. */
  doCong: z.number().min(0).max(1),
});

const seoSchema = z.object({
  tieuDe: z.string().min(10).max(70),
  moTa: z.string().min(60).max(170),
});

export const monSchema = z
  .object({
    slug,
    ma: z.string().regex(/^P3-\d{2,3}$/, "Mã món có dạng P3-01"),
    ten: z.string().min(2),
    cauTa: z.string().min(20),
    moTa: z.array(z.string().min(40)).min(1),
    deLamGi: z.string().min(20),
    cachLam: z.string().min(20),
    luuY: z.array(z.string().min(8)).min(1),
    seo: seoSchema,
    slugCu: z.array(slug).default([]),
    capNhat: ngay,
    dip: z.array(slug).min(1),
    trangThai: z.enum(["nhan-dat", "sap-co"]),
    gia: z.number().int().positive(),
    giaTu: z.boolean().default(false),
    kieu: z.array(z.object({ id: z.enum(KIEU_KHAC), cong: z.number().int().nonnegative().default(0) })).min(1),
    mau: z.array(slug).min(1),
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
        canh: z.object({ doc: canhDenSchema, ngang: canhDenSchema }).optional(),
      })
      .optional(),
    coDien: z.boolean().default(false),
    hopQuy: z.object({ so: z.string().min(3), noiCap: z.string().min(3), hetHan: ngay }).optional(),
    quyenThietKe: z.enum(["tu-ve", "giay-phep-ban"]),
    ngayInThu: ngay.optional(),
    demo: z.boolean().default(false),
  })
  .superRefine((m, ctx) => {
    const loi = (path: string, message: string) =>
      ctx.addIssue({ code: "custom", path: [path], message: `${m.slug}: ${message}` });
    if (m.soNgay[0] > m.soNgay[1]) loi("soNgay", "số ngày làm bị ngược");
    if (m.coDien && m.trangThai === "nhan-dat" && !m.hopQuy)
      loi("hopQuy", "món có điện chưa có giấy hợp quy thì chưa được nhận đặt (kế hoạch mục 8.1)");
    if (m.coDien !== Boolean(m.den)) loi("den", "món có điện phải ghi nguồn và công suất, món khác thì không");
    if (!m.demo) {
      if (!m.anh.some((a) => a.loai === "that")) loi("anh", "món thật phải có ảnh món thật");
      if (m.anh.some((a) => a.loai === "tam")) loi("anh", "còn ảnh mượn, phải thay bằng ảnh món thật");
      if (m.den && !m.den.canh) loi("den", "đèn phải có ảnh lúc tắt và lúc bật");
      if (!m.ngayInThu) loi("ngayInThu", "chưa ghi ngày in thử");
    }
  });
export type Mon = z.infer<typeof monSchema>;

export const dipSchema = z
  .object({
    slug,
    ten: z.string().min(2),
    tieuDe: z.string().min(4),
    cauTa: z.string().min(8),
    moDau: z.array(z.string().min(40)).min(1),
    goiY: z.array(z.object({ de: z.string().min(3), ta: z.string().min(20) })).default([]),
    seo: seoSchema,
    slugCu: z.array(slug).default([]),
    capNhat: ngay,
    bangMau: z.enum(BANG_MAU).default("dem"),
    anhBia: anhSchema,
    /** Món muốn đứng đầu trang dịp, theo thứ tự. Món khác xếp sau. */
    monDau: z.array(slug).default([]),
    ngayLe: ngay.optional(),
    moTu: ngay.optional(),
    hanDat: ngay.optional(),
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
  id: slug,
  ten: z.string().min(2),
  hex: z.string().regex(/^#[0-9a-f]{6}$/),
  chat: z.enum(CHAT_LIEU),
  conHang: z.boolean().default(true),
});
export type MauNhua = z.infer<typeof mauNhuaSchema>;

export const dieuKhoanSchema = z.object({
  baoLoiNgay: z.number().int().positive(),
  datCocPhanTram: z.number().int().min(0).max(100),
  suaHinhLan: z.number().int().positive(),
  giaoHangNgay: z.tuple([z.number().int(), z.number().int()]),
});
export type DieuKhoan = z.infer<typeof dieuKhoanSchema>;

export const hoiDapSchema = z.object({ hoi: z.string().min(8).endsWith("?"), dap: z.string().min(20) });
export type HoiDap = z.infer<typeof hoiDapSchema>;

/** Thông số ảnh đã thu nhỏ, do scripts/anh.ts ghi ra. */
export const thongSoAnhSchema = z.object({
  ma: z.string(),
  rong: z.number().int().positive(),
  cao: z.number().int().positive(),
  co: z.array(z.number().int().positive()).min(1),
  nen: z.string().regex(/^#[0-9a-f]{6}$/),
});
export type ThongSoAnh = z.infer<typeof thongSoAnhSchema>;

/** Ảnh sẵn sàng để hiện: lời tả đi kèm thông số. */
export type AnhDayDu = Pick<AnhMon, "tep" | "ta" | "loai" | "viTri"> & ThongSoAnh;
export type CanhDen = Omit<z.infer<typeof canhDenSchema>, "bat" | "tat"> & { bat: AnhDayDu; tat: AnhDayDu };

export type MonDayDu = Omit<Mon, "mau" | "anh" | "den"> & {
  mau: MauNhua[];
  anh: AnhDayDu[];
  den?: { nguon: string; congSuatToiDaW: number; canh?: { doc: CanhDen; ngang: CanhDen } };
};
export type DipDayDu = Omit<Dip, "anhBia"> & { anhBia: AnhDayDu; soMon: number };
