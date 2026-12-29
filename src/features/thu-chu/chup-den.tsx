"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { CanhDen } from "@/domain/mon";
import { useManHinh } from "@/shared/lib/dung-trinh-duyet";
import { Anh, boAnh } from "@/shared/ui/anh";
import { choDatChu, veDen, type KieuChuDen } from "./ve-den";

type Props = {
  /** Ảnh đứng cho điện thoại. */
  doc: CanhDen;
  /** Ảnh ngang cho màn rộng. Không có thì mọi màn dùng ảnh đứng. */
  ngang?: CanhDen;
  chu: string;
  kieu: KieuChuDen;
  tat: boolean;
  uuTien?: boolean;
  sizes: string;
};

const MAN_RONG = "(min-width: 768px)";
const SIZES_NGANG = "max(100vw, 1490px)";

const bienCanh = (c: CanhDen, duoi: string) => ({
  [`--tl${duoi}`]: c.bat.rong / c.bat.cao,
  [`--cx${duoi}`]: c.tamX / c.bat.rong,
  [`--cy${duoi}`]: c.tamY / c.bat.cao,
});

/** Đèn thật với chữ của khách trên chụp. Ảnh lúc tắt tải sau, không giành mạng với ảnh đầu trang. */
export function ChupDen({ doc, ngang, chu, kieu, tat, uuTien, sizes }: Props) {
  const rong = useManHinh(MAN_RONG);
  const canh = rong && ngang ? ngang : doc;
  const cv = useRef<HTMLCanvasElement>(null);
  const [taiTat, datTaiTat] = useState(false);
  /** Khung chữ còn trống thì ẩn hẳn, không thì lúc đổi sang ảnh ngang bị tính là xê dịch bố cục. */
  const [daVe, datDaVe] = useState(false);

  useEffect(() => {
    let con = true;
    void import("./do-chu")
      .then((m) => m.doiPhong())
      .then(() => {
        if (!con || !cv.current) return;
        veDen(cv.current, canh, chu, kieu);
        datDaVe(true);
      });
    return () => {
      con = false;
    };
  }, [canh, chu, kieu]);

  useEffect(() => {
    const hen = setTimeout(() => datTaiTat(true), 2500);
    return () => clearTimeout(hen);
  }, []);

  const nguon = (c: "bat" | "tat") =>
    ngang && (
      <>
        <source media={MAN_RONG} type="image/avif" srcSet={boAnh(ngang[c], "avif")} sizes={SIZES_NGANG} />
        <source media={MAN_RONG} type="image/webp" srcSet={boAnh(ngang[c], "webp")} sizes={SIZES_NGANG} />
      </>
    );

  return (
    <div
      className={`phong-den ${ngang ? "phong-den-ngang" : ""}`}
      data-kieu={kieu}
      data-tat={tat}
      style={{ ...bienCanh(doc, "-doc"), ...(ngang && bienCanh(ngang, "-ngang")) } as CSSProperties}
    >
      <Anh anh={doc.bat} sizes={sizes} uuTien={uuTien} nguon={nguon("bat")} />
      {(taiTat || tat) && (
        <span className="den-tat">
          <Anh anh={doc.tat} sizes={sizes} trangTri nguon={nguon("tat")} />
        </span>
      )}
      <canvas ref={cv} hidden={!daVe} aria-hidden="true" style={choDatChu(canh)} />
    </div>
  );
}
