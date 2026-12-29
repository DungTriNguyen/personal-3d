import { seo, thamSo, Trang } from "@/app/_trang/goi-y";

type Props = PageProps<"/en/goi-y/[slug]">;

export const dynamicParams = false;
export const generateStaticParams = thamSo;
export const generateMetadata = async ({ params }: Props) => seo("en", (await params).slug);

export default async function Page({ params }: Props) {
  return <Trang nn="en" slug={(await params).slug} />;
}
