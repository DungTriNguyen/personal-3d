import type { NgonNgu } from "@/domain/ngon-ngu";
import { thuongHieu } from "./brand";

/**
 * Các trang thông tin: tên trên menu và phần SEO. Thực đơn, chân trang, sitemap cùng đọc ở đây.
 * Sửa nội dung trang nào thì sửa capNhat của trang đó, vì sitemap báo ngày này cho Google.
 * camKet: trang có nêu điều khoản của shop, chỉ lên Google khi chủ shop đã chốt dieu-khoan.json.
 */
export const trangThongTin = {
  "cach-dat": {
    ten: "Cách đặt",
    camKet: true,
    seo: {
      tieuDe: "Cách đặt đồ in 3D khắc tên",
      moTa: "Từ lúc nhắn shop tới lúc nhận món khắc tên: các bước, số ngày làm từng món, hạn đặt cho Tết, Valentine, 8/3 và những gì cần gửi shop.",
    },
    anhChiaSe: "cach-dat",
    capNhat: "2026-12-29",
  },
  "lam-rieng": {
    ten: "Làm riêng",
    camKet: false,
    seo: {
      tieuDe: "Làm riêng món khắc tên chưa có trên web",
      moTa: "Món khắc tên bạn cần chưa có trên web thì gửi ảnh, hình phác tay hoặc tệp STL. Shop dựng hình, báo giá, gửi hình duyệt rồi mới in. Nhận từ một cái.",
    },
    anhChiaSe: "lam-rieng",
    capNhat: "2027-01-01",
  },
  "hoi-dap": {
    ten: "Hỏi đáp",
    camKet: true,
    seo: {
      tieuDe: "Hỏi đáp khi đặt đồ in 3D khắc tên",
      moTa: "Tên có dấu in được không, bao lâu thì xong, nhựa PLA và PETG khác nhau chỗ nào, món bị lỗi thì sao. Câu trả lời ngắn, nói thẳng cả điểm yếu.",
    },
    anhChiaSe: "cach-dat",
    capNhat: "2026-12-29",
  },
  "lien-he": {
    ten: "Liên hệ",
    camKet: false,
    seo: {
      tieuDe: "Liên hệ đặt món khắc tên",
      moTa: "Nhắn shop qua Zalo, Messenger, Instagram hoặc Telegram để hỏi món, đặt nhiều cái, làm riêng hoặc báo lỗi. Có sẵn mẫu tin cho từng việc.",
    },
    anhChiaSe: "trang-chu",
    capNhat: "2027-01-01",
  },
  "ve-chung-toi": {
    ten: "Về chúng tôi",
    camKet: false,
    seo: {
      tieuDe: "Về chúng tôi, nơi làm đồ in 3D khắc tên",
      moTa: `${thuongHieu.ten} làm đồ in 3D có tên người nhận. Chữ được dựng vào món rồi in cùng lúc, mẫu có ghi tác giả, giá ghi sẵn, bạn xem hình đồng ý rồi shop mới in.`,
    },
    anhChiaSe: "trang-chu",
    capNhat: "2027-01-01",
  },
  "nguon-mau": {
    ten: "Nguồn mẫu và ảnh",
    camKet: false,
    seo: {
      tieuDe: "Nguồn mẫu 3D và ảnh trên web",
      moTa: "Tên tác giả, link gốc và giấy phép của từng mẫu in 3D shop dùng để khắc tên, cùng người chụp các ảnh trên web. Tác giả cần sửa gì thì nhắn shop.",
    },
    anhChiaSe: "trang-chu",
    capNhat: "2026-12-29",
  },
} as const;

type ChuTrangTin = Record<keyof typeof trangThongTin, { ten: string; seo: { tieuDe: string; moTa: string } }>;

const tiengAnh: ChuTrangTin = {
  "cach-dat": {
    ten: "How to order",
    seo: {
      tieuDe: "How to order a personalised 3D print",
      moTa: "From first message to delivery: the steps, how many days each item takes, order cutoffs for Tet, Valentine's and 8 March, and what to send us.",
    },
  },
  "lam-rieng": {
    ten: "Custom orders",
    seo: {
      tieuDe: "Ask for a personalised item we do not list",
      moTa: "Need a name on something we do not list? Send a photo, a sketch or an STL file. We model it, quote a price and print after you approve.",
    },
  },
  "hoi-dap": {
    ten: "FAQ",
    seo: {
      tieuDe: "FAQ about personalised 3D prints",
      moTa: "Can you print Vietnamese accents, how long does it take, how do PLA and PETG differ, what if it breaks. Short answers, including the weak points.",
    },
  },
  "lien-he": {
    ten: "Contact",
    seo: {
      tieuDe: "Contact us to order a personalised item",
      moTa: "Message us on Zalo, Messenger, Instagram or Telegram about an item, a larger order, a custom piece or a problem. We have a message ready for each.",
    },
  },
  "ve-chung-toi": {
    ten: "About us",
    seo: {
      tieuDe: "About us and how we print names",
      moTa: `${thuongHieu.ten} makes 3D printed gifts with a name on them. Letters are built into each piece, designers are credited, prices are listed, and you approve first.`,
    },
  },
  "nguon-mau": {
    ten: "Design and photo credits",
    seo: {
      tieuDe: "Credits for 3D designs and photos",
      moTa: "Designer, original link and licence for every 3D design we add names to, plus the photographers behind other pictures. Designers can ask for changes.",
    },
  },
};

/** Tên và phần SEO của một trang theo ngôn ngữ. */
export const chuTrangTin = (trang: TrangThongTin, nn: NgonNgu): ChuTrangTin[TrangThongTin] =>
  nn === "en" ? tiengAnh[trang] : trangThongTin[trang];

export type TrangThongTin = keyof typeof trangThongTin;
export const DS_TRANG = Object.keys(trangThongTin) as TrangThongTin[];
/** Thứ tự trên thực đơn và chân trang. Trang ghi công có link riêng ở cuối chân trang. */
export const TRANG_MENU = DS_TRANG.filter((t) => t !== "nguon-mau");
