import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { trangCamKetLenGoogle } from "@/domain/len-google";
import { getKho } from "@/data";
import { MucBai } from "@/features/goi-y";
import { chu } from "@/shared/config/chu-giao-dien";
import { chuTrang } from "@/shared/config/chu-trang";
import { pageMetadata } from "@/shared/lib/seo";
import { KhungDoc, MucDoc } from "@/shared/ui/khung-doc";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getKho().dsChinhSach()).map(({ slug }) => ({ slug }));
}

const tim = async (slug: string) => (await getKho().dsChinhSach()).find((x) => x.slug === slug);

export async function generateMetadata({ params }: PageProps<"/chinh-sach/[slug]">): Promise<Metadata> {
  const x = await tim((await params).slug);
  if (!x) return {};
  const [mon, khoan] = await Promise.all([getKho().dsMon(), getKho().dieuKhoan()]);
  return pageMetadata({
    duong: `/chinh-sach/${x.slug}`,
    ...x.seo,
    anhChiaSe: "trang-chu",
    lenGoogle: trangCamKetLenGoogle(mon, khoan),
  });
}

export default async function TrangChinhSach({ params }: PageProps<"/chinh-sach/[slug]">) {
  const x = await tim((await params).slug);
  if (!x) notFound();
  const [ds, khoan] = await Promise.all([getKho().dsChinhSach(), getKho().dieuKhoan()]);
  const t = chuTrang.chinhSach;
  const buoc = [
    { ten: chu.chung.trangChu, href: "/" },
    { ten: x.ten, href: `/chinh-sach/${x.slug}` },
  ];
  return (
    <KhungDoc
      buoc={buoc}
      tieuDe={x.tieuDe}
      moDau={x.moDau}
      canhDau={khoan.demo && <p className="border-l-2 border-nhan pl-4">{t.nhap}</p>}
    >
      <MucBai ds={x.muc} />
      <nav aria-label={t.khac}>
        <MucDoc de={t.khac}>
          <ul className="flex flex-wrap gap-x-8">
            {ds
              .filter((c) => c.slug !== x.slug)
              .map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/chinh-sach/${c.slug}`}
                    className="inline-flex min-h-11 items-center underline underline-offset-4"
                  >
                    {c.ten}
                  </Link>
                </li>
              ))}
          </ul>
        </MucDoc>
      </nav>
    </KhungDoc>
  );
}
