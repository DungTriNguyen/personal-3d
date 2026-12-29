import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getKho } from "@/data";
import { BanXem, gonMon } from "@/features/mon";
import { chu } from "@/shared/config/chu-giao-dien";
import { pageMetadata } from "@/shared/lib/seo";
import { Anh } from "@/shared/ui/anh";

/** Link thiết kế. Tên khách đọc ở trình duyệt nên trang vẫn dựng sẵn được. Không ép force-static (kế hoạch mục 5.2). */
export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getKho().dsMon()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/xem/[slug]">): Promise<Metadata> {
  const mon = await getKho().mon((await params).slug);
  if (!mon) return {};
  return pageMetadata({
    duong: `/xem/${mon.slug}`,
    tieuDe: chu.xem.tieuDe(mon.ten),
    moTa: `Bản xem thử ${mon.ten.toLowerCase()} với tên, kiểu khắc và màu đã chọn. Mở link là thấy đúng bản này, có mã đối chiếu để nhắn shop.`,
    anhChiaSe: `mon-${mon.slug}`,
    lenGoogle: false,
  });
}

export default async function TrangXem({ params }: PageProps<"/xem/[slug]">) {
  const mon = await getKho().mon((await params).slug);
  if (!mon) notFound();
  return (
    <div className="bien pt-6 pb-24 lg:pt-10">
      <h1 className="mb-6 text-[clamp(1.7rem,3vw,2.4rem)] lg:mb-10">{chu.xem.tieuDe(mon.ten)}</h1>
      <BanXem mon={gonMon(mon)} anhCho={<Anh anh={mon.anh[0]!} sizes="(min-width: 1024px) 56vw, 100vw" uuTien />} />
    </div>
  );
}
