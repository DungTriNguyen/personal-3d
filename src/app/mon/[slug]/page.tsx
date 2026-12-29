import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hienGia, hienSoNgay } from "@/domain/gia";
import { monLenGoogle } from "@/domain/len-google";
import { getKho } from "@/data";
import { gonMon, KhungMon, LuoiMon } from "@/features/mon";
import { chu } from "@/shared/config/chu-giao-dien";
import { JsonLd } from "@/shared/lib/json-ld";
import { duongDanLd, monLd, pageMetadata } from "@/shared/lib/seo";
import { Anh } from "@/shared/ui/anh";
import { DuongDan } from "@/shared/ui/duong-dan";
import { NhanAnh } from "@/shared/ui/nhan-anh";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getKho().dsMon()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/mon/[slug]">): Promise<Metadata> {
  const mon = await getKho().mon((await params).slug);
  if (!mon) return {};
  return pageMetadata({
    duong: `/mon/${mon.slug}`,
    ...mon.seo,
    anhChiaSe: `mon-${mon.slug}`,
    lenGoogle: monLenGoogle(mon),
  });
}

export default async function TrangMon({ params }: PageProps<"/mon/[slug]">) {
  const kho = getKho();
  const mon = await kho.mon((await params).slug);
  if (!mon) notFound();
  const [ds, khoan] = await Promise.all([kho.dsMon(), kho.dieuKhoan()]);
  const cungDip = ds
    .filter((m) => m.slug !== mon.slug && m.trangThai === "nhan-dat" && m.dip.some((d) => mon.dip.includes(d)))
    .slice(0, 4);
  const t = chu.mon;
  const sapCo = mon.trangThai === "sap-co";
  const buoc = [
    { ten: chu.chung.trangChu, href: "/" },
    { ten: chu.chung.tatCaMon, href: "/mon" },
    { ten: mon.ten, href: `/mon/${mon.slug}` },
  ];
  const [anhDau, ...anhKhac] = mon.anh;
  const chupThat = anhDau!.loai !== "xem-thu" && !mon.den?.canh;
  const soLieu: [string, string][] = [
    [t.kichThuoc, mon.kichThuoc],
    [t.chatLieu, mon.nhua],
    [t.thoiGian, hienSoNgay(mon.soNgay)],
    ...(mon.den ? [[t.nguon, t.nguonTa(mon.den.nguon, mon.den.congSuatToiDaW)] as [string, string]] : []),
  ];

  return (
    <article className="bien pt-1 pb-24">
      <JsonLd data={monLd(mon)} />
      <JsonLd data={duongDanLd(buoc)} />
      <DuongDan buoc={buoc} className="mb-3 lg:mb-6" />
      <KhungMon
        mon={gonMon(mon)}
        dau={
          <>
            <h1 className="text-[clamp(2.3rem,4.4vw,3.75rem)]">{mon.ten}</h1>
            <p className="mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-1">
              <b className="text-[1.5rem] font-semibold tabular-nums">
                {sapCo && `${chu.chung.giaDuKien} `}
                {hienGia(mon)}
              </b>
              <span className="text-phu">{sapCo ? t.chuaNhan : chu.chung.lamTrong(hienSoNgay(mon.soNgay))}</span>
            </p>
            <p className="mt-3 max-w-[52ch] text-[1.1rem]">{mon.cauTa}</p>
          </>
        }
        anhThat={
          chupThat && (
            <div className="relative tran-le">
              <Anh
                anh={anhDau!}
                sizes="(min-width: 1024px) 56vw, 100vw"
                uuTien
                className="aspect-[4/3.2] w-full object-cover lg:aspect-[16/10]"
              />
              <NhanAnh loai={anhDau!.loai} />
            </div>
          )
        }
        anhCho={!chupThat && <Anh anh={anhDau!} sizes="(min-width: 1024px) 56vw, 100vw" uuTien />}
        than={
          <>
            <div className="grid max-w-[62ch] gap-4">
              {mon.moTa.map((d) => (
                <p key={d}>{d}</p>
              ))}
              {mon.demo && <p className="text-[.95rem] text-phu">{t.monMau}</p>}
            </div>
            {anhKhac.map((a) => (
              <div key={a.tep} className="relative mt-6">
                <Anh anh={a} sizes="(min-width: 1024px) 38vw, 100vw" className="w-full" />
                <NhanAnh loai={a.loai} />
              </div>
            ))}
            <dl className="so-lieu mt-6">
              {soLieu.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <details className="gap-mo" open>
              <summary>{t.luuY}</summary>
              <ul className="grid gap-1.5">
                {mon.luuY.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </details>
            <details className="gap-mo">
              <summary>{t.deLamGi}</summary>
              <p>{mon.deLamGi}</p>
            </details>
            <details className="gap-mo">
              <summary>{t.cachLam}</summary>
              <p>{mon.cachLam}</p>
            </details>
            {!sapCo && (
              <details className="gap-mo">
                <summary>{t.giaoHang}</summary>
                <p>{t.giaoHangTa(hienSoNgay(khoan.giaoHangNgay), khoan.baoLoiNgay)}</p>
              </details>
            )}
          </>
        }
      />
      {cungDip.length > 0 && (
        <section className="mt-20 lg:mt-28">
          <h2 className="mb-7 text-[clamp(1.9rem,3vw,2.7rem)]">{t.cungDip}</h2>
          <LuoiMon ds={cungDip} />
        </section>
      )}
    </article>
  );
}
