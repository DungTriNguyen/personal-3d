import Link from "next/link";
import { hienGia, hienSoNgay } from "@/domain/gia";
import { getKho } from "@/data";
import { LichDip } from "@/features/chu-de";
import { chuTrang } from "@/shared/config/chu-trang";
import { buocTrang, seoTrang } from "@/shared/lib/seo-trang";
import { KhungDoc, MucDoc, YDoc } from "@/shared/ui/khung-doc";

export const generateMetadata = () => seoTrang("cach-dat", getKho());

export default async function TrangCachDat() {
  const kho = getKho();
  const [mon, dip, khoan, chinhSach] = await Promise.all([
    kho.dsMon(),
    kho.dsDip(),
    kho.dieuKhoan(),
    kho.dsChinhSach(),
  ]);
  const t = chuTrang.cachDat;
  const giao = hienSoNgay(khoan.giaoHangNgay);
  const [cotMon, cotNgay, cotGia] = t.ngayCot;
  const lk = "inline-flex min-h-11 items-center underline underline-offset-4";

  return (
    <KhungDoc buoc={buocTrang("cach-dat")} tieuDe={t.tieuDe} moDau={t.moDau}>
      <MucDoc de={t.buocDe}>
        <ol className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
          {t.buoc(khoan.datCocPhanTram, khoan.suaHinhLan, giao).map((b, i) => (
            <li key={b.de} className="grid grid-cols-[2.2rem_1fr]">
              <span className="font-d text-[1.9rem] leading-none text-diem" aria-hidden="true">
                {i + 1}
              </span>
              <div>
                <h3 className="text-[1.35rem]">{b.de}</h3>
                <p className="mt-1.5 text-phu">{b.ta}</p>
              </div>
            </li>
          ))}
        </ol>
      </MucDoc>
      <MucDoc de={t.guiDe}>
        <YDoc ds={t.gui} />
      </MucDoc>
      <MucDoc de={t.ngayDe} ta={t.ngayTa(giao)}>
        <table className="bang-nhua w-full border-collapse">
          <thead>
            <tr>
              {t.ngayCot.map((c) => (
                <th key={c} scope="col">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {mon
              .filter((m) => m.trangThai === "nhan-dat")
              .map((m) => (
                <tr key={m.slug}>
                  <th scope="row" data-cot={cotMon}>
                    <Link href={`/mon/${m.slug}`} className={lk}>
                      {m.ten}
                    </Link>
                  </th>
                  <td data-cot={cotNgay}>{hienSoNgay(m.soNgay)}</td>
                  <td data-cot={cotGia} className="tabular-nums">
                    {hienGia(m)}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </MucDoc>
      <MucDoc de={t.hanDe} ta={t.hanTa}>
        <ul>
          {dip
            .filter((d) => d.hanDat)
            .map((d) => (
              <li key={d.slug} className="border-t border-ke last:border-b">
                <Link
                  href={`/chu-de/${d.slug}`}
                  className="flex min-h-14 flex-wrap items-baseline justify-between gap-x-6 py-3.5"
                >
                  <span className="font-d text-[1.45rem] leading-tight">{d.ten}</span>
                  <span className="text-phu">
                    <LichDip lich={d} cauTa={d.cauTa} />
                  </span>
                </Link>
              </li>
            ))}
        </ul>
      </MucDoc>
      <MucDoc de={t.themDe}>
        <ul className="flex flex-wrap gap-x-8">
          {chinhSach.map((c) => (
            <li key={c.slug}>
              <Link href={`/chinh-sach/${c.slug}`} className={lk}>
                {c.ten}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/mon" className="nut nut-son justify-self-start max-sm:w-full">
          {t.nut}
        </Link>
      </MucDoc>
    </KhungDoc>
  );
}
