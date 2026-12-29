import { notFound } from "next/navigation";
import { baiLenGoogle } from "@/domain/len-google";
import { ngayDu } from "@/domain/lich";
import { MAC_DINH, type NgonNgu } from "@/domain/ngon-ngu";
import { getKho } from "@/data";
import { ChonLoiChuc, MucBai } from "@/features/goi-y";
import { gonMon } from "@/features/mon";
import { chuTheo, chuTrangTheo } from "@/shared/config/chu-theo";
import { JsonLd } from "@/shared/lib/json-ld";
import { baiLd, pageMetadata } from "@/shared/lib/seo";
import { Anh } from "@/shared/ui/anh";
import { LienKet } from "@/shared/ui/lien-ket";
import { KhungDoc, MucDoc } from "@/shared/ui/khung-doc";
import { NhanAnh } from "@/shared/ui/nhan-anh";

/** Địa chỉ giống nhau ở mọi ngôn ngữ. */
export const thamSo = async () => (await getKho(MAC_DINH).dsBai()).map(({ slug }) => ({ slug }));

const tim = async (nn: NgonNgu, slug: string) => (await getKho(nn).dsBai()).find((x) => x.slug === slug);

export async function seo(nn: NgonNgu, slug: string) {
  const bai = await tim(nn, slug);
  if (!bai) return {};
  return pageMetadata({
    nn,
    duong: `/goi-y/${bai.slug}`,
    ...bai.seo,
    anhChiaSe: `goi-y-${bai.slug}`,
    lenGoogle: baiLenGoogle(bai),
    bai: { dang: bai.dang, capNhat: bai.capNhat },
  });
}

export async function Trang({ nn, slug }: { nn: NgonNgu; slug: string }) {
  const kho = getKho(nn);
  const chu = chuTheo(nn);
  const bai = await tim(nn, slug);
  if (!bai) notFound();
  const [dip, ds] = await Promise.all([kho.dip(bai.dip), kho.dsBai()]);
  const khac = ds.filter((x) => x.slug !== bai.slug);
  const t = chuTrangTheo(nn).goiY;
  const buoc = [
    { ten: chu.chung.trangChu, href: "/" },
    ...(dip ? [{ ten: dip.ten, href: `/chu-de/${dip.slug}` }] : []),
    { ten: bai.ten, href: `/goi-y/${bai.slug}` },
  ];

  return (
    <KhungDoc
      nn={nn}
      buoc={buoc}
      tieuDe={bai.tieuDe}
      moDau={bai.moDau}
      canhDau={
        <div className="grid gap-3">
          {!bai.khac && (
            <div className="relative tran-le">
              <Anh
                anh={bai.anhBia}
                sizes="(min-width: 1024px) 38vw, 100vw"
                uuTien
                className="aspect-[16/10] w-full object-cover"
              />
              <NhanAnh loai={bai.anhBia.loai} chu={chu} />
            </div>
          )}
          <p className="text-[.95rem] text-phu">
            <time dateTime={bai.capNhat}>{t.capNhat(ngayDu(bai.capNhat, nn))}</time>
          </p>
        </div>
      }
    >
      <JsonLd data={baiLd(bai, nn)} />
      {bai.khac && <ChonLoiChuc mon={bai.khac.mon.map(gonMon)} nhom={bai.khac.nhom} />}
      <MucBai ds={bai.muc} nn={nn} />
      {bai.thiep.length > 0 && (
        <MucDoc de={t.thiepDe} ta={t.thiepTa}>
          {bai.thiep.map((c) => (
            <blockquote key={c} className="border-t border-ke pt-4 text-[1.1rem]">
              {c}
            </blockquote>
          ))}
        </MucDoc>
      )}
      <MucDoc de={t.khacDe}>
        <ul className="grid gap-1">
          {khac.map((x) => (
            <li key={x.slug}>
              <LienKet
                href={`/goi-y/${x.slug}`}
                className="inline-flex min-h-11 items-center underline underline-offset-4"
              >
                {x.ten}
              </LienKet>
            </li>
          ))}
        </ul>
        {dip && (
          <LienKet href={`/chu-de/${dip.slug}`} className="nut nut-son justify-self-start max-sm:w-full">
            {t.mua(dip.ten)}
          </LienKet>
        )}
      </MucDoc>
    </KhungDoc>
  );
}
