"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { GalleryItem } from "@/data/gallery";
import { galleryCategories } from "@/data/gallery";
import { whatsappUrl } from "@/lib/site";

const initialVisibleItems = 6;
const visibleIncrement = 6;
const allCategoriesLabel = "Semua Model Karoseri";

type ProjectGalleryProps = {
  items: GalleryItem[];
};

export function ProjectGallery({ items }: ProjectGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<string>(allCategoriesLabel);
  const [visibleCount, setVisibleCount] = useState(initialVisibleItems);
  const [previewItem, setPreviewItem] = useState<GalleryItem | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === allCategoriesLabel) return items;
    return items.filter((item) => item.category === activeCategory);
  }, [activeCategory, items]);

  const visibleItems = filteredItems.slice(0, visibleCount);
  const hasMoreItems = visibleCount < filteredItems.length;

  function selectCategory(category: string) {
    setActiveCategory(category);
    setVisibleCount(initialVisibleItems);
    setPreviewItem(null);
  }

  return (
    <>
      <section className="site-dark-section section-padding text-white">
        <div className="site-container">
          <div className="max-w-3xl">
            <p className="eyebrow-gold product-label">Produk Kami</p>
            <h2 className="product-section-title mt-3">
              Pilih referensi model karoseri sesuai kebutuhan armada.
            </h2>
            <p className="product-section-description mt-4">
              Lihat contoh model karoseri sebagai referensi awal sebelum berdiskusi dengan tim kami melalui WhatsApp.
            </p>
          </div>

          <div className="mt-8 border border-white/10 bg-white/[0.025] p-4 shadow-premium">
            <div className="flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="product-label">Filter Produk Kami</p>
              <p className="product-meta-label text-white/52">
                {filteredItems.length} referensi tersedia
              </p>
            </div>
            <div className="mt-4 columns-1 gap-3 sm:columns-2 lg:columns-3" aria-label="Filter layanan Produk Kami">
              {[allCategoriesLabel, ...galleryCategories].map((category) => {
                const isActive = activeCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => selectCategory(category)}
                    className={`product-filter-button mb-2 block w-full break-inside-avoid border px-4 py-3 text-left transition ${
                      isActive
                        ? "border-gold bg-gold text-industrial-black shadow-gold"
                        : "border-white/10 bg-industrial-black/35 text-white/72 hover:border-gold hover:text-gold"
                    }`}
                    aria-pressed={isActive}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item) => (
              <article key={item.id} className="product-card group overflow-hidden text-white">
                <button type="button" onClick={() => setPreviewItem(item)} className="block w-full text-left" aria-label={`Preview ${item.title}`}>
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover opacity-78 transition duration-500 group-hover:scale-105 group-hover:opacity-95"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-industrial-black via-industrial-black/35 to-transparent" />
                    <div className="product-category-badge absolute left-5 top-5 border border-gold/50 bg-industrial-black/70 px-3 py-1">
                      {item.category}
                    </div>
                    <div className="absolute bottom-0 p-5">
                      <h3 className="product-card-title">{item.title}</h3>
                      <p className="product-card-description mt-2">{item.location}</p>
                    </div>
                  </div>
                </button>
                <div className="product-card-footer border-t border-white/10">
                  <Link href={`/galeri-proyek/${item.id}`} className="product-cta-link inline-flex transition hover:text-white">
                    Lihat Spesifikasi
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {hasMoreItems ? (
            <div className="mt-10 flex justify-center">
              <button type="button" onClick={() => setVisibleCount((count) => count + visibleIncrement)} className="btn-cta product-cta-button">
                Tampilkan Lebih Banyak
              </button>
            </div>
          ) : null}

          <p className="mt-6 text-center text-sm text-white/45">
            Menampilkan {visibleItems.length} dari {filteredItems.length} referensi proyek.
          </p>

          <div className="mt-10 border border-gold/25 bg-white/[0.03] p-6 lg:flex lg:items-center lg:justify-between">
            <div>
              <p className="eyebrow-gold product-label">Konsultasi Proyek</p>
              <h2 className="product-card-title mt-2">Punya referensi karoseri yang ingin dibuat?</h2>
              <p className="product-card-description mt-3 max-w-2xl">
                Kirim kategori karoseri, tipe kendaraan, kota, dan contoh referensi agar tim kami bisa memberi arahan awal.
              </p>
            </div>
            <a
              href={whatsappUrl("Halo PT Anugerah Urip Tehnik 88, saya melihat Produk Kami dan ingin konsultasi pembuatan karoseri kendaraan komersial.")}
              className="btn-cta product-cta-button mt-5 lg:mt-0"
            >
              Konsultasi WhatsApp
            </a>
          </div>
        </div>
      </section>

      {previewItem ? (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/82 p-4" role="dialog" aria-modal="true" aria-label={`Preview ${previewItem.title}`}>
          <button type="button" className="absolute inset-0 cursor-default" aria-label="Tutup preview" onClick={() => setPreviewItem(null)} />
          <div className="relative w-full max-w-5xl overflow-hidden border border-white/12 bg-industrial-black text-white shadow-premium">
            <button
              type="button"
              onClick={() => setPreviewItem(null)}
              className="product-ghost-button absolute right-4 top-4 z-10 border border-white/20 bg-industrial-black/80 px-3 py-2 text-white transition hover:border-gold hover:text-gold"
            >
              Tutup
            </button>
            <div className="relative aspect-[16/10]">
              <Image src={previewItem.image} alt={previewItem.alt} fill sizes="100vw" className="object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-industrial-black via-industrial-black/72 to-transparent p-6">
                <p className="eyebrow-gold product-label">{previewItem.category}</p>
                <h3 className="product-card-title mt-2">{previewItem.title}</h3>
                <p className="product-card-description mt-2">{previewItem.location}</p>
                <Link href={`/galeri-proyek/${previewItem.id}`} className="product-cta-link mt-5 inline-flex transition hover:text-white">
                  Lihat Spesifikasi
                </Link>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}



