import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/breadcrumb";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { cities } from "@/data/cities";
import { services } from "@/data/services";
import { breadcrumbSchema, faqSchema, pageMetadata, serviceSchema } from "@/lib/seo";
import { whatsappUrl } from "@/lib/site";

type Props = { params: Promise<{ city: string }> };

const advantages = [
  "Konsultasi spesifikasi sejak awal agar desain sesuai chassis dan fungsi muatan.",
  "Pilihan material dan struktur karoseri dapat disesuaikan dengan pola kerja armada.",
  "Pengerjaan rapi untuk mendukung tampilan profesional dan kepercayaan bisnis.",
  "Komunikasi mudah melalui WhatsApp untuk estimasi, foto unit, dan kebutuhan teknis."
];

function getCity(slug: string) {
  return cities.find((city) => city.slug === slug);
}

function getCityServices(serviceSlugs: string[]) {
  return serviceSlugs
    .map((slug) => services.find((service) => service.slug === slug))
    .filter((service): service is (typeof services)[number] => Boolean(service));
}

export function generateStaticParams() {
  return cities.map((city) => ({ city: city.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params;
  const area = getCity(city);
  if (!area) return {};

  return pageMetadata({
    title: `Jasa Karoseri Truk ${area.name}`,
    description: `Jasa karoseri truk ${area.name} untuk kendaraan komersial, armada proyek, distribusi, dan kebutuhan karoseri custom bersama PT Anugerah Urip Tehnik 88.`,
    path: `/area-layanan/${city}`
  });
}

export default async function CityPage({ params }: Props) {
  const { city } = await params;
  const area = getCity(city);
  if (!area) notFound();

  const availableServices = getCityServices(area.serviceSlugs);
  const whatsappMessage = `Halo PT Anugerah Urip Tehnik 88, saya ingin konsultasi jasa karoseri truk area ${area.name}.`;
  const areaPath = `/area-layanan/${area.slug}`;

  return (
    <>
      <JsonLd data={serviceSchema(`Jasa Karoseri Truk ${area.name}`, area.description, areaPath)} />
      <JsonLd data={faqSchema(area.faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Area Layanan", url: "/area-layanan" },
          { name: area.name, url: areaPath }
        ])}
      />
      <PageHero
        eyebrow={`Area Layanan ${area.name}`}
        title={`Jasa Karoseri Truk ${area.name}`}
        description={area.description}
      />

      <section className="site-dark-section pb-4 text-white">
        <div className="site-container">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Area Layanan", href: "/area-layanan" },
              { label: area.name }
            ]}
          />
        </div>
      </section>

      <section className="site-dark-section section-padding text-white">
        <div className="site-container grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="eyebrow-gold">Kebutuhan Lokal</p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-white">Solusi karoseri untuk karakter armada di {area.name}.</h2>
          </div>
          <div className="space-y-5 text-base leading-8 text-white/68">
            <p>{area.marketFocus}</p>
            <p>
              Tim PT Anugerah Urip Tehnik 88 membantu calon pelanggan menyesuaikan jenis karoseri, kapasitas, material,
              akses bongkar muat, dan finishing agar kendaraan siap dipakai untuk kebutuhan bisnis.
            </p>
          </div>
        </div>
      </section>

      <section className="gradient-soft-steel section-padding">
        <div className="site-container">
          <p className="eyebrow-gold">Layanan Tersedia</p>
          <h2 className="mt-3 max-w-3xl font-heading text-3xl font-bold text-graphite">
            Pilihan layanan utama untuk area {area.name}.
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {availableServices.map((service) => (
              <Link key={service.slug} href={`/layanan/${service.slug}`} className="light-steel-panel p-5 transition hover:-translate-y-1 hover:border-gold">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-gold">Layanan</span>
                <h3 className="mt-3 font-heading text-lg font-bold text-graphite">{service.title}</h3>
                <p className="mt-3 text-sm leading-6 text-neutral-600">{service.shortDescription}</p>
                <span className="mt-5 inline-block text-sm font-bold text-gold">Detail layanan</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="site-dark-section section-padding text-white">
        <div className="site-container">
          <p className="eyebrow-gold">Keunggulan AUT 88</p>
          <h2 className="mt-3 max-w-3xl font-heading text-3xl font-bold text-white">
            Mengapa memilih PT Anugerah Urip Tehnik 88 untuk karoseri truk {area.name}?
          </h2>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {advantages.map((advantage, index) => (
              <article key={advantage} className="exclusive-card p-5">
                <span className="text-sm font-bold text-gold">0{index + 1}</span>
                <p className="mt-4 text-sm leading-7 text-white/68">{advantage}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="site-dark-section section-padding text-white">
        <div className="site-container grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="eyebrow-gold">Layanan Terkait</p>
            <h2 className="mt-3 font-heading text-3xl font-bold text-white">Jelajahi layanan utama karoseri.</h2>
            <p className="mt-4 leading-7 text-white/62">
              Halaman area ini terhubung ke halaman layanan utama agar calon pelanggan mudah membandingkan jenis
              karoseri sebelum konsultasi.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {services.map((service) => (
              <Link key={service.slug} href={`/layanan/${service.slug}`} className="border border-white/10 px-4 py-3 text-sm font-bold text-white/72 transition hover:border-gold hover:text-gold">
                {service.title}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="gradient-soft-steel section-padding">
        <div className="site-container">
          <p className="eyebrow-gold">FAQ Lokal</p>
          <h2 className="mt-3 max-w-3xl font-heading text-3xl font-bold text-graphite">
            Pertanyaan seputar jasa karoseri truk {area.name}.
          </h2>
          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            {area.faqs.map((faq) => (
              <article key={faq.question} className="light-steel-panel p-6">
                <h3 className="font-heading text-lg font-bold text-graphite">{faq.question}</h3>
                <p className="mt-3 text-sm leading-7 text-neutral-600">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="gradient-industrial section-padding text-white">
        <div className="site-container grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="eyebrow-gold">Konsultasi WhatsApp</p>
            <h2 className="mt-3 max-w-3xl font-heading text-3xl font-bold sm:text-5xl">
              Butuh jasa karoseri truk untuk area {area.name}?
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-white/68">
              Kirim tipe kendaraan, lokasi, jenis karoseri, dan kebutuhan muatan. Tim kami akan membantu memberi
              arahan awal secara praktis melalui WhatsApp.
            </p>
          </div>
          <a href={whatsappUrl(whatsappMessage)} className="btn-cta">
            Konsultasi WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
