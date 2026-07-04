import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { galleryItems } from "@/data/gallery";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";
import { absoluteUrl, whatsappUrl } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

function getProject(slug: string) {
  return galleryItems.find((item) => item.id === slug);
}

function getSpecificationHeading(project: NonNullable<ReturnType<typeof getProject>>) {
  const groups = project.specificationGroups?.map((group) => group.title).slice(0, 3) ?? [];
  const groupText = groups.length ? ` mencakup ${groups.join(" ")}` : "";
  const categoryText = project.category === "Karoseri Custom" ? "karoseri" : project.category.toLowerCase();

  return `Spesifikasi teknis ${project.title} disusun sesuai fungsi ${categoryText}${groupText} sesuai jenis chassis kapasitas dan kebutuhan operasional`;
}

function getSpecificationItemCount(project: NonNullable<ReturnType<typeof getProject>>) {
  return project.specificationGroups?.reduce((total, group) => total + group.items.length, 0) ?? 0;
}

function splitSpecificationItem(item: string) {
  const separatorIndex = item.indexOf(":");

  if (separatorIndex === -1) {
    return {
      label: "Spesifikasi",
      value: item
    };
  }

  return {
    label: item.slice(0, separatorIndex).trim(),
    value: item.slice(separatorIndex + 1).trim()
  };
}

function renderSpecificationValue(value: string): ReactNode {
  const numberPattern = /(-?\d+(?:[.,]\d+)*(?:\s?(?:liter|mm|cm|m3\/jam|bar|inci|ton|kg|meter|volt|ampere|%))?)/gi;
  const technicalNumberPattern = /^-?\d+(?:[.,]\d+)*(?:\s?(?:liter|mm|cm|m3\/jam|bar|inci|ton|kg|meter|volt|ampere|%))?$/i;
  const parts = value.split(numberPattern);

  return parts.map((part, index) => {
    if (!part) return null;

    return technicalNumberPattern.test(part) ? (
      <span key={`${part}-${index}`} className="spec-number">
        {part}
      </span>
    ) : (
      part
    );
  });
}

