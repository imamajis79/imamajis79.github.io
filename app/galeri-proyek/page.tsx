import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { ProjectGallery } from "@/components/project-gallery";
import { galleryItems } from "@/data/gallery";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Produk Kami Karoseri Kendaraan Komersial",
  description: "Produk Kami PT Anugerah Urip Tehnik 88 berisi referensi karoseri tangki, box besi aluminium, dump truck, self loader, crane truck, wing box, towing, water truck, fuel truck, custom, dan body repair truk.",
  path: "/galeri-proyek"
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Produk Kami"
        title="Referensi Pekerjaan Karoseri Kendaraan Komersial"
        description="Lihat referensi model karoseri ANUGERAH URIP TEHNIK 88 untuk tangki, box besi aluminium, dump truck, self loader, crane truck, wing box, skylift, towing, water truck, fuel truck, bak besi, mobil MBG, custom, dan body repair truk. Pilih kategori yang sesuai sebagai bahan awal konsultasi spesifikasi."
      />
      <ProjectGallery items={galleryItems} />
    </>
  );
}
