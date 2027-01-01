import type { AnhTai } from "./goi-api";

/** Bằng cỡ lớn nhất mà scripts/anh.ts tạo ra, gửi to hơn cũng không dùng tới. */
const RONG_TOI_DA = 2600;
/** Dưới mức kho nhận (worker/kho-noi-dung.ts) một chút. */
const NANG_TOI_DA = 1_800_000;
/** Nhỏ hơn chừng này thì lên màn hình lớn bị mờ. */
export const RONG_NEN_CO = 1200;

const ma = () => Array.from(crypto.getRandomValues(new Uint8Array(4)), (b) => (b % 36).toString(36)).join("");

function ve(hinh: ImageBitmap, rong: number, cao: number) {
  const c = document.createElement("canvas");
  [c.width, c.height] = [rong, cao];
  const but = c.getContext("2d")!;
  but.fillStyle = "white";
  but.fillRect(0, 0, rong, cao);
  but.drawImage(hinh, 0, 0, rong, cao);
  return { c, but };
}

/** Thu nhỏ ảnh ngay trên máy người dùng rồi mới gửi. Trình duyệt không mở được tệp thì trả null. */
export async function thuAnh(tep: File, tenDau: string): Promise<{ anh: AnhTai; duLieu: Blob } | null> {
  const hinh = await createImageBitmap(tep, { imageOrientation: "from-image" }).catch(() => null);
  if (!hinh) return null;
  const mau = ve(hinh, 1, 1).but.getImageData(0, 0, 1, 1).data;
  const nen = `#${[...mau.slice(0, 3)].map((n) => n.toString(16).padStart(2, "0")).join("")}`;
  for (let to = Math.min(1, RONG_TOI_DA / Math.max(hinh.width, hinh.height)); ; to *= 0.8) {
    const [rong, cao] = [Math.round(hinh.width * to), Math.round(hinh.height * to)];
    const { c } = ve(hinh, rong, cao);
    for (const net of [0.92, 0.85, 0.76]) {
      const duLieu = await new Promise<Blob | null>((xong) => c.toBlob(xong, "image/jpeg", net));
      if (duLieu && duLieu.size <= NANG_TOI_DA) return { anh: { ten: `${tenDau}-${ma()}`, rong, cao, nen }, duLieu };
    }
  }
}
