import type { Metadata } from "next";
import Link from "next/link";
import { LeadForm } from "@/components/lead-form";
import { pageMetadata } from "@/lib/seo";
import { siteConfig, whatsappDirectUrl, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Kontak PT Anugerah Urip Tehnik 88",
  description: "Hubungi PT Anugerah Urip Tehnik 88 untuk konsultasi karoseri kendaraan komersial, permintaan penawaran, alamat workshop, marketing WhatsApp, dan form penawaran.",
  path: "/kontak"
});

const consultationSteps = [
  ["01", "Kirim kebutuhan", "Sebutkan jenis kendaraan, kota, tipe karoseri, dan target penggunaan armada."],
  ["02", "Lampirkan referensi", "Foto unit, contoh bentuk, atau estimasi dimensi akan membantu rekomendasi lebih presisi."],
  ["03", "Diskusi spesifikasi", "Tim membantu memetakan material, fungsi, akses muatan, dan opsi pengerjaan yang realistis."],
  ["04", "Arahan penawaran", "Setelah kebutuhan jelas, proses estimasi dan penawaran dapat diarahkan lebih cepat."]
];

const trustPoints = ["Respon terarah", "Legalitas jelas", "Garansi pengerjaan", "Melayani seluruh Indonesia"];

export default function ContactPage() {
  return (
    <>
      <section className="site-dark-surface py-14 text-white sm:py-16 lg:py-20">
        <div className="site-container grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="eyebrow-gold">Kontak Karoseri</p>
            <h1 className="hero-title-clean mt-4 text-4xl sm:text-6xl">
              Konsultasi Karoseri Kendaraan Komersial
            </h1>
            <p className="hero-copy-clean mt-6">
              Ceritakan tipe kendaraan, jenis karoseri, kota operasional, kapasitas muatan, dan target penggunaan armada.
              Tim ANUGERAH URIP TEHNIK 88 akan membantu memberi arahan awal yang jelas sebelum proses penawaran.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappDirectUrl(siteConfig.marketingContacts[0].whatsapp, "Halo Marketing 1 PT Anugerah Urip Tehnik 88, saya ingin konsultasi karoseri kendaraan komersial.")} className="btn-cta">
                Chat Marketing 1
              </a>
              <a href={whatsappDirectUrl(siteConfig.marketingContacts[1].whatsapp, "Halo Marketing 2 PT Anugerah Urip Tehnik 88, saya ingin konsultasi karoseri kendaraan komersial.")} className="inline-flex items-center justify-center border border-white/25 px-6 py-3 text-sm font-bold text-white transition hover:border-gold hover:text-gold">
                Chat Marketing 2
              </a>
            </div>
          </div>

          <div className="exclusive-card p-5 sm:p-6">
            <p className="eyebrow-gold text-white/95">Kontak Cepat</p>
            <h2 className="mt-3 font-heading text-2xl font-extrabold leading-tight tracking-[0.02em] text-white">Informasi pemesanan dan konsultasi</h2>
            <div className="mt-6 grid gap-3">
              {siteConfig.marketingContacts.map((contact) => (
                <div key={contact.whatsapp} className="border border-white/18 bg-white/[0.08] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-white">{contact.label}</p>
                  <p className="mt-2 font-heading text-xl font-bold text-gold sm:text-2xl">{contact.phoneDisplay}</p>
                  <p className="mt-2 text-sm font-medium leading-6 text-white/96">Kontak marketing untuk informasi pemesanan dan konsultasi.</p>
                </div>
              ))}
              <a href={`mailto:${siteConfig.email}`} className="border border-white/18 bg-white/[0.08] p-4 transition hover:border-gold">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-white">Email</p>
                <p className="mt-2 break-words text-base font-bold text-white">{siteConfig.email}</p>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="site-dark-section section-padding text-white">
        <div className="site-container grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(360px,0.85fr)]">
          <div>
            <p className="eyebrow-gold">Lokasi Workshop</p>
            <h2 className="section-title-premium mt-3 max-w-3xl">Kunjungi workshop atau kirim detail unit melalui WhatsApp</h2>
            <div className="mt-6 exclusive-card max-w-[500px] p-5">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">Alamat</p>
              <p className="mt-3 text-sm leading-7 text-white/72">{siteConfig.address}</p>
              <div className="map-frame mt-5 w-full max-w-[460px] p-2">
                <iframe
                  src={siteConfig.mapsEmbedUrl}
                  title="Lokasi workshop Anugerah Urip Tehnik 88"
                  width="500"
                  height="360"
                  className="h-[300px] sm:h-[340px] lg:h-[360px]"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>

          <div className="lg:max-w-[420px]">
            <p className="eyebrow-gold">Form Penawaran WhatsApp</p>
            <h2 className="mt-3 font-heading text-2xl font-extrabold leading-tight tracking-[0.02em] text-white">Susun pesan penawaran otomatis</h2>
            <p className="card-copy-premium mt-3">
              Isi data utama agar pesan WhatsApp lebih rapi, lengkap, dan mudah ditindaklanjuti oleh tim marketing.
            </p>
            <div className="mt-6">
              <LeadForm />
            </div>
          </div>
        </div>
      </section>

      <section className="site-dark-section section-padding text-white">
        <div className="site-container">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <p className="eyebrow-gold">Alur Konsultasi</p>
              <h2 className="section-title-premium mt-3">Agar konsultasi lebih cepat dan tepat</h2>
              <p className="section-copy-premium mt-4">
                Semakin lengkap informasi awal yang dikirim, semakin mudah tim kami memberi arahan spesifikasi dan estimasi kebutuhan.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {consultationSteps.map(([number, title, text]) => (
                <article key={title} className="light-steel-panel p-5">
                  <span className="text-sm font-bold text-gold">{number}</span>
                  <h3 className="mt-3 font-heading text-lg font-extrabold text-graphite">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-neutral-600">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="gradient-industrial section-padding text-white">
        <div className="site-container grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="eyebrow-gold">Siap Diskusi</p>
            <h2 className="mt-3 max-w-3xl font-heading text-3xl font-bold sm:text-5xl">
              Kirim kebutuhan karoseri Anda hari ini.
            </h2>
            <div className="mt-6 flex flex-wrap gap-3">
              {trustPoints.map((item) => (
                <span key={item} className="border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white/72">
                  {item}
                </span>
              ))}
            </div>
          </div>
          <a href={whatsappUrl("Halo PT Anugerah Urip Tehnik 88, saya ingin konsultasi karoseri kendaraan komersial.")} className="btn-cta">
            Chat WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}


