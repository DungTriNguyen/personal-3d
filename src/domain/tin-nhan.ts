import { chuanHoa } from "./chu-khac";
import { dinhDangTien, tamTinh, type LuaChon } from "./gia";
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
export const TIN_LAM_RIENG =
  "Chào shop, mình muốn làm riêng một món.\nMón: \nChữ cần khắc: \nCỡ chừng: \nCần trước ngày: \n\nMình gửi ảnh mẫu bên dưới.";
