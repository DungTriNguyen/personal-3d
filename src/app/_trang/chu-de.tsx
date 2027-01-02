import { notFound } from "next/navigation";
import { dipLenGoogle } from "@/domain/len-google";
import { MAC_DINH, type NgonNgu } from "@/domain/ngon-ngu";
import { getKho, type Kho } from "@/data";
import { LichDip } from "@/features/chu-de";
import { LuoiMon } from "@/features/mon";
import { chuTheo } from "@/shared/config/chu-theo";
import { JsonLd } from "@/shared/lib/json-ld";
import { danhSachLd, duongDanLd, pageMetadata } from "@/shared/lib/seo";
import { LienKet } from "@/shared/ui/lien-ket";
import { DuongDan } from "@/shared/ui/duong-dan";

/** Địa chỉ giống nhau ở mọi ngôn ngữ. */
export const thamSo = async () => (await getKho(MAC_DINH).dsDip()).map(({ slug }) => ({ slug }));

export async function seo(nn: NgonNgu, slug: string) {
  const dip = await getKho(nn).dip(slug);
  if (!dip) return {};
  return pageMetadata({
    nn,
    duong: `/chu-de/${dip.slug}`,
    ...dip.seo,
    anhChiaSe: `dip-${dip.slug}`,
    lenGoogle: dipLenGoogle(dip.slug, await getKho(nn).dsMon()),
  });
}

export async function Trang({ nn, slug, kho = getKho(nn) }: { nn: NgonNgu; slug: string; kho?: Kho }) {
  const chu = chuTheo(nn);
  const dip = await kho.dip(slug);
  if (!dip) notFound();
  const [mon, tatCaDip, tatCaBai] = await Promise.all([kho.monCuaDip(dip.slug), kho.dsDip(), kho.dsBai()]);
  const bai = tatCaBai.filter((b) => b.dip === dip.slug);
  const buoc = [
    { ten: chu.chung.trangChu, href: "/" },
    { ten: dip.ten, href: `/chu-de/${dip.slug}` },
  ];

  return (
    <div data-mau={dip.bangMau} className="bg-nen bien pt-3 pb-24 text-chu">
      <JsonLd data={duongDanLd(buoc, nn)} />
      <JsonLd data={danhSachLd(mon, nn)} />
      <DuongDan nn={nn} buoc={buoc} />
      <header className="mt-4 grid gap-x-[5vw] gap-y-5 lg:mt-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-end">
        <div>
          <h1>{dip.tieuDe}</h1>
          <p className="mt-3 text-[1.1rem] font-semibold">
            <LichDip lich={dip} cauTa={dip.cauTa} />
          </p>
        </div>
        <p className="max-w-[60ch] text-phu">{dip.moDau[0]}</p>
      </header>

      <h2 className="mt-14 mb-7 text-[clamp(1.8rem,3vw,2.7rem)] lg:mt-20">{chu.dip.mon(dip.ten)}</h2>
      <LuoiMon ds={mon} nn={nn} dauTrang />

      <section className="mt-20 grid gap-8 lg:mt-28 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-[5vw]">
        <h2 className="text-[clamp(1.8rem,3vw,2.7rem)]">{chu.dip.goiY}</h2>
        <div className="grid max-w-[68ch] gap-7">
          {dip.moDau.slice(1).map((d) => (
            <p key={d}>{d}</p>
          ))}
          {dip.goiY.map((g) => (
            <div key={g.de}>
              <h3>{g.de}</h3>
              <p className="mt-1.5 text-phu">{g.ta}</p>
            </div>
          ))}
          {bai.length > 0 && (
            <div>
              <h3>{chu.dip.docThem}</h3>
              <ul className="mt-1">
                {bai.map((b) => (
                  <li key={b.slug}>
                    <LienKet
                      href={`/goi-y/${b.slug}`}
                      className="inline-flex min-h-11 items-center underline underline-offset-4"
                    >
                      {b.ten}
                    </LienKet>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <nav aria-label={chu.dip.dipKhac} className="mt-20 lg:mt-28">
        <h2 className="mb-3 text-[clamp(1.8rem,3vw,2.7rem)]">{chu.dip.dipKhac}</h2>
        <ul className="flex flex-wrap gap-x-8">
          {tatCaDip
            .filter((d) => d.slug !== dip.slug)
            .map((d) => (
              <li key={d.slug}>
                <LienKet
                  href={`/chu-de/${d.slug}`}
                  className="inline-flex min-h-12 items-center underline underline-offset-4"
                >
                  {d.ten}
                </LienKet>
              </li>
            ))}
        </ul>
      </nav>
    </div>
  );
}
