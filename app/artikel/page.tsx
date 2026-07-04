import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { articles } from "@/data/articles";
import { pageMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Artikel Karoseri Kendaraan Komersial",
  description: "Artikel karoseri kendaraan komersial dari PT Anugerah Urip Tehnik 88 tentang SRUT, truk tangki, wing box, box aluminium, regulasi, dan panduan memilih karoseri.",
  path: "/artikel"
});

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Artikel Karoseri"
        title="Panduan Karoseri untuk Pemilik Armada, Bisnis, dan Industri"
        description="Pelajari informasi penting seputar karoseri kendaraan komersial, regulasi SRUT, kapasitas truk tangki, pilihan material, dan cara menentukan spesifikasi yang tepat sebelum melakukan pemesanan."
      />
      <section className="site-dark-section py-16 text-white sm:py-20">
        <div className="site-container grid auto-rows-fr gap-5 md:grid-cols-2 xl:grid-cols-3">
          {articles.map((article) => (
            <Link key={article.slug} href={`/artikel/${article.slug}`} className="exclusive-card group flex min-h-full flex-col overflow-hidden text-white transition hover:-translate-y-1 hover:border-gold">
              <div className="relative aspect-[4/3]">
                <Image src={article.coverImage} alt={`Artikel ${article.title}`} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover opacity-75 transition group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-industrial-black via-industrial-black/42 to-transparent" />
                <span className="absolute left-5 top-5 border border-gold/50 bg-industrial-black/72 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-gold">
                  {article.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold text-gold">{article.date}</p>
                <h2 className="mt-3 font-heading text-xl font-bold leading-7 text-white">{article.title}</h2>
                <p className="mt-3 text-sm leading-7 text-white/64">{article.metaDescription}</p>
                <span className="mt-auto inline-block pt-5 text-sm font-bold text-gold">Baca panduan</span>
              </div>
            </Link>
          ))}
        </div>
        <div className="site-container mt-14 border border-gold/25 bg-white/[0.03] p-6 lg:flex lg:items-center lg:justify-between">
          <div>
            <p className="eyebrow-gold">Butuh Arahan Teknis?</p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-white">Diskusikan kebutuhan karoseri setelah membaca artikel</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/68">
              Kirim jenis kendaraan, kota, muatan, dan target penggunaan agar tim kami dapat membantu memberi rekomendasi awal.
            </p>
          </div>
          <a
            href={whatsappUrl("Halo PT Anugerah Urip Tehnik 88, saya membaca artikel karoseri dan ingin konsultasi kebutuhan armada.")}
            className="btn-cta mt-5 lg:mt-0"
          >
            Konsultasi WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
