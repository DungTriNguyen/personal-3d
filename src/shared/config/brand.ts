import brand from "@brand/brand.json";

/** Nơi duy nhất trong code đọc brand/brand.json. Đổi thương hiệu thì sửa ở brand/, không sửa từng trang. */
export const thuongHieu = {
  ten: brand.name,
  cauHieu: brand.tagline,
  /** Vì sao có tên này, hiện ở trang về chúng tôi. Đổi tên thì viết lại trong brand.json. */
  chuyen: brand.story,
  /** Tên là chữ thường gặp nên tiêu đề trang chủ và ảnh chia sẻ luôn ghi kèm ngành hàng. */
  nganhHang: { vi: "đèn và đồ in 3D khắc tên", en: "personalised 3D printed lamps and gifts" },
} as const;

/** Màu thanh trình duyệt trên điện thoại, bằng nền của giao diện đang dùng. */
export const mauTrinhDuyet = { toi: brand.themes.toi.tokens.nen, sang: brand.themes.sang.tokens.nen } as const;

const { large, small } = brand.fonts.engraving;

/** Phông dùng để khắc: nét dày thêm bao nhiêu và chữ hoa thấp nhất bao nhiêu mm thì còn in được. */
export const phongKhac = {
  lon: { bien: "--f-d", dam: large.weight, themNet: large.addStrokeEm, hoaMm: large.minCapHeightMm },
  nho: { bien: "--f-b", dam: small.weight, themNet: small.addStrokeEm, hoaMm: small.minCapHeightMm },
} as const;
