import type { CanhDen } from "@/domain/mon";
import { chuanHoa } from "@/domain/chu-khac";
import { phongKhac } from "@/shared/config/brand";
import { phongCanvas } from "./do-chu";

export type KieuChuDen = "sam" | "sang";

/** Màu chữ khi nhân lên ảnh (sẫm) hoặc chiếu lên ảnh (sáng). Đo từ ảnh đèn thật, không phải màu thương hiệu. */
const MAU: Record<KieuChuDen, string> = { sam: "#93541d", sang: "#ffe2a6" };

/** Vẽ chữ rồi bẻ quanh mặt trụ của chụp đèn: mỗi cột điểm ảnh lấy từ một góc quay của mặt trụ. */
export function veDen(cv: HTMLCanvasElement, canh: CanhDen, chuGoc: string, kieu: KieuChuDen): void {
  const R = canh.banKinh;
  const W = Math.round(R * 2);
  const H = Math.round(R * 1.5);
  cv.width = W;
  cv.height = H;
  const g = cv.getContext("2d");
  const chu = chuanHoa(chuGoc);
  if (!g || !chu) return;

  const phang = document.createElement("canvas");
  phang.width = Math.ceil(R * 3.2);
  phang.height = H;
  const c = phang.getContext("2d");
  if (!c) return;
  let co = R * 0.74;
  c.font = phongCanvas("lon", co);
  const rong = c.measureText(chu).width;
  if (rong > R * 1.84) co *= (R * 1.84) / rong;
  c.font = phongCanvas("lon", co);
  c.textAlign = "center";
  c.textBaseline = "alphabetic";
  c.lineJoin = "round";
  c.fillStyle = c.strokeStyle = c.shadowColor = MAU[kieu];
  c.lineWidth = co * phongKhac.lon.themNet;
  c.shadowBlur = co * 0.03;
  const y = H / 2 + co * 0.27;
  c.strokeText(chu, phang.width / 2, y);
  c.shadowBlur = 0;
  c.fillText(chu, phang.width / 2, y);

  for (let x = 0; x < W; x++) {
    const u = (x + 0.5 - R) / R;
    if (Math.abs(u) > 0.985) continue;
    const goc = Math.asin(u);
    const cong = -R * canh.doCong * (1 - Math.cos(goc));
    g.drawImage(phang, phang.width / 2 + goc * R, 0, 1 / Math.cos(goc), H, x, cong, 1, H);
  }
}

/** Vị trí canvas trên ảnh, tính theo phần trăm nên ảnh to nhỏ thế nào chữ cũng nằm đúng chỗ. */
export function choDatChu(canh: CanhDen): { left: string; top: string; width: string; height: string } {
  const { banKinh: R, tamX, tamY, bat } = canh;
  const pt = (n: number) => `${(n * 100).toFixed(3)}%`;
  return {
    left: pt((tamX - R) / bat.rong),
    top: pt((tamY - R * 0.75) / bat.cao),
    width: pt((R * 2) / bat.rong),
    height: pt((R * 1.5) / bat.cao),
  };
}
