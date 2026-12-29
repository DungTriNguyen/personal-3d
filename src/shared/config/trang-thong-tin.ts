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
      tieuDe: "In 3D theo yêu cầu, có khắc tên",
      moTa: "In 3D theo yêu cầu từ ảnh, hình phác tay hoặc tệp STL. Shop dựng hình, báo giá, gửi hình duyệt rồi mới in. Nhận từ một cái, khắc tên có dấu.",
    },
    anhChiaSe: "lam-rieng",
    capNhat: "2026-12-29",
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
    capNhat: "2026-12-29",
  },
} as const;

export type TrangThongTin = keyof typeof trangThongTin;
/** Thứ tự trên thực đơn và chân trang. */
export const DS_TRANG = Object.keys(trangThongTin) as TrangThongTin[];
