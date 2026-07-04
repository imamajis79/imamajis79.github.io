import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { PageHero } from "@/components/page-hero";
import { services } from "@/data/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Layanan Karoseri Kendaraan Komersial",
  description: "Daftar layanan karoseri kendaraan komersial PT Anugerah Urip Tehnik 88 untuk armada niaga, distribusi, proyek, dan kebutuhan operasional.",
  path: "/layanan-karoseri"
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Layanan Karoseri"
        title="Pembuatan Karoseri Kendaraan Komersial untuk Kebutuhan Bisnis"
        description="Pilih layanan berdasarkan jenis kendaraan, pola muatan, kapasitas, dan kebutuhan kerja armada agar hasil karoseri lebih tepat fungsi."
      />
      <section className="site-dark-section py-16 text-white">
        <div className="site-container grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Link key={service.slug} href={`/layanan-karoseri/${service.slug}`} className="light-steel-panel p-6 transition hover:-translate-y-1 hover:shadow-premium">
              <h2 className="text-xl font-bold text-graphite">{service.title}</h2>
              <p className="mt-3 text-sm leading-6 text-ash">{service.excerpt}</p>
              <p className="mt-5 text-sm font-bold text-gold">Lihat detail layanan</p>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
