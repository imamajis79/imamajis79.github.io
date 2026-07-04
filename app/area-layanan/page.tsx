import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { cities } from "@/data/cities";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Area Layanan Karoseri",
  description: "Area layanan jasa karoseri PT Anugerah Urip Tehnik 88 untuk Palembang, Jakarta, Bekasi, Karawang, Cikarang, Lampung, Medan, Surabaya, dan kota lainnya.",
  path: "/area-layanan"
});

export default function AreaPage() {
  return (
    <>
      <PageHero
        eyebrow="Area Layanan"
        title="Jasa Karoseri untuk Kota Industri dan Armada Komersial"
        description="Temukan layanan karoseri berdasarkan kota operasional untuk mempermudah konsultasi, estimasi, dan perencanaan armada kendaraan komersial Anda."
      />
      <section className="site-dark-section py-16 text-white">
        <div className="site-container grid gap-4 md:grid-cols-3">
          {cities.map((city) => (
            <Link key={city.slug} href={`/area-layanan/${city.slug}`} className="light-steel-panel p-5 transition hover:border-gold hover:shadow-premium">
              <h2 className="text-lg font-bold text-graphite">Karoseri {city.name}</h2>
              <p className="mt-2 text-sm leading-6 text-ash">{city.marketFocus}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
