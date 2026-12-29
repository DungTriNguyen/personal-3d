import Link from "next/link";
import { getKho } from "@/data";
import { NutNhan } from "@/features/nhan-tin";
import { chu } from "@/shared/config/chu-giao-dien";
import { chuTrang } from "@/shared/config/chu-trang";
import { buocTrang, seoTrang } from "@/shared/lib/seo-trang";
import { GhiCong } from "@/shared/ui/ghi-cong";
import { KhungDoc, MucDoc, YDoc } from "@/shared/ui/khung-doc";

export const generateMetadata = () => seoTrang("nguon-mau", getKho());

export default async function TrangNguonMau() {
  const [mon, anh] = await Promise.all([getKho().dsMon(), getKho().nguonAnh()]);
  const t = chuTrang.nguonMau;
  return (
    <KhungDoc buoc={buocTrang("nguon-mau")} tieuDe={t.tieuDe} moDau={t.moDau}>
      <MucDoc de={t.mauDe} ta={t.mauTa}>
        <ul>
          {mon.map(
            (m) =>
              m.thietKe && (
                <li key={m.slug} className="border-t border-ke py-3 last:border-b">
                  <Link href={`/mon/${m.slug}`} className="inline-flex min-h-11 items-center font-semibold">
                    {m.ten}
                  </Link>
                  <GhiCong gon mau={m.thietKe} className="break-words text-phu" />
                </li>
              ),
          )}
        </ul>
      </MucDoc>
      <MucDoc de={t.doiDe}>
        <YDoc ds={t.doi} />
      </MucDoc>
      <MucDoc de={t.anhDe} ta={t.anhTa}>
        <ul>
          {anh.map((a) => (
            <li key={a.link} className="border-t border-ke py-4 last:border-b">
              <p>
                {a.anh}:{" "}
                <a href={a.link} rel="noopener" className="underline underline-offset-4">
                  {a.nguoiChup}
                </a>
                .{a.doi && ` ${a.doi}.`}
              </p>
            </li>
          ))}
        </ul>
      </MucDoc>
      <MucDoc de={t.tacGiaDe}>
        <p>{t.tacGiaTa}</p>
        <NutNhan className="nut nut-son justify-self-start max-sm:w-full">{chu.chung.nhanShop}</NutNhan>
      </MucDoc>
    </KhungDoc>
  );
}
