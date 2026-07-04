import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Layanan Karoseri Kendaraan Komersial",
  description: "Daftar lengkap jasa karoseri PT Anugerah Urip Tehnik 88: tangki, box, dump truck, self loader, crane truck, wing box, skylift, towing, water truck, fuel truck, bak besi, mobil MBG, custom, dan body repair truk.",
  path: "/layanan"
});

export default function ServicesPage() {
  return (
    <>
      <section className="gradient-exclusive py-14 text-white sm:py-16 lg:py-20">
        <div className="site-container">
          <p className="eyebrow-gold">Layanan Karoseri</p>
          <h1 className="hero-title-clean mt-4 text-4xl sm:text-6xl">
            Solusi Lengkap Karoseri Kendaraan Komersial
          </h1>
          <p className="hero-copy-clean mt-6">
            Pilih layanan karoseri sesuai jenis kendaraan, fungsi armada, kapasitas muatan, medan kerja, dan kebutuhan operasional bisnis Anda.
          </p>
          <div className="mt-8">
            <a
              href={whatsappUrl("Halo PT Anugerah Urip Tehnik 88, saya ingin konsultasi memilih layanan karoseri yang sesuai untuk armada saya.")}
              className="btn-cta"
            >
              Konsultasi Pilih Layanan
            </a>
          </div>
        </div>
      </section>

      <section className="site-dark-section section-padding text-white">
        <div className="site-container grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {services.map((service, index) => (
            <Link key={service.slug} href={`/layanan/${service.slug}`} className="light-steel-panel group overflow-hidden transition hover:-translate-y-1 hover:border-gold hover:shadow-premium">
              <div className="relative aspect-[4/3] bg-industrial-black">
                <Image src={service.image} alt={service.title} fill sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover opacity-70 transition group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-industrial-black via-industrial-black/35 to-transparent" />
                <span className="absolute left-4 top-4 border border-gold/40 bg-industrial-black/70 px-3 py-1 text-xs font-bold text-gold">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="p-5">
                <h2 className="font-heading text-lg font-extrabold leading-7 text-graphite">{service.title}</h2>
                <p className="mt-3 text-sm leading-7 text-neutral-600">{service.shortDescription}</p>
                <span className="mt-5 inline-block text-sm font-bold text-gold">Lihat detail layanan</span>
              </div>
            </Link>
          ))}
        </div>
        <div className="site-container mt-10 border border-gold/25 bg-white/[0.03] p-6 lg:flex lg:items-center lg:justify-between">
          <div>
            <p className="eyebrow-gold">Butuh Rekomendasi?</p>
            <h2 className="mt-2 font-heading text-2xl font-extrabold leading-tight tracking-[0.02em] text-white">Kirim tipe kendaraan dan fungsi armada untuk arahan awal</h2>
            <p className="mt-3 max-w-2xl text-sm font-medium leading-7 text-white/70">
              Tim kami akan membantu memilih jenis karoseri yang paling sesuai dengan muatan, chassis, dan target penggunaan.
            </p>
          </div>
          <a
            href={whatsappUrl("Halo PT Anugerah Urip Tehnik 88, saya ingin rekomendasi jenis karoseri untuk kendaraan komersial.")}
            className="btn-cta mt-5 lg:mt-0"
          >
            Tanya via WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
