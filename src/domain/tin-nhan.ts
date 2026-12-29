import { chuanHoa } from "./chu-khac";
import { dinhDangTien, tamTinh, type LuaChon } from "./gia";
import { ngayDu } from "./lich";
import { maDoiChieu } from "./ma-doi-chieu";
import type { KieuKhac } from "./mon";

export const TEN_KIEU: Record<KieuKhac, string> = { chim: "Khắc chìm", noi: "Khắc nổi", "xuyen-sang": "Xuyên sáng" };

type MonGon = { ma: string; ten: string; gia: number; giaTu: boolean; kieu: { id: KieuKhac; cong: number }[] };

/** Lời nhắn web soạn sẵn cho khách. Zalo không điền sẵn được nên khách sẽ dán vào. */
export function soanTinDat(mon: MonGon, tenMau: string, chon: LuaChon, link: string): string {
  const chu = chuanHoa(chon.chu);
  return [
    "Chào shop, mình muốn đặt:",
    `${mon.ten} (${mon.ma})`,
    chu ? `Chữ cần khắc: ${chu}` : "Chữ cần khắc: mình gửi sau",
    `Kiểu: ${TEN_KIEU[chon.kieu]}. Màu: ${tenMau}. Số lượng: ${chon.soLuong}`,
    `Tạm tính: ${mon.giaTu ? "từ " : ""}${dinhDangTien(tamTinh(mon, chon))}`,
    `Mã đối chiếu: ${maDoiChieu(mon.ma, chon)}`,
    `Xem lại: ${link}`,
    "",
    "Nhờ shop gửi hình duyệt trước khi in.",
  ].join("\n");
}

export function soanTinHoi(mon: { ma: string; ten: string }): string {
  return `Chào shop, khi nào ${mon.ten} (${mon.ma}) nhận đặt thì báo mình nhé.`;
}

export const TIN_CHUNG = "Chào shop, mình muốn hỏi về ";

/** Việc hay nhắn nhất, để khách khỏi nghĩ mở lời ra sao. */
export const TIN_NHIEU =
  "Chào shop, mình muốn đặt nhiều món giống nhau.\nMón: \nSố lượng: \nChữ trên từng món: \nCần trước ngày: ";
export const TIN_LOI =
  "Chào shop, món mình nhận bị lỗi.\nMã đối chiếu: \nNgày nhận: \nLỗi ở chỗ: \n\nMình gửi ảnh bên dưới.";

export const CO_SAN = ["anh", "phac-tay", "tep-3d", "chua-co"] as const;
export type CoSan = (typeof CO_SAN)[number];
export type YeuCauRieng = {
  mon: string;
  chu: string;
  co: string;
  soLuong: string;
  ngay: string;
  /** null là khách chưa chọn, khi đó lời nhắn không nhắc tới ảnh. */
  coSan: CoSan | null;
};

const CUOI_THEO_COSAN: Record<CoSan, string> = {
  anh: "Mình gửi ảnh mẫu bên dưới.",
  "phac-tay": "Mình gửi hình phác tay bên dưới.",
  "tep-3d": "Mình gửi tệp 3D bên dưới.",
  "chua-co": "Mình chưa có hình, nhờ shop gợi ý.",
};

/** Ô nào khách bỏ trống thì không ghi dòng đó, để lời nhắn không thành tờ khai. */
export function soanTinRieng(y: YeuCauRieng): string {
  const dong: [string, string][] = [
    ["Món", y.mon.trim()],
    ["Chữ cần khắc", chuanHoa(y.chu)],
    ["Cỡ chừng", y.co.trim()],
    ["Số lượng", y.soLuong.trim()],
    ["Cần trước ngày", /^\d{4}-\d{2}-\d{2}$/.test(y.ngay) ? ngayDu(y.ngay) : ""],
  ];
  return [
    "Chào shop, mình muốn làm riêng một món.",
    ...dong.filter(([, x]) => x).map(([ten, x]) => `${ten}: ${x}`),
    ...(y.coSan ? ["", CUOI_THEO_COSAN[y.coSan]] : []),
  ].join("\n");
}
