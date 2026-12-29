import Link from "next/link";
import { TIN_LAM_RIENG } from "@/domain/tin-nhan";
import { trangChungLenGoogle } from "@/domain/len-google";
import { getKho } from "@/data";
import { NutNhan } from "@/features/nhan-tin";
import { TheMon } from "@/features/mon";
import { BaKieu, CanhDen, ChoDip } from "@/features/trang-chu";
import { chu } from "@/shared/config/chu-giao-dien";
import { thuongHieu } from "@/shared/config/brand";
import { JsonLd } from "@/shared/lib/json-ld";
import { pageMetadata, shopLd, webLd } from "@/shared/lib/seo";
import { Anh } from "@/shared/ui/anh";
import { HoiDap } from "@/shared/ui/hoi-dap";

const DEN_DAU_TRANG = "den-chup-gan";
const MON_DAU_TRANG = "bang-ten-de-ban";
/** Món lên trang chủ, ảnh rộng ở ô đầu và ô cuối. */
const TRANH = [
  "hop-khac-ten",
  "binh-hoa-khac-loi-nhan",
  "khoi-ten-de-ban",
  "moc-khoa-ten",
  "chen-nen-khac-ten",
  "bang-ten-de-ban",
  "chu-phuc-khac-ten",
];

export async function generateMetadata() {
  return pageMetadata({
    duong: "/",
    tieuDe: `${thuongHieu.ten}, ${thuongHieu.nganhHang}`,
    moTa: "Bảng tên, hộp, bình hoa, móc khóa và đèn in 3D khắc tên theo yêu cầu. Gõ tên là thấy ngay trên món, nhắn shop qua Zalo hoặc Messenger, đặt từ một cái.",
    anhChiaSe: "trang-chu",
    lenGoogle: trangChungLenGoogle(await getKho().dsMon()),
    nguyenTieuDe: true,
  });
}

export default async function TrangChu() {
  const kho = getKho();
  const [ds, dip, hoi] = await Promise.all([kho.dsMon(), kho.dsDip(), kho.hoiDap()]);
  const den = ds.find((m) => m.slug === DEN_DAU_TRANG);
  const bangTen = ds.find((m) => m.slug === MON_DAU_TRANG);
  if (!den?.den?.canh || !bangTen) throw new Error("Trang chủ cần đèn có ảnh tắt bật và bảng tên");
  const tranh = TRANH.flatMap((s) => ds.filter((m) => m.slug === s && m.trangThai === "nhan-dat"));
  const t = chu.trangChu;
  const tam = { loai: "tam" as const };

  return (
    <>
      <JsonLd data={shopLd()} />
      <JsonLd data={webLd()} />
      <CanhDen
        canh={den.den.canh}
        den={{ ma: den.ma, ten: den.ten, khac: { goiY: den.khac.goiY } }}
        bangTen={{ slug: bangTen.slug }}
      />
      <BaKieu goiY={den.khac.goiY} />

      <section className="bien pb-[clamp(64px,10vw,140px)]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-2 lg:mb-14">
          <h2>{t.dangNhan}</h2>
          <Link href="/mon" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
            {t.xemCa(ds.length)}
          </Link>
        </div>
        <ul className="phong-tranh">
          {tranh.map((m, i) => (
            <li key={m.slug}>
              <TheMon
                mon={m}
                khung={
                  i === 0
                    ? "aspect-[16/12] lg:aspect-[16/11.6]"
                    : i === 1 || i === 6
                      ? "aspect-[4/4.9] lg:aspect-auto lg:min-h-full"
                      : i === 5
                        ? "aspect-[4/4.9] lg:aspect-[5/4.3]"
                        : "aspect-[4/4.9]"
                }
                sizes={
                  i === 0 || i === 6
                    ? "(min-width: 1024px) 54vw, 100vw"
                    : i === 1 || i === 5
                      ? "(min-width: 1024px) 38vw, 50vw"
                      : "(min-width: 1024px) 30vw, 50vw"
                }
              />
            </li>
          ))}
        </ul>
      </section>

      <ChoDip ds={dip} />

      <section className="grid gap-8 bien doan lg:grid-cols-12 lg:gap-[clamp(20px,3vw,48px)]">
        <div className="lg:col-span-5">
          <Anh
            anh={kho.anh({ tep: "viec-ve-mau", ta: t.anhVe, viTri: "60% 78%", ...tam })}
            sizes="(min-width: 1024px) 38vw, 100vw"
            className="aspect-[4/3.6] size-full object-cover lg:aspect-auto"
          />
        </div>
        <div className="lg:col-span-7 lg:pt-[clamp(0px,4vw,64px)]">
          <h2 className="mb-8 max-w-[12ch]">{t.buoc}</h2>
          <ol className="mb-10 grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {t.cacBuoc.map((b, i) => (
              <li key={b.de}>
                <span className="font-d text-[2.4rem] leading-none text-lua" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="mt-1.5 mb-1.5">{b.de}</h3>
                <p className="text-phu">{b.ta}</p>
              </li>
            ))}
          </ol>
          <Anh
            anh={kho.anh({ tep: "viec-in-lop", ta: t.anhIn, ...tam })}
            sizes="(min-width: 1024px) 54vw, 100vw"
            className="aspect-[16/8.4] w-full object-cover"
          />
        </div>
      </section>

      <section className="grid gap-8 bien pb-[clamp(64px,10vw,140px)] lg:grid-cols-2 lg:items-center lg:gap-[5vw]">
        <Anh
          anh={kho.anh({ tep: "lam-rieng-tuong", ta: t.anhTuong, viTri: "53% 60%", ...tam })}
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="aspect-[4/3.3] w-full object-cover"
        />
        <div>
          <h2>{t.lamRieng}</h2>
          <p className="mt-4 mb-7 max-w-[44ch] text-[1.1rem] text-phu">{t.lamRiengTa}</p>
          <NutNhan loi={TIN_LAM_RIENG} className="nut nut-son w-full sm:w-auto">
            {t.lamRiengNut}
          </NutNhan>
        </div>
      </section>

      <section className="grid gap-8 bien pb-[clamp(64px,10vw,140px)] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[5vw]">
        <div>
          <h2 className="text-[clamp(2.1rem,3.8vw,3.4rem)]">{t.nhua}</h2>
          <p className="mt-4 max-w-[38ch] text-phu">{t.nhuaTa}</p>
        </div>
        <table className="bang-nhua w-full border-collapse">
          <thead>
            <tr>
              {t.nhuaCot.map((c) => (
                <th key={c} scope="col">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {t.nhuaBang.map(([loai, ...o]) => (
              <tr key={loai}>
                <th scope="row">{loai}</th>
                {o.map((x, i) => (
                  <td key={t.nhuaCot[i + 1]} data-cot={t.nhuaCot[i + 1]}>
                    {x}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="grid gap-8 bien pb-[clamp(64px,10vw,140px)] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[5vw]">
        <h2 className="text-[clamp(2.1rem,3.8vw,3.4rem)]">{t.hoiDap}</h2>
        <HoiDap ds={hoi} />
      </section>
    </>
  );
}
