import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { articles } from "@/data/articles";
import { services } from "@/data/services";
import { breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteConfig, whatsappUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

function getRelatedServices(serviceSlugs: string[]) {
  return serviceSlugs
    .map((slug) => services.find((service) => service.slug === slug))
    .filter((service): service is (typeof services)[number] => Boolean(service));
}

const articleActionPoints = [
  "Kirim tipe kendaraan dan kebutuhan operasional.",
  "Sebutkan kota, kapasitas, muatan, atau referensi bentuk.",
  "Tim kami bantu arahkan layanan karoseri yang paling sesuai."
];

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};

  return pageMetadata({
    title: article.title,
    description: article.metaDescription,
    path: `/artikel/${article.slug}`
  });
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const relatedServices = getRelatedServices(article.relatedServices);
  const whatsappMessage = `Halo PT Anugerah Urip Tehnik 88, saya membaca artikel "${article.title}" dan ingin konsultasi kebutuhan karoseri kendaraan komersial.`;
  const articlePath = `/artikel/${article.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    image: absoluteUrl(article.coverImage),
    datePublished: article.date,
    author: { "@type": "Organization", name: siteConfig.name },
    publisher: { "@type": "Organization", name: siteConfig.name },
    mainEntityOfPage: absoluteUrl(articlePath)
  };

  return (
    <>
      <JsonLd data={schema} />
      {article.faqs?.length ? <JsonLd data={faqSchema(article.faqs)} /> : null}
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Artikel", url: "/artikel" },
          { name: article.title, url: articlePath }
        ])}
      />

      <section className="site-dark-surface py-12 text-white sm:py-16 lg:py-20">
        <div className="site-container grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <p className="eyebrow-gold">{article.category}</p>
            <h1 className="hero-title-clean mt-4 text-3xl sm:text-5xl">
              {article.title}
            </h1>
            <p className="hero-copy-clean mt-5">{article.metaDescription}</p>
            <p className="mt-4 text-sm font-bold text-gold">{article.date}</p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden border border-white/10 bg-industrial-black">
            <Image src={article.coverImage} alt={`Cover artikel ${article.title}`} fill priority sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover opacity-82" />
            <div className="absolute inset-0 bg-gradient-to-t from-industrial-black/70 to-transparent" />
          </div>
        </div>
      </section>

      <article className="site-dark-section py-14 text-white sm:py-16 lg:py-20">
        <div className="site-container grid gap-10 lg:grid-cols-[290px_minmax(0,760px)] lg:justify-center lg:gap-12">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="exclusive-card border-gold/20 p-5 shadow-[0_18px_55px_rgba(0,0,0,0.28)] sm:p-6">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-gold">Daftar Isi</p>
              <nav className="mt-5 grid gap-2.5 text-sm font-bold leading-6 text-white/86" aria-label="Daftar isi artikel">
                {article.content.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="border-l border-white/12 bg-white/[0.025] px-3 py-2.5 transition hover:border-gold/70 hover:bg-gold/10 hover:text-gold"
                  >
                    {section.title}
                  </a>
                ))}
                {article.faqs?.length ? (
                  <a
                    href="#faq"
                    className="border-l border-white/12 bg-white/[0.025] px-3 py-2.5 transition hover:border-gold/70 hover:bg-gold/10 hover:text-gold"
                  >
                    FAQ
                  </a>
                ) : null}
              </nav>
            </div>
          </aside>

          <div className="space-y-12 lg:space-y-14">
            {article.content.map((section) => (
              <section key={section.id} id={section.id} className="scroll-mt-28 border-b border-white/10 pb-10 last:border-b-0">
                <h2 className="font-heading text-2xl font-extrabold leading-tight tracking-[0.02em] text-white sm:text-3xl">{section.title}</h2>
                <div className="body-copy-premium mt-6 space-y-5">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}

            <section className="exclusive-card border-gold/25 p-5 sm:p-6">
              <p className="eyebrow-gold">Arahan Setelah Membaca</p>
              <h2 className="mt-3 font-heading text-2xl font-extrabold leading-tight tracking-[0.02em] text-white sm:text-3xl">
                Ingin menyesuaikan informasi artikel ini dengan kebutuhan armada Anda?
              </h2>
              <p className="body-copy-premium mt-5">
                Setiap kendaraan memiliki kebutuhan berbeda. Untuk mendapatkan arahan yang lebih tepat, kirimkan data awal melalui WhatsApp agar tim PT Anugerah Urip Tehnik 88 dapat membantu membaca kebutuhan teknis, fungsi kendaraan, dan opsi karoseri yang sesuai.
              </p>
              <div className="mt-6 grid gap-3">
                {articleActionPoints.map((point) => (
                  <p key={point} className="border-l border-gold/50 bg-white/[0.025] px-4 py-3 text-sm font-semibold leading-7 text-white/78">
                    {point}
                  </p>
                ))}
              </div>
              <a href={whatsappUrl(whatsappMessage)} className="btn-cta mt-6">
                Konsultasi Artikel via WhatsApp
              </a>
            </section>

            <section className="scroll-mt-28">
              <p className="eyebrow-gold">Layanan Terkait</p>
              <h2 className="mt-3 font-heading text-2xl font-extrabold leading-tight tracking-[0.02em] text-white sm:text-3xl">Layanan karoseri yang relevan dengan panduan ini</h2>
              <div className="mt-7 grid gap-4 md:grid-cols-2">
                {relatedServices.map((service) => (
                  <Link key={service.slug} href={`/layanan/${service.slug}`} className="exclusive-card p-5 transition hover:-translate-y-1 hover:border-gold">
                    <span className="text-xs font-bold text-gold">Layanan Karoseri</span>
                    <h3 className="card-title-premium mt-3">{service.title}</h3>
                    <p className="card-copy-premium mt-3">{service.shortDescription}</p>
                    <span className="mt-5 inline-block text-sm font-bold text-gold">Lihat detail layanan</span>
                  </Link>
                ))}
              </div>
            </section>

            {article.faqs?.length ? (
              <section id="faq" className="scroll-mt-28">
                <p className="eyebrow-gold">FAQ</p>
                <h2 className="mt-3 font-heading text-2xl font-extrabold leading-tight tracking-[0.02em] text-white sm:text-3xl">Pertanyaan yang sering ditanyakan</h2>
                <div className="mt-7 grid gap-4">
                  {article.faqs.map((faq) => (
                    <article key={faq.question} className="exclusive-card p-6">
                      <h3 className="card-title-premium">{faq.question}</h3>
                      <p className="card-copy-premium mt-3">{faq.answer}</p>
                    </article>
                  ))}
                </div>
              </section>
            ) : null}
          </div>
        </div>
      </article>

      <section className="gradient-industrial section-padding text-white">
        <div className="site-container grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="eyebrow-gold">Konsultasi WhatsApp</p>
            <h2 className="mt-3 max-w-3xl font-heading text-3xl font-bold sm:text-5xl">
              Ingin menerapkan panduan ini pada kebutuhan armada Anda?
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-white/68">
              Kirim jenis kendaraan, kota, muatan, dan target penggunaan. Tim kami akan membantu memberi arahan awal yang lebih tepat.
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
