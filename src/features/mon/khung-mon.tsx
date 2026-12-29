"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { DAI_TOI_DA } from "@/domain/chu-khac";
import { dinhDangTien, ghiGia, kepSoLuong, tamTinh } from "@/domain/gia";
import { linkXem } from "@/domain/lien-ket";
import { maDoiChieu } from "@/domain/ma-doi-chieu";
import { duongTheo } from "@/domain/ngon-ngu";
import { soanTinDat, soanTinHoi } from "@/domain/tin-nhan";
import { NutLuu } from "@/features/danh-sach";
import { moNhanTin } from "@/features/nhan-tin";
import { useVuaMon } from "@/features/thu-chu";
import { canhKhiGo } from "@/shared/lib/canh-khi-go";
import { useChu, useNn } from "@/shared/lib/ngon-ngu";
import { ChonSo } from "@/shared/ui/chon-so";
import { useLuaChon } from "./dung-chon";
import { HinhMon } from "./hinh-mon";
import type { MonGon } from "./mon-gon";

type Props = {
  mon: MonGon;
  /** Các phần máy chủ vẽ sẵn, đặt vào đúng chỗ trong khung. */
  dau: ReactNode;
  anhThat?: ReactNode;
  anhCho?: ReactNode;
  than: ReactNode;
};

/**
 * Khung chính của trang món. Trên điện thoại, khung xem thử nằm ngay trên ô gõ tên
 * nên lúc bàn phím mở vẫn thấy chữ đổi theo. Màn rộng thì chia hai cột.
 */
