import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { SectionHeader } from "@/components/section";
import { organizationSchema, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Tentang Kami",
  description: "Profil dan legalitas PT Anugerah Urip Tehnik 88 sebagai penyedia jasa karoseri kendaraan komersial profesional.",
  path: "/tentang-kami"
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={organizationSchema()} />
      <PageHero
        eyebrow="Tentang Kami"
        title="Mitra Pembuatan Karoseri untuk Armada Niaga dan Industri"
        description="ANUGERAH URIP TEHNIK 88 membantu perusahaan menyiapkan kendaraan komersial yang kuat, fungsional, rapi, dan sesuai kebutuhan operasional."
      />
      <section className="site-dark-section py-16 text-white">
        <div className="site-container grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeader light eyebrow="Profil" title="Karoseri yang dirancang dari kebutuhan lapangan." />
          <div className="space-y-5 leading-8 text-white/68">
            <p>
              Kami menempatkan fungsi, kekuatan struktur, kerapian produksi, dan komunikasi proyek sebagai inti pekerjaan. Setiap unit karoseri perlu membantu bisnis berjalan lebih efisien, bukan sekadar menjadi bodi tambahan.
            </p>
            <p>
              Melalui website ini, pelanggan dapat mengenal layanan kami, melihat informasi karoseri, dan langsung berkonsultasi melalui WhatsApp.
            </p>
          </div>
        </div>
      </section>
      <section className="site-dark-section py-16 text-white">
        <div className="site-container grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="eyebrow-gold">Download Legalitas Perusahaan</p>
            <h2 className="mt-3 max-w-4xl font-heading text-3xl font-extrabold uppercase leading-tight tracking-[0.025em] text-white sm:text-4xl">
              Kenali PT Anugerah Urip Tehnik 88 sebelum mempercayakan armada Anda.
            </h2>
            <div className="mt-6 space-y-5 text-base leading-8 text-white/70">
              <p>
                PT Anugerah Urip Tehnik 88 hadir sebagai mitra karoseri untuk perusahaan, instansi, dan pemilik armada
                yang membutuhkan kendaraan kerja kuat, rapi, dan siap digunakan di lapangan. Setiap proyek kami mulai
                dari diskusi kebutuhan, penyesuaian chassis, pemilihan material, hingga arahan spesifikasi yang sesuai
                fungsi kendaraan.
              </p>
              <p>
                Legalitas perusahaan kami sediakan agar calon pelanggan dapat mengenal profil usaha dengan lebih yakin.
                Dokumen ini dapat menjadi referensi awal sebelum konsultasi pembuatan karoseri tangki, box, dump truck,
                towing, trailer, water truck, wing box, maupun kebutuhan custom lainnya.
              </p>
            </div>
            <a
              href="/docs/company-profile-pt-anugerah-urip-tehnik-88.pdf"
              download
              className="btn-cta mt-8"
            >
              Download Legalitas Perusahaan
            </a>
          </div>
          <div className="exclusive-card p-6">
            <p className="eyebrow-gold">Isi Dokumen</p>
            <div className="mt-5 grid gap-4">
              {[
                ["Profil Perusahaan", "Informasi singkat mengenai identitas dan bidang pekerjaan PT Anugerah Urip Tehnik 88."],
                ["Referensi Karoseri", "Gambaran layanan karoseri kendaraan komersial untuk kebutuhan operasional dan industri."],
                ["Bahan Konsultasi", "Dokumen pendukung sebelum berdiskusi mengenai spesifikasi, kebutuhan unit, dan rencana produksi."]
              ].map(([title, text]) => (
                <div key={title} className="border border-white/10 bg-industrial-black/45 p-4">
                  <h3 className="font-heading text-base font-bold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-white/62">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="site-dark-section py-16 text-white">
        <div className="site-container grid gap-5 md:grid-cols-3">
          {[
            ["Presisi", "Ukuran, fungsi, dan konstruksi direncanakan sesuai chassis serta kebutuhan muatan."],
            ["Profesional", "Komunikasi dibuat jelas sejak konsultasi, estimasi, produksi, hingga serah terima."],
            ["Tangguh", "Material dan struktur dipilih untuk menunjang pemakaian kendaraan komersial."]
          ].map(([title, text]) => (
            <div key={title} className="light-steel-panel p-6">
              <h2 className="text-xl font-bold text-graphite">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-ash">{text}</p>
            </div>
          ))}
        </div>
      </section>
      <CtaBand title="Bicarakan kebutuhan armada komersial Anda dengan tim kami." />
    </>
  );
}
