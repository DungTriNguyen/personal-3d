import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { baiLenGoogle } from "@/domain/len-google";
import { ngayDu } from "@/domain/lich";
import { getKho } from "@/data";
import { ChonLoiChuc, MucBai } from "@/features/goi-y";
import { gonMon } from "@/features/mon";
import { chu } from "@/shared/config/chu-giao-dien";
import { chuTrang } from "@/shared/config/chu-trang";
import { JsonLd } from "@/shared/lib/json-ld";
import { baiLd, pageMetadata } from "@/shared/lib/seo";
import { Anh } from "@/shared/ui/anh";
import { KhungDoc, MucDoc } from "@/shared/ui/khung-doc";
import { NhanAnh } from "@/shared/ui/nhan-anh";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getKho().dsBai()).map(({ slug }) => ({ slug }));
}

const tim = async (slug: string) => (await getKho().dsBai()).find((x) => x.slug === slug);

export async function generateMetadata({ params }: PageProps<"/goi-y/[slug]">): Promise<Metadata> {
  const bai = await tim((await params).slug);
  if (!bai) return {};
  return pageMetadata({
    duong: `/goi-y/${bai.slug}`,
    ...bai.seo,
    anhChiaSe: `goi-y-${bai.slug}`,
    lenGoogle: baiLenGoogle(bai),
    bai: { dang: bai.dang, capNhat: bai.capNhat },
  });
}

export default async function TrangGoiY({ params }: PageProps<"/goi-y/[slug]">) {
  const kho = getKho();
  const bai = await tim((await params).slug);
  if (!bai) notFound();
  const [dip, ds] = await Promise.all([kho.dip(bai.dip), kho.dsBai()]);
  const khac = ds.filter((x) => x.slug !== bai.slug);
  const t = chuTrang.goiY;
  const buoc = [
    { ten: chu.chung.trangChu, href: "/" },
    ...(dip ? [{ ten: dip.ten, href: `/chu-de/${dip.slug}` }] : []),
    { ten: bai.ten, href: `/goi-y/${bai.slug}` },
  ];

  return (
    <KhungDoc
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
              <NhanAnh loai={bai.anhBia.loai} />
            </div>
          )}
          <p className="text-[.95rem] text-phu">
            <time dateTime={bai.capNhat}>{t.capNhat(ngayDu(bai.capNhat))}</time>
          </p>
        </div>
      }
    >
      <JsonLd data={baiLd(bai)} />
      {bai.khac && <ChonLoiChuc mon={bai.khac.mon.map(gonMon)} nhom={bai.khac.nhom} />}
      <MucBai ds={bai.muc} />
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
              <Link
                href={`/goi-y/${x.slug}`}
                className="inline-flex min-h-11 items-center underline underline-offset-4"
              >
                {x.ten}
              </Link>
            </li>
          ))}
        </ul>
        {dip && (
          <Link href={`/chu-de/${dip.slug}`} className="nut nut-son justify-self-start max-sm:w-full">
            {t.mua(dip.ten)}
          </Link>
        )}
      </MucDoc>
    </KhungDoc>
  );
}
