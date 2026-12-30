import { trangChungLenGoogle } from "@/domain/len-google";
import type { KieuKhac } from "@/domain/mon";
import type { NgonNgu } from "@/domain/ngon-ngu";
import { getKho } from "@/data";
import { gonMon, TheMon } from "@/features/mon";
import { BaKieu, ChoDip, DauTrangChu } from "@/features/trang-chu";
import { chuTheo, chuTrangTheo } from "@/shared/config/chu-theo";
import { thuongHieu } from "@/shared/config/brand";
import { JsonLd } from "@/shared/lib/json-ld";
import { pageMetadata, shopLd, webLd } from "@/shared/lib/seo";
import { Anh } from "@/shared/ui/anh";
import { BangNhua } from "@/shared/ui/bang-nhua";
import { LienKet } from "@/shared/ui/lien-ket";
import { HoiDap } from "@/shared/ui/hoi-dap";

/** Món khách gõ tên thử ngay đầu trang, đặt được ngay. */
const MON_DAU_TRANG = "the-qua-khac-ten";
/** Ảnh lớn đầu trang: món và thứ tự ảnh trong món. */
const ANH_DAU_TRANG = { mon: "the-qua-khac-ten", so: 0 };
/** Mỗi kiểu chữ một ảnh chụp món thật. */
const ANH_KIEU: { kieu: KieuKhac; mon: string; so: number }[] = [
  { kieu: "noi", mon: "the-ten-thu-cung", so: 0 },
  { kieu: "chim", mon: "bang-ten-de-ban", so: 1 },
  { kieu: "xuyen-sang", mon: "den-chup-gan", so: 0 },
];
/** Món lên trang chủ, ảnh rộng ở ô đầu và ô cuối. */
const TRANH = [
  "hop-nam-cham-khac-ten",
  "binh-hoa-xoan",
  "khay-nhan-chu-voi",
  "moc-khoa-ten",
  "lot-ly-that-nut",
  "gia-dong-ho-trang-suc",
  "bo-khay-da-cuoi",
];

export async function seo(nn: NgonNgu) {
  return pageMetadata({
    nn,
    duong: "/",
    tieuDe: `${thuongHieu.ten}, ${thuongHieu.nganhHang[nn]}`,
    moTa: chuTrangTheo(nn).trangChu.moTa,
    anhChiaSe: "trang-chu",
    lenGoogle: trangChungLenGoogle(await getKho(nn).dsMon()),
    nguyenTieuDe: true,
  });
}

export async function Trang({ nn }: { nn: NgonNgu }) {
  const kho = getKho(nn);
  const [ds, dip, hoi] = await Promise.all([kho.dsMon(), kho.dsDip(), kho.hoiDap()]);
  const layMon = (slug: string) => {
    const m = ds.find((x) => x.slug === slug);
    if (!m) throw new Error(`Trang chủ cần món ${slug}`);
    return m;
  };
  const layAnh = (slug: string, so: number) => {
    const a = layMon(slug).anh[so];
    if (!a) throw new Error(`Trang chủ cần ảnh thứ ${so + 1} của ${slug}`);
    return a;
  };
  const tranh = TRANH.flatMap((s) => ds.filter((m) => m.slug === s && m.trangThai === "nhan-dat"));
  const t = chuTheo(nn).trangChu;
  const tam = { loai: "tam" as const };

  return (
    <>
      <JsonLd data={shopLd(nn)} />
      <JsonLd data={webLd(nn)} />
      <DauTrangChu anh={layAnh(ANH_DAU_TRANG.mon, ANH_DAU_TRANG.so)} mon={gonMon(layMon(MON_DAU_TRANG))} />
      <BaKieu nn={nn} ds={ANH_KIEU.map((k) => ({ kieu: k.kieu, mon: layMon(k.mon), anh: layAnh(k.mon, k.so) }))} />

      <section className="bien pb-[clamp(64px,10vw,140px)]">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-2 lg:mb-14">
          <h2>{t.dangNhan}</h2>
          <LienKet href="/mon" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
            {t.xemCa(ds.length)}
          </LienKet>
        </div>
        <ul className="phong-tranh">
          {tranh.map((m, i) => (
            <li key={m.slug}>
              <TheMon
                mon={m}
                nn={nn}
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
                <span className="font-d text-[2.4rem] leading-none text-diem" aria-hidden="true">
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
          <LienKet href="/lam-rieng" className="nut nut-son w-full sm:w-auto">
            {t.lamRiengNut}
          </LienKet>
        </div>
      </section>

      <section className="grid gap-8 bien pb-[clamp(64px,10vw,140px)] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[5vw]">
        <div>
          <h2 className="text-[clamp(2.1rem,3.8vw,3.4rem)]">{t.nhua}</h2>
          <p className="mt-4 max-w-[38ch] text-phu">{t.nhuaTa}</p>
        </div>
        <BangNhua nn={nn} />
      </section>

      <section className="grid gap-8 bien pb-[clamp(64px,10vw,140px)] lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[5vw]">
        <div>
          <h2 className="text-[clamp(2.1rem,3.8vw,3.4rem)]">{t.hoiDap}</h2>
          <LienKet
            href="/hoi-dap"
            className="mt-3 inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
          >
            {chuTrangTheo(nn).hoiDap.xemThem}
          </LienKet>
        </div>
        <HoiDap ds={hoi.filter((h) => h.trangChu)} />
      </section>
    </>
  );
}
