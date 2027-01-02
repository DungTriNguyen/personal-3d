import type { CoBanDich } from "@/domain/noi-dung";
import { soatDip, soatMon, type Loi } from "@/domain/soat";

/** Soát một mục tốn vài phần nghìn giây mà danh sách có vài chục món, nên nhớ kết quả theo từng bản. */
const nho = (soat: (x: CoBanDich) => Loi[]) => {
  const daSoat = new WeakMap<object, Loi[]>();
  return (x: CoBanDich): Loi[] => {
    let l = daSoat.get(x);
    if (!l) daSoat.set(x, (l = soat(x)));
    return l;
  };
};
export const loiMon = nho(soatMon);
export const loiDip = nho(soatDip);
