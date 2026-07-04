"use client";

import Image from "next/image";
import { useState } from "react";
import { whatsappUrl } from "@/lib/site";

type FeaturedProject = {
  title: string;
  category: string;
  image: string;
  alt: string;
};

type FeaturedProjectGalleryProps = {
  projects: FeaturedProject[];
};

const allProjectsLabel = "Semua";


export function FeaturedProjectGallery({ projects }: FeaturedProjectGalleryProps) {
  const [activeCategory, setActiveCategory] = useState(allProjectsLabel);
  const categories = [allProjectsLabel, ...Array.from(new Set(projects.map((project) => project.category)))];
  const filteredProjects = activeCategory === allProjectsLabel ? projects : projects.filter((project) => project.category === activeCategory);

  return (
    <>
      <div className="mt-8 border border-white/10 bg-white/[0.025] p-4 shadow-premium">
        <div className="flex flex-col gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="product-label">Filter Proyek</p>
          <p className="product-meta-label text-white/52">
            {filteredProjects.length} dari {projects.length} proyek
          </p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2" aria-label="Filter Produk Kami pilihan">
          {categories.map((category) => {
            const isActive = activeCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`product-filter-button border px-4 py-2 transition ${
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
        {filteredProjects.map((project) => (
          <a
            key={project.title}
            href={whatsappUrl(`Halo PT Anugerah Urip Tehnik 88, saya tertarik dengan ${project.title} dan ingin konsultasi spesifikasi karoseri.`)}
            className="product-card exclusive-card group block text-white transition"
            aria-label={`Konsultasi ${project.title} via WhatsApp`}
          >
            <div className="relative aspect-[4/3]">
              <Image src={project.image} alt={project.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover opacity-72 transition group-hover:scale-105 group-hover:opacity-90" />
              <div className="absolute inset-0 bg-gradient-to-t from-industrial-black via-industrial-black/45 to-transparent" />
              <div className="product-category-badge absolute left-5 top-5 border border-gold/50 bg-industrial-black/72 px-3 py-1">
                {project.category}
              </div>
              <div className="absolute bottom-0 p-5">
                <p className="eyebrow-gold product-label">Project</p>
                <h2 className="product-card-title mt-2">{project.title}</h2>
                <p className="product-cta-link mt-3">Konsultasi model ini</p>
              </div>
            </div>
          </a>
        ))}
      </div>
    </>
  );
}


