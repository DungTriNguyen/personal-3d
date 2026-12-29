/** Giao diện sáng hay tối, nhớ trên máy khách. Chưa chọn thì dùng bản tối, là bảng màu gốc của thương hiệu. */
export type GiaoDien = "toi" | "sang";

const KHOA = "p3-giao-dien";

/** Chạy trong <head> trước khi trang hiện ra, để người chọn giao diện sáng không thấy nháy màu tối. */
export const MA_DAT_GIAO_DIEN = `try{if(localStorage.getItem("${KHOA}")==="sang")document.documentElement.dataset.giaoDien="sang"}catch{}`;

export const docGiaoDien = (): GiaoDien => (document.documentElement.dataset.giaoDien === "sang" ? "sang" : "toi");

function hienGiaoDien(gd: GiaoDien) {
  if (gd === "sang") document.documentElement.dataset.giaoDien = "sang";
  else delete document.documentElement.dataset.giaoDien;
}

export function datGiaoDien(gd: GiaoDien) {
  hienGiaoDien(gd);
  try {
    localStorage.setItem(KHOA, gd);
  } catch {
    // Trình duyệt chặn lưu thì vẫn đổi được cho lần xem này.
  }
}

/** Báo khi giao diện đổi, kể cả khi khách đổi ở một thẻ khác của trình duyệt. */
export function theoDoiGiaoDien(bao: () => void) {
  const nhin = new MutationObserver(bao);
  nhin.observe(document.documentElement, { attributeFilter: ["data-giao-dien"] });
  const theKhac = (e: StorageEvent) => e.key === KHOA && hienGiaoDien(e.newValue === "sang" ? "sang" : "toi");
  addEventListener("storage", theKhac);
  return () => {
    nhin.disconnect();
    removeEventListener("storage", theKhac);
  };
}