export function generateStaticParams() {
  return galleryItems.map((item) => ({ slug: item.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return pageMetadata({
    title: `${project.title} | Produk Kami`,
    description:
      project.description ??
      `Detail produk ${project.title} dari PT Anugerah Urip Tehnik 88 untuk referensi pembuatan karoseri kendaraan komersial.`,
    path: `/galeri-proyek/${project.id}`
  });
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const projectPath = `/galeri-proyek/${project.id}`;
  const whatsappMessage = `Halo PT Anugerah Urip Tehnik 88, saya melihat Produk Kami ${project.title} dan ingin konsultasi spesifikasi karoseri.`;
  const relatedProjects = galleryItems.filter((item) => item.id !== project.id).slice(0, 3);
  const specificationItemCount = getSpecificationItemCount(project);
  const specificationGroupCount = project.specificationGroups?.length ?? 0;
  const specificationBadges = ["DESAIN TEKNIS", "SRUT READY", "MATERIAL TERPILIH", "QC PRODUKSI", "SIAP OPERASIONAL"];

  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description ?? project.location,
    image: absoluteUrl(project.image),
    url: absoluteUrl(projectPath)
  };

  return (
    <>
      <JsonLd data={schema} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Produk Kami", url: "/galeri-proyek" },
          { name: project.title, url: projectPath }
        ])}
      />

      <section className="product-detail-hero relative overflow-hidden bg-industrial-black text-white">
        <Image src={project.image} alt={project.alt} fill priority sizes="100vw" className="product-detail-hero-image object-cover" />
        <div className="product-detail-hero-overlay absolute inset-0" />
        <div className="absolute inset-0 industrial-grid opacity-20" />
        <div className="site-container relative py-20 sm:py-24">
          <div className="product-hero-shell">
            <div className="max-w-5xl">
              <p className="eyebrow-gold product-label">Produk Kami / {project.category}</p>
              <h1 className="product-title mt-4 max-w-5xl text-4xl sm:text-6xl">{project.title}</h1>
              <p className="product-description mt-6 max-w-4xl">{project.description ?? project.location}</p>
            </div>

            <div className="mt-9 grid gap-3 sm:grid-cols-3">
              <div className="detail-metric-card">
                <span className="detail-metric-label product-label">Kategori Produk</span>
                <strong className="detail-metric-value product-detail-text">{project.category}</strong>
              </div>
              <div className="detail-metric-card">
                <span className="detail-metric-label product-label">Cakupan Spesifikasi</span>
                <strong className="detail-metric-value product-detail-text">
                  {specificationGroupCount} bagian / {specificationItemCount} poin
                </strong>
              </div>
              <div className="detail-metric-card">
                <span className="detail-metric-label product-label">Aplikasi Utama</span>
                <strong className="detail-metric-value product-detail-text">{project.location}</strong>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={whatsappUrl(whatsappMessage)} className="btn-cta product-cta-button">
                Konsultasi Spesifikasi
              </a>
              <Link href="/galeri-proyek" className="product-secondary-cta inline-flex items-center justify-center border border-white/25 px-6 py-3 text-white transition hover:border-gold hover:text-gold">
                Kembali ke Produk Kami
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="site-dark-section section-padding text-white">
        <div className="site-container grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div className="premium-panel p-6 sm:p-8">
            <p className="eyebrow-gold product-label">Ringkasan Teknis</p>
            <h2 className="section-title-premium mt-3">Spesifikasi teknis dan referensi kebutuhan</h2>
            <p className="product-description mt-5">
              Data spesifikasi dapat disesuaikan kembali berdasarkan chassis, fungsi operasional, kapasitas, kebutuhan legalitas kendaraan, serta standar kerja yang digunakan pada unit.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="product-detail-note">
                <span className="product-detail-note-label product-label">Format Penyajian</span>
                <p className="product-detail-note-copy product-detail-text">
                  Disusun seperti katalog teknis untuk membantu proses konsultasi, evaluasi kebutuhan, dan penyusunan spesifikasi awal.
                </p>
              </div>
              <div className="product-detail-note">
                <span className="product-detail-note-label product-label">Fleksibilitas Produksi</span>
                <p className="product-detail-note-copy product-detail-text">
                  Setiap detail tetap bisa disesuaikan dengan kapasitas, material, sistem kerja, dan kebutuhan lapangan pengguna.
                </p>
              </div>
            </div>
          </div>

          <div className="premium-panel p-3 sm:p-4">
            <div className="relative aspect-[16/11] overflow-hidden border border-white/10 bg-industrial-black">
              <Image src={project.image} alt={project.alt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-white/10 pt-4">
              <span className="product-chip product-label">{project.category}</span>
              <span className="product-chip product-label">{project.location}</span>
            </div>
          </div>
        </div>
      </section>

      {project.specificationGroups?.length ? (
        <section className="product-spec-section site-dark-section section-padding text-white">
          <div className="site-container">
            <span className="catalogue-spec-kicker">SPESIFIKASI TEKNIS</span>
            <span className="catalogue-spec-rule" aria-hidden="true" />
            <h2 className="section-title-premium mt-5 max-w-5xl">{getSpecificationHeading(project)}</h2>
            <p className="product-description mt-5 max-w-3xl">
              Setiap poin di bawah ini dapat dijadikan acuan awal sebelum penyesuaian detail berdasarkan fungsi unit, kapasitas, dan kebutuhan operasional lapangan.
            </p>
            <div className="catalogue-spec-badges mt-6" aria-label="Badge spesifikasi produk">
              {specificationBadges.map((badge) => (
                <span key={badge} className="catalogue-spec-badge">
                  {badge}
                </span>
              ))}
            </div>
            <div className="product-spec-grid mt-10">
              {project.specificationGroups.map((group, index) => (
                <article key={group.title} className="spec-card">
                  <div className="flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <span className="catalogue-spec-kicker">SPESIFIKASI PRODUK</span>
                      <span className="catalogue-spec-rule" aria-hidden="true" />
                      <span className="product-spec-index mt-4">Bagian {String(index + 1).padStart(2, "0")}</span>
                      <h3 className="spec-heading mt-2">{group.title}</h3>
                    </div>
                    <span className="catalogue-spec-badge shrink-0">{group.items.length} poin</span>
                  </div>
                  <div className="spec-table" role="table" aria-label={`Spesifikasi ${group.title}`}>
                    {group.items.map((item) => {
                      const specification = splitSpecificationItem(item);

                      return (
                        <div key={item} className="spec-row" role="row">
                          <span className="spec-label" role="cell">
                            {specification.label}
                          </span>
                          <span className="spec-value" role="cell">
                            {renderSpecificationValue(specification.value)}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="site-dark-section section-padding text-white">
        <div className="site-container grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="premium-panel p-6 sm:p-8">
            <p className="eyebrow-gold product-label">Konsultasi Produk</p>
            <h2 className="section-title-premium mt-3 max-w-3xl sm:text-5xl">Ingin membuat unit dengan spesifikasi serupa</h2>
            <p className="product-description mt-5 max-w-2xl">
              Kirim tipe kendaraan, kapasitas, kota operasional, dan kebutuhan tambahan agar tim kami dapat memberi arahan awal.
            </p>
          </div>
          <a href={whatsappUrl(whatsappMessage)} className="btn-cta product-cta-button">
            Chat WhatsApp
          </a>
        </div>
      </section>

      <section className="site-dark-section section-padding text-white">
        <div className="site-container">
          <p className="eyebrow-gold product-label">Referensi Lain</p>
          <h2 className="section-title-premium mt-3">Produk Kami terkait</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {relatedProjects.map((item) => (
              <Link key={item.id} href={`/galeri-proyek/${item.id}`} className="product-card exclusive-card group overflow-hidden transition">
                <div className="relative aspect-[4/3]">
                  <Image src={item.image} alt={item.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover opacity-78 transition group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-industrial-black via-industrial-black/35 to-transparent" />
                  <div className="absolute bottom-0 p-5">
                    <p className="eyebrow-gold product-label">{item.category}</p>
                    <h3 className="product-card-title mt-2">{item.title}</h3>
                    <p className="product-card-description mt-2">{item.location}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}






