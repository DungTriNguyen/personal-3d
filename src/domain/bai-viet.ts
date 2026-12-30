import { z } from "zod";
import { anhSchema, ngaySchema, seoSchema, slugSchema, type AnhDayDu, type MonDayDu } from "./mon";
import type { DieuKhoan } from "./dieu-khoan";
import { DAI_TOI_DA, kyTuKhongKhacDuoc } from "./chu-khac";
import { hienSoNgay } from "./gia";
import type { NgonNgu } from "./ngon-ngu";

/** Trang chữ: chính sách và bài gợi ý. Cả hai chia thành mục, mỗi mục có tiêu đề, đoạn, ý và món đi kèm. */
const mucSchema = z.object({
  de: z.string().min(3),
  doan: z.array(z.string().min(30)).default([]),
  y: z.array(z.string().min(8)).default([]),
  mon: z.array(slugSchema).default([]),
  /** Link sang trang khác của web, đặt cuối mục. */
  dan: z.object({ ten: z.string().min(4), duong: z.string().startsWith("/") }).optional(),
  /** Mục nói về một tầm tiền thì mọi món trong mục phải đúng tầm đó, giá đổi mà quên sửa bài là build dừng. */
  gia: z.tuple([z.number().int().nonnegative(), z.number().int().positive()]).optional(),
});

const khungBai = {
  slug: slugSchema,
  slugCu: z.array(slugSchema).default([]),
  ten: z.string().min(4),
  tieuDe: z.string().min(8),
  moDau: z.string().min(60),
  seo: seoSchema,
  capNhat: ngaySchema,
  muc: z.array(mucSchema).min(1),
};

export const chinhSachSchema = z.object(khungBai);
export type ChinhSach = z.infer<typeof chinhSachSchema>;

const cauKhac = z
  .string()
  .min(4)
  .max(DAI_TOI_DA)
  .refine((c) => kyTuKhongKhacDuoc(c).length === 0, "Câu có ký tự không khắc được");

export const baiSchema = z.object({
  ...khungBai,
  dang: ngaySchema,
  /** Trang dịp nào dẫn tới bài này. */
  dip: slugSchema,
  anhBia: anhSchema,
  /** Câu để khách chọn rồi khắc thử lên món. */
  khac: z
    .object({
      mon: z.array(slugSchema).min(1),
      nhom: z.array(z.object({ ten: z.string(), cau: z.array(cauKhac).min(2) })),
    })
    .optional(),
  thiep: z.array(z.string().min(20)).default([]),
});
export type Bai = z.infer<typeof baiSchema>;

export type MucDayDu = Omit<z.infer<typeof mucSchema>, "mon"> & { mon: MonDayDu[] };
export type ChinhSachDayDu = Omit<ChinhSach, "muc"> & { muc: MucDayDu[] };
export type BaiDayDu = Omit<Bai, "muc" | "anhBia" | "khac"> & {
  muc: MucDayDu[];
  anhBia: AnhDayDu;
  khac?: { mon: MonDayDu[]; nhom: { ten: string; cau: string[] }[] };
};

/** Con số chính sách chỉ nằm ở dieu-khoan.json. Trong bài viết {baoLoiNgay}, web tự điền. */
export function dienSo(chu: string, k: DieuKhoan, nn: NgonNgu): string {
  const so: Record<string, string> = {
    baoLoiNgay: String(k.baoLoiNgay),
    baoHanhNgay: String(k.baoHanhNgay),
    traLoiGio: String(k.traLoiGio),
    hoanTienNgay: String(k.hoanTienNgay),
    datCocPhanTram: String(k.datCocPhanTram),
    suaHinhLan: String(k.suaHinhLan),
    giaoHangNgay: hienSoNgay(k.giaoHangNgay, nn),
  };
  return chu.replace(/\{(\w+)\}/g, (_, ten: string) => {
    const x = so[ten];
    if (x === undefined) throw new Error(`Không có con số {${ten}} trong dieu-khoan.json`);
    return x;
  });
}