export function KhungMon({ mon, dau, anhThat, anhCho, than }: Props) {
  const nn = useNn();
  const loi = useChu();
  const { chon, dat } = useLuaChon(mon);
  const kq = useVuaMon(chon.chu, mon.khac);
  const o = useRef<HTMLInputElement>(null);
  const hinh = useRef<HTMLDivElement>(null);
  const nutDat = useRef<HTMLDivElement>(null);
  const [nutKhuat, datNutKhuat] = useState(false);
  const sapCo = mon.trangThai === "sap-co";
  const mau = mon.mau.find((m) => m.id === chon.mau) ?? mon.mau[0]!;
  const tong = ghiGia(tamTinh(mon, chon), mon.giaTu, nn);

  useEffect(() => {
    if (!nutDat.current) return;
    const io = new IntersectionObserver(([e]) => datNutKhuat(!e?.isIntersecting));
    io.observe(nutDat.current);
    return () => io.disconnect();
  }, []);

  const gui = (e?: FormEvent) => {
    e?.preventDefault();
    if (sapCo) return moNhanTin(soanTinHoi(mon, nn));
    if (kq.loi) return o.current?.focus();
    moNhanTin(soanTinDat(mon, mau.ten, chon, location.origin + duongTheo(nn, linkXem(mon.slug, chon)), nn));
  };

  const baoLoi =
    kq.loi?.loai === "ky-tu" ? loi.mon.kyTu(kq.loi.kyTu.join(" ")) : kq.loi?.loai === "qua-dai" ? loi.mon.quaDai : "";
  const ghiChu =
    kq.phong !== mon.khac.phong[0] ? loi.mon.phongNho : chon.chu.trim() ? loi.mon.conCho : loi.mon.chuTrong;

  return (
    <div className="khung-mon">
      <div className="khung-mon-hinh">
        {anhThat && <div className="khung-mon-anh">{anhThat}</div>}
        <div ref={hinh} className="khung-mon-thu">
          <HinhMon mon={mon} chon={chon} phong={kq.phong} anhCho={anhCho} uuTien={!anhThat} />
        </div>
      </div>
      <div className="khung-mon-tin">
        <div className="khung-mon-dau">{dau}</div>
        <form className="khung-mon-chon" onSubmit={gui} noValidate>
          <label className="grid gap-2 text-[.95rem] font-semibold">
            {mon.khac.nhan}
            <input
              ref={o}
              type="text"
              name="ten"
              className="o-nhap min-h-[3.6rem] font-d text-[1.65rem]"
              value={chon.chu}
              maxLength={DAI_TOI_DA}
              placeholder={mon.khac.goiY}
              autoComplete="off"
              spellCheck={false}
              enterKeyHint="done"
              aria-invalid={Boolean(kq.loi)}
              aria-describedby="chu-bao"
              onFocus={(e) => canhKhiGo(e.currentTarget, hinh.current)}
              onChange={(e) => dat({ chu: e.target.value })}
            />
            <span id="chu-bao" role="status" className={`min-h-[3em] font-normal ${kq.loi ? "text-chu" : "text-phu"}`}>
              {baoLoi || ghiChu}
            </span>
          </label>

          {mon.kieu.length > 1 && (
            <fieldset>
              <legend className="mb-2 text-[.95rem] font-semibold">{loi.mon.kieu}</legend>
              <div className="grid grid-cols-2 gap-2">
                {mon.kieu.map((k) => (
                  <label key={k.id} className="o-chon">
                    <input type="radio" name="kieu" checked={chon.kieu === k.id} onChange={() => dat({ kieu: k.id })} />
                    <span>{loi.kieuKhac[k.id].ten}</span>
                    {k.cong > 0 && <small className="text-phu tabular-nums">+{dinhDangTien(k.cong, nn)}</small>}
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {mon.mau.length > 1 ? (
            <fieldset>
              <legend className="mb-2 text-[.95rem] font-semibold">
                {loi.mon.mau}: <span className="font-normal">{mau.ten}</span>
              </legend>
              <div className="flex flex-wrap gap-2">
                {mon.mau.map((m) => (
                  <label key={m.id} className="o-mau">
                    <input type="radio" name="mau" checked={mau.id === m.id} onChange={() => dat({ mau: m.id })} />
                    <i style={{ background: m.hex }} aria-hidden="true" />
                    <span className="sr-only">{m.ten}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          ) : (
            <p className="flex items-center gap-3 text-[.95rem]">
              <i className="hat-mau" style={{ background: mau.hex }} aria-hidden="true" />
              {loi.mon.mau}: {mau.ten.toLowerCase()}
            </p>
          )}

          {!sapCo && (
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <span aria-hidden="true" className="text-[.95rem] font-semibold">
                {loi.mon.soLuong}
              </span>
              <ChonSo nhan={loi.mon.soLuong} so={chon.soLuong} dat={(n) => dat({ soLuong: kepSoLuong(n) })} />
              <p className="sm:ml-auto">
                {loi.mon.tamTinh} <b className="font-semibold tabular-nums">{tong}</b>
              </p>
            </div>
          )}

          <div ref={nutDat}>
            <button type="submit" className="nut nut-son w-full">
              {sapCo ? loi.mon.baoKhiCo : loi.mon.dat}
            </button>
          </div>
          {!sapCo && (
            <p className="text-[.95rem] text-phu">
              {loi.mon.maDoi} <b className="font-semibold tracking-wider text-chu">{maDoiChieu(mon.ma, chon)}</b>.{" "}
              {loi.mon.maDoiTa}
            </p>
          )}
          {!sapCo && <NutLuu muc={{ slug: mon.slug, chon }} khoa={Boolean(kq.loi)} />}
        </form>
        <div className="khung-mon-than">{than}</div>
      </div>

      <div className="thanh-day" data-hien={nutKhuat} inert={!nutKhuat}>
        <p className="grid min-w-0 flex-1 leading-snug">
          <b className="truncate font-semibold">{mon.ten}</b>
          <span className="text-[.95rem] text-phu tabular-nums">{sapCo ? loi.chung.sapCo : tong}</span>
        </p>
        <button type="button" className="nut nut-son" onClick={() => gui()}>
          {loi.chung.nhanShop}
        </button>
      </div>
    </div>
  );
}
