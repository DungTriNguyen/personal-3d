import { seo, Trang } from "@/app/_trang/ve-chung-toi";

export const generateMetadata = () => seo("en");

export default function Page() {
  return <Trang nn="en" />;
}
