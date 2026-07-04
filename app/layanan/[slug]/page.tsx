import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb } from "@/components/breadcrumb";
import { JsonLd } from "@/components/json-ld";
import { articles } from "@/data/articles";
import { services } from "@/data/services";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/seo";
import { absoluteUrl, siteConfig, whatsappUrl } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

const processSteps = [
  ["Konsultasi kebutuhan", "Diskusikan jenis kendaraan, fungsi, kapasitas, dan target penggunaan karoseri."],
  ["Pemetaan spesifikasi", "Tim menyusun kebutuhan teknis, material, layout, dan opsi pengerjaan yang relevan."],
  ["Produksi karoseri", "Pengerjaan dilakukan dengan kontrol kualitas pada rangka, panel, aksesoris, dan finishing."],
  ["Pemeriksaan akhir", "Unit diperiksa sebelum serah terima agar siap digunakan untuk operasional."]
];


const consultationData = [
  ["Tipe kendaraan", "Merk, model, tahun, dan jenis chassis yang akan digunakan untuk pembuatan karoseri."],
  ["Fungsi operasional", "Jenis muatan, pola kerja harian, medan operasional, dan target penggunaan kendaraan."],
  ["Kapasitas target", "Estimasi kapasitas, dimensi, volume, atau kebutuhan teknis yang ingin dicapai."],
  ["Kebutuhan legalitas", "Arahan dokumen, SRUT, dan kelengkapan teknis dapat dikonsultasikan sejak awal."]
];

const boxProductModels = [
  {
    title: "Box Besi",
    text: "Pilihan box dengan konstruksi lebih kuat untuk kebutuhan distribusi barang, operasional harian, logistik, retail, dan armada yang membutuhkan daya tahan tinggi."
  },
  {
    title: "Box Aluminium",
    text: "Pilihan box yang lebih ringan untuk membantu efisiensi bobot kendaraan, cocok untuk pengiriman barang yang membutuhkan tampilan rapi dan perawatan lebih praktis."
  }
];

const boxSpecifications = [
  "Rangka box menyesuaikan jenis chassis dan target kapasitas muatan",
  "Panel dapat menggunakan besi, aluminium, atau kombinasi sesuai kebutuhan",
  "Lantai box disesuaikan dengan karakter barang dan pola bongkar muat",
  "Pintu belakang, pintu samping, engsel, dan pengunci dapat dibuat sesuai kebutuhan operasional",
  "Finishing cat dan branding armada dapat disesuaikan dengan identitas perusahaan",
  "Opsi tambahan meliputi ventilasi, rak, lampu, reflektor, side guard, dan aksesori pendukung"
];

const boxAdvantages = [
  "Konstruksi dibuat kuat dan rapi untuk mendukung aktivitas distribusi harian.",
  "Desain box dapat dikustom mengikuti ukuran chassis, jenis barang, dan kebutuhan bisnis.",
  "Ruang muat tertutup membantu menjaga barang lebih aman dari cuaca dan risiko kerusakan.",
  "Pilihan material besi atau aluminium memudahkan pelanggan menyesuaikan kebutuhan kualitas, bobot, dan anggaran.",
  "Harga tetap kompetitif tanpa mengabaikan ketelitian pengerjaan dan fungsi kendaraan.",
  "Konsultasi SRUT, legalitas, dan kebutuhan teknis dapat dibahas sejak awal sebelum produksi."
];

const tankModels = [
  "Tangki air bersih",
  "Tangki BBM dan solar",
  "Tangki CPO",
  "Tangki limbah cair",
  "Tangki chemical",
  "Tangki stainless food grade",
  "Tangki vacuum",
  "Tangki industri"
];

const tankSpecifications = [
  "Kapasitas tangki disesuaikan dengan chassis, jenis cairan, berat jenis muatan, dan kebutuhan operasional.",
  "Material tangki dapat menyesuaikan fungsi, seperti air bersih, BBM, solar, CPO, limbah cair, chemical, stainless, food grade, atau kebutuhan khusus.",
  "Bagian shell, dish end, manhole, valve, jalur pipa, tangga, railing, dan subframe dirancang agar aman dan mudah dirawat.",
  "Finishing dapat menggunakan cat industri sesuai kebutuhan armada, identitas perusahaan, dan kondisi kerja lapangan.",
  "Kebutuhan legalitas, dokumen teknis, dan SRUT dapat dikonsultasikan sejak awal sebelum proses produksi.",
  "Opsi tangki vacuum, tangki BBM, tangki solar, tangki stainless food grade, dan tangki kapasitas besar dapat dibahas sesuai kebutuhan industri."
];

const tankAdvantages = [
  "Kapasitas tangki dihitung berdasarkan kemampuan chassis dan target penggunaan.",
  "Material dipilih sesuai jenis cairan agar fungsi, keamanan, dan umur pakai lebih optimal.",
  "Struktur dudukan, subframe, dan distribusi beban diperhatikan untuk mendukung stabilitas kendaraan.",
  "Sistem pipa, valve, manhole, dan akses perawatan dapat dikustom sesuai kebutuhan kerja.",
  "Pengerjaan bisa menyesuaikan kebutuhan industri, distribusi, proyek, tambang, maupun tangki sesuai kebutuhan.",
  "Konsultasi harga, spesifikasi, SRUT, dan legalitas dapat diarahkan sejak awal agar kendaraan lebih siap digunakan.",
  "ANUGERAH URIP TEHNIK 88 siap membantu kebutuhan karoseri tangki bergaransi dan pengiriman ke seluruh Indonesia."
];

const bakBesiModels = [
  "Bak besi dropside",
  "Bak besi fixed side",
  "Bak besi pagar tinggi",
  "Bak Besi 3 Way",
  "Bak besi untuk material proyek",
  "Bak besi"
];

const bakBesiSpecifications = [
  "Dimensi bak menyesuaikan chassis, kapasitas muatan, dan kebutuhan operasional harian.",
  "Rangka bak, dinding bak, lantai plat atau bordes, engsel, dan pengunci dapat disesuaikan dengan karakter muatan.",
  "Dinding bak dapat dibuat lipat, tetap, atau menggunakan pagar tambahan untuk kebutuhan material tertentu.",
  "Hook pengaman muatan, reflektor, side guard, mud guard, dan aksesori operasional dapat ditambahkan sesuai kebutuhan.",
  "Finishing cat dapat mengikuti warna armada, identitas perusahaan, dan target penggunaan kendaraan."
];

const bakBesiAdvantages = [
  "Konstruksi kuat untuk mendukung angkut material, barang produksi, dan perlengkapan proyek.",
  "Desain sederhana, fungsional, dan mudah dirawat untuk penggunaan operasional harian.",
  "Tinggi dinding, sistem buka, lantai, dan pagar tambahan dapat dikustom sesuai jenis muatan.",
  "Cocok untuk perusahaan proyek, distribusi barang, usaha material, dan armada niaga.",
  "Harga tetap kompetitif dengan pengerjaan yang rapi dan menyesuaikan kebutuhan kendaraan.",
  "Konsultasi legalitas dan kebutuhan teknis dapat dibahas sejak awal sebelum produksi."
];

const wingBoxModels = [
  "Wing box logistik",
  "Wing box retail",
  "Wing box loading pallet",
  "Wing box distribusi gudang",
  "Wing box ekspedisi",
  "Wing box"
];

const wingBoxSpecifications = [
  "Dimensi wing box disesuaikan dengan chassis, volume muatan, kebutuhan pallet, dan target distribusi.",
  "Sistem bukaan samping model sayap dapat dibuat kanan kiri dengan mekanisme hidrolik atau sistem pendukung lain sesuai kebutuhan.",
  "Rangka, subframe, panel samping, panel atap, lantai, engsel, seal, dan pengunci dirancang untuk operasional armada niaga.",
  "Pintu belakang, akses loading, lampu, reflektor, side guard, dan aksesori keselamatan dapat disesuaikan dengan kebutuhan.",
  "Finishing cat dan branding armada dapat mengikuti identitas perusahaan, gudang, logistik, retail, atau ekspedisi."
];

const wingBoxAdvantages = [
  "Akses bukaan samping luas membantu proses loading dan unloading barang menjadi lebih cepat.",
  "Sangat cocok untuk armada logistik, distribusi retail, gudang, ekspedisi, dan pengiriman pallet.",
  "Desain karoseri wing box dapat dikustom mengikuti chassis, ukuran barang, dan pola bongkar muat.",
  "Tampilan kendaraan lebih modern dan profesional untuk memperkuat identitas armada perusahaan.",
  "Efisiensi waktu bongkar muat membantu meningkatkan produktivitas operasional harian.",
  "Konsultasi spesifikasi, estimasi, dan kebutuhan legalitas dapat dilakukan sebelum produksi."
];

const dumpTruckModels = [
  "Dump truck 4 kubik",
  "Dump truck proyek",
  "Dump truck tambang",
  "Dump truck pasir dan batu",
  "Dump truck konstruksi",
  "Dump truck"
];

const dumpTruckSpecifications = [
  "Volume bak dump menyesuaikan chassis, target muatan, dan karakter material yang diangkut.",
  "Subframe, titik tumpu, lantai bak, dinding bak, tailgate, dan pengunci dibuat sesuai kebutuhan beban kerja.",
  "Sistem hidrolik disesuaikan dengan kapasitas bak, sudut dumping, dan stabilitas kendaraan saat proses bongkar.",
  "Material bak dapat disesuaikan untuk kebutuhan pasir, batu, tanah, material proyek, atau pekerjaan tambang ringan.",
  "Finishing cat, reflektor, mud guard, side guard, dan aksesori keselamatan dapat mengikuti kebutuhan armada."
];

const dumpTruckAdvantages = [
  "Konstruksi bak dibuat kuat untuk mendukung pekerjaan proyek, konstruksi, material, dan kebutuhan angkut berat.",
  "Sistem hidrolik membantu proses bongkar material lebih cepat, efisien, dan praktis di lapangan.",
  "Desain karoseri dapat menyesuaikan chassis, volume target, tinggi dinding bak, dan jenis material angkut.",
  "Struktur subframe dan titik tumpu diperhatikan agar kendaraan lebih stabil saat bak diangkat.",
  "Cocok untuk perusahaan proyek, tambang, material bangunan, kontraktor, dan armada operasional harian.",
  "Konsultasi spesifikasi, estimasi biaya, dan kebutuhan legalitas dapat dibahas sejak awal sebelum produksi."
];

const relatedServiceGroups = [
  ["karoseri-tangki", "karoseri-water-truck-tambang", "karoseri-fuel-truck-tambang"],
  ["karoseri-box-besi-aluminium", "karoseri-wing-box", "karoseri-bak-besi"],
  ["karoseri-dump-truck", "karoseri-self-loader", "karoseri-crane-truck", "karoseri-skylift", "karoseri-towing-manual-hidrolik"],
  ["karoseri-mobil-mbg", "karoseri-custom", "jasa-body-repair-truk"]
];

function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

function getRelatedServices(slug: string) {
  const group = relatedServiceGroups.find((items) => items.includes(slug)) ?? [];
  const groupedServices = group
    .filter((itemSlug) => itemSlug !== slug)
    .map((itemSlug) => getService(itemSlug))
    .filter((service): service is NonNullable<ReturnType<typeof getService>> => Boolean(service));
  const fillerServices = services.filter(
    (service) => service.slug !== slug && !groupedServices.some((groupedService) => groupedService.slug === service.slug)
  );

  return [...groupedServices, ...fillerServices].slice(0, 4);
}

function getRelatedArticles(slug: string) {
  const matchedArticles = articles.filter((article) => article.relatedServices.includes(slug));
  const fallbackArticles = articles.filter((article) => !matchedArticles.some((matchedArticle) => matchedArticle.slug === article.slug));

  return [...matchedArticles, ...fallbackArticles].slice(0, 3);
}

function getServiceGalleryLabels(service: NonNullable<ReturnType<typeof getService>>) {
  if (service.slug === "karoseri-tangki") {
    return [
      "Karoseri Truk Tangki Trailer AUT 88",
      "Karoseri Truk Tangki Air 5.000 Liter AUT 88",
      "Karoseri Tangki Vacuum Crude Oil AUT 88",
      "Karoseri Truk Tangki Stainless Steel 5.000 Liter AUT 88"
    ];
  }

  if (service.slug === "karoseri-box-besi-aluminium") {
    return ["Produk Karoseri Box", "Model Box Besi & Aluminium"];
  }

  if (service.slug === "karoseri-self-loader") {
    return ["Produk Karoseri Self Loader", "Self Loader 30 Ton", "Model Self Loader Crane"];
  }

  if (service.slug === "karoseri-bak-besi") {
    return ["Produk Karoseri Bak Besi", "Model Bak Besi Sesuai Kebutuhan"];
  }

  if (service.slug === "karoseri-wing-box") {
    return ["Produk Karoseri Wing Box", "Model Wing Box Sesuai Kebutuhan"];
  }

  if (service.slug === "karoseri-crane-truck") {
    return ["Produk Karoseri Crane Truck", "Model Crane Truck Sesuai Kebutuhan"];
  }

  if (service.slug === "karoseri-skylift") {
    return ["Produk Karoseri SkyLift", "Mobil SkyLift", "Bengkel Karoseri SkyLift"];
  }

  if (service.slug === "karoseri-towing-manual-hidrolik") {
    return ["Produk Karoseri Towing Hidrolik", "Towing Hidrolik Baru", "Bengkel Karoseri Towing", "Platform Towing Hidrolik"];
  }

  if (service.slug === "karoseri-water-truck-tambang") {
    return ["Produk Water Truck Tambang", "Water Truck Dust Control", "Bengkel Karoseri Water Truck"];
  }

  if (service.slug === "karoseri-fuel-truck-tambang") {
    return ["Fuel Truck Engine Driven System", "Fuel Truck Hydraulic System", "Fuel Truck Direct Couple PTO"];
  }

  if (service.slug === "karoseri-mobil-mbg") {
    return ["Produk Mobil MBG", "Box Makan Bergizi Gratis", "Model Mobil MBG Custom"];
  }

  if (service.slug === "karoseri-custom") {
    return [
      "LPT Trailer",
      "Tangki Storage",
      "Lube Truck Service",
      "Logging Pole Trailer",
      "Truk Sampah Compactor",
      "Truk Compactor"
    ];
  }

  if (service.slug === "jasa-body-repair-truk") {
    return ["Bengkel Body Repair Truk", "Proses Repair Karoseri Truk"];
  }

  if (service.slug === "karoseri-dump-truck") {
    return ["Produk Karoseri Dump Truck", "Model Dump Truck Sesuai Kebutuhan"];
  }

  const modelName = service.title.replace("Karoseri ", "");

  return [`Produk ${service.title}`, `Model ${modelName}`, "Spesifikasi Teknis"];
}

function getServiceGalleryImage(service: NonNullable<ReturnType<typeof getService>>, label: string) {
  if (service.slug === "karoseri-tangki" && label === "Karoseri Truk Tangki Trailer AUT 88") {
    return "/images/karoseri-truk-tangki-trailer-aut-88.png";
  }

  if (service.slug === "karoseri-tangki" && label === "Karoseri Truk Tangki Air 5.000 Liter AUT 88") {
    return "/images/karoseri-truk-tangki-air-5000-liter-aut-88.png";
  }

  if (service.slug === "karoseri-tangki" && label === "Karoseri Tangki Vacuum Crude Oil AUT 88") {
    return "/images/karoseri-tangki-vacuum-crude-oil-aut-88.jpg";
  }

  if (service.slug === "karoseri-tangki" && label === "Karoseri Truk Tangki Stainless Steel 5.000 Liter AUT 88") {
    return "/images/karoseri-truk-tangki-stainless-steel-5000-liter-aut-88.png";
  }

  if (service.slug === "karoseri-box-besi-aluminium" && label === "Produk Karoseri Box") {
    return "/images/karoseri-box-besi-anugerah-urip-tehnik-88.jpg";
  }

  if (service.slug === "karoseri-box-besi-aluminium" && label === "Model Box Besi & Aluminium") {
    return "/images/model-box-besi-aluminium-karoseri-aut88.png";
  }

  if (service.slug === "karoseri-wing-box" && label === "Model Wing Box Sesuai Kebutuhan") {
    return "/images/karoseri-truk-wing-box-panjang-5-meter-aut88.jpg";
  }

  if (service.slug === "karoseri-dump-truck" && label === "Produk Karoseri Dump Truck") {
    return "/images/karoseri-dump-truck-4-kubik-aut88.jpg";
  }

  if (service.slug === "karoseri-dump-truck" && label === "Model Dump Truck Sesuai Kebutuhan") {
    return "/images/karoseri-dump-truck-kuning-aut88-jakarta.jpg";
  }

  if (service.slug === "karoseri-crane-truck" && label === "Produk Karoseri Crane Truck") {
    return "/images/jasa-pembuatan-karoseri-truk-crane-aut88.jpg";
  }

  if (service.slug === "karoseri-crane-truck" && label === "Model Crane Truck Sesuai Kebutuhan") {
    return "/images/karoseri-truk-crane-aut88.jpg";
  }

  if (service.slug === "karoseri-self-loader" && label === "Produk Karoseri Self Loader") {
    return "/images/karoseri-self-loader-crane-aut88.jpg";
  }

  if (service.slug === "karoseri-self-loader" && label === "Self Loader 30 Ton") {
    return "/images/karoseri-self-loader-30-ton-aut88.jpg";
  }

  if (service.slug === "karoseri-self-loader" && label === "Model Self Loader Crane") {
    return "/images/karoseri-truk-self-loader-crane-terbaik-aut88.jpg";
  }

  if (service.slug === "karoseri-skylift" && label === "Produk Karoseri SkyLift") {
    return "/images/jasa-pembuatan-karoseri-truk-skylift-aut88.jpg";
  }

  if (service.slug === "karoseri-skylift" && label === "Mobil SkyLift") {
    return "/images/karoseri-mobil-skylift-aut88.jpg";
  }

  if (service.slug === "karoseri-skylift" && label === "Bengkel Karoseri SkyLift") {
    return "/images/bengkel-karoseri-skylift-aut88.jpg";
  }

  if (service.slug === "karoseri-towing-manual-hidrolik" && label === "Produk Karoseri Towing Hidrolik") {
    return "/images/jasa-pembuatan-truk-towing-hidrolik-terbaik-aut88.jpg";
  }

  if (service.slug === "karoseri-towing-manual-hidrolik" && label === "Towing Hidrolik Baru") {
    return "/images/harga-karoseri-truk-towing-hidrolik-baru-aut88.jpg";
  }

  if (service.slug === "karoseri-towing-manual-hidrolik" && label === "Bengkel Karoseri Towing") {
    return "/images/bengkel-karoseri-truk-towing-hidrolik-berpengalaman-aut88.jpg";
  }

  if (service.slug === "karoseri-towing-manual-hidrolik" && label === "Platform Towing Hidrolik") {
    return "/images/karoseri-towing-hidrolik-aut88.jpg";
  }

  if (service.slug === "karoseri-water-truck-tambang" && label === "Produk Water Truck Tambang") {
    return "/images/karoseri-water-truck-hydraulic-power-system-aut88.png";
  }

  if (service.slug === "karoseri-water-truck-tambang" && label === "Water Truck Dust Control") {
    return "/images/karoseri-water-truck-direct-pto-power-system-aut88.png";
  }

  if (service.slug === "karoseri-water-truck-tambang" && label === "Bengkel Karoseri Water Truck") {
    return "/images/karoseri-water-truck-independent-power-system-aut88.png";
  }

  if (service.slug === "karoseri-fuel-truck-tambang" && label === "Produk Fuel Truck Tambang") {
    return "/images/karoseri-fuel-truck-engine-driven-system-aut88.png";
  }

  if (service.slug === "karoseri-fuel-truck-tambang" && label === "Fuel Truck Hydraulic System") {
    return "/images/karoseri-fuel-truck-hydraulic-system-aut88.png";
  }

  if (service.slug === "karoseri-fuel-truck-tambang" && label === "Fuel Truck Direct Couple PTO") {
    return "/images/karoseri-fuel-truck-direct-couple-pto-system-aut88.png";
  }

  if (service.slug === "karoseri-fuel-truck-tambang" && label === "Fuel Truck Engine Driven System") {
    return "/images/karoseri-fuel-truck-engine-driven-system-aut88.png";
  }

  if (service.slug === "karoseri-mobil-mbg" && label === "Produk Mobil MBG") {
    return "/images/jasa-pembuatan-mobil-box-makan-bergizi-gratis-aut88.jpg";
  }

  if (service.slug === "karoseri-mobil-mbg" && label === "Box Makan Bergizi Gratis") {
    return "/images/jasa-pembuatan-mobil-mbg-aut88.jpg";
  }

  if (service.slug === "karoseri-mobil-mbg" && label === "Model Mobil MBG Custom") {
    return "/images/karoseri-mobil-mbg-murah-aut88.jpg";
  }

  if (service.slug === "karoseri-custom" && label === "LPT Trailer") {
    return "/images/jasa-pembuatan-karoseri-lpt-trailer-aut88.jpg";
  }

  if (service.slug === "karoseri-custom" && label === "Tangki Storage") {
    return "/images/karoseri-tangki-storage-aut88.jpg";
  }

  if (service.slug === "karoseri-custom" && label === "Lube Truck Service") {
    return "/images/karoseri-lube-truck-service-tambang-aut88.jpg";
  }

  if (service.slug === "karoseri-custom" && label === "Logging Pole Trailer") {
    return "/images/karoseri-logging-pole-trailer-aut88.jpg";
  }

  if (service.slug === "karoseri-custom" && label === "Truk Sampah Compactor") {
    return "/images/karoseri-truk-sampah-compactor-aut88.jpg";
  }

  if (service.slug === "karoseri-custom" && label === "Truk Compactor") {
    return "/images/karoseri-truk-compactor-terbaik-aut88.jpg";
  }

  if (service.slug === "jasa-body-repair-truk" && label === "Bengkel Body Repair Truk") {
    return "/images/bengkel-body-repair-truk-murah-aut88.jpg";
  }

  if (service.slug === "jasa-body-repair-truk" && label === "Proses Repair Karoseri Truk") {
    return "/images/body-repair-truk-workshop-aut88.jpg";
  }

  return service.image;
}

export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    return {
      title: "Layanan Tidak Ditemukan"
    };
  }

  const path = `/layanan/${service.slug}`;

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: {
      canonical: path
    },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url: absoluteUrl(path),
      siteName: siteConfig.name,
      locale: "id_ID",
      type: "website",
      images: [
        {
          url: service.image,
          width: 1200,
          height: 800,
          alt: service.title
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: service.seoTitle,
      description: service.seoDescription,
      images: [service.image]
    },
    robots: {
      index: true,
      follow: true
    }
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);

  if (!service) {
    notFound();
  }

  const whatsappMessage = `Halo PT Anugerah Urip Tehnik 88, saya ingin konsultasi ${service.title}. Mohon dibantu arahan spesifikasi, estimasi kebutuhan, dan proses pemesanan.`;
  const galleryItems = getServiceGalleryLabels(service);
  const relatedServices = getRelatedServices(service.slug);
  const relatedArticles = getRelatedArticles(service.slug);
  const servicePath = `/layanan/${service.slug}`;
  const isBoxService = service.slug === "karoseri-box-besi-aluminium";
  const isTankService = service.slug === "karoseri-tangki";
  const isBakBesiService = service.slug === "karoseri-bak-besi";
  const isWingBoxService = service.slug === "karoseri-wing-box";
  const isDumpTruckService = service.slug === "karoseri-dump-truck";
  const isCraneTruckService = service.slug === "karoseri-crane-truck";
  const isFuelTruckService = service.slug === "karoseri-fuel-truck-tambang";

  return (
    <>
      <JsonLd data={serviceSchema(service.title, service.fullDescription, servicePath)} />
      <JsonLd data={faqSchema(service.faqs)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", url: "/" },
          { name: "Layanan", url: "/layanan" },
          { name: service.title, url: servicePath }
        ])}
      />

      <section className="relative overflow-hidden bg-industrial-black text-white">
        <Image src={service.image} alt={service.title} fill priority sizes="100vw" className="object-cover opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-r from-industrial-black via-graphite/90 to-industrial-black/30" />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-industrial-black to-transparent" />
        <div className="absolute inset-0 industrial-grid opacity-25" />
        <div className="site-container relative py-16 sm:py-20 lg:py-24">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Layanan", href: "/layanan" },
              { label: service.title }
            ]}
          />
          <p className="eyebrow-gold">Layanan Karoseri</p>
          <h1 className="hero-title-clean mt-4 text-4xl font-black sm:text-6xl">{service.title}</h1>
          <p className="hero-copy-clean mt-6">{service.shortDescription}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={whatsappUrl(whatsappMessage)} className="btn-cta">
              Minta Penawaran WhatsApp
            </a>
            <Link href="/layanan" className="inline-flex items-center justify-center border border-white/25 px-6 py-3 text-sm font-bold text-white transition hover:border-gold hover:text-gold">
              Lihat Semua Layanan
            </Link>
          </div>
        </div>
      </section>

      <section className="site-dark-section py-16 text-white sm:py-20 lg:py-24">
        <div className="site-container grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="eyebrow-gold">Ringkasan Layanan</p>
            <h2 className="section-title-premium mt-3">Solusi {service.title} yang dirancang untuk kerja lapangan legalitas dan efisiensi armada</h2>
          </div>
          <div className="exclusive-card p-6">
            <p className="body-copy-premium">{service.fullDescription}</p>
          </div>
        </div>
      </section>

      {isBoxService ? (
        <section className="site-dark-section py-16 text-white sm:py-20 lg:py-24">
          <div className="site-container">
            <div className="grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
              <div>
                <p className="eyebrow-gold">Produk Karoseri Box</p>
                <h2 className="section-title-premium mt-3">Produk Karoseri Box ANUGERAH URIP TEHNIK 88</h2>
                <p className="section-copy-premium mt-4">
                  PT ANUGERAH URIP TEHNIK 88 melayani pembuatan karoseri box untuk kendaraan niaga, distribusi barang, logistik, retail, dan operasional perusahaan. Setiap unit dapat disesuaikan dengan jenis chassis, karakter muatan, akses bongkar muat, serta kebutuhan tampilan armada agar kendaraan lebih fungsional dan siap bekerja.
                </p>
              </div>
              <div className="exclusive-card p-5 sm:p-6">
                <p className="eyebrow-gold">Model Karoseri Box</p>
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  {boxProductModels.map((model) => (
                    <article key={model.title} className="border border-white/10 bg-white/[0.025] p-5">
                      <span className="block h-1 w-10 bg-gold" />
                      <h3 className="card-title-premium mt-4">{model.title}</h3>
                      <p className="card-copy-premium mt-3">{model.text}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="exclusive-card p-5 sm:p-6">
                <p className="eyebrow-gold">Spesifikasi Teknis</p>
                <h3 className="mt-3 font-heading text-2xl font-extrabold leading-tight tracking-[0.02em] text-white">
                  Spesifikasi Teknis Karoseri Box ANUGERAH URIP TEHNIK 88
                </h3>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {boxSpecifications.map((specification) => (
                    <p key={specification} className="border-l border-gold/50 bg-white/[0.025] px-4 py-3 text-sm font-semibold leading-7 text-white/78">
                      {specification}
                    </p>
                  ))}
                </div>
              </div>

              <div className="exclusive-card p-5 sm:p-6">
                <p className="eyebrow-gold">Keunggulan Box</p>
                <h3 className="mt-3 font-heading text-2xl font-extrabold leading-tight tracking-[0.02em] text-white">
                  Keunggulan Karoseri Box ANUGERAH URIP TEHNIK 88
                </h3>
                <div className="mt-6 space-y-4">
                  {boxAdvantages.map((advantage) => (
                    <p key={advantage} className="card-copy-premium border-b border-white/10 pb-4 last:border-b-0 last:pb-0">
                      {advantage}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}

      <section className="site-dark-section py-14 text-white sm:py-16">
        <div className="site-container">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <p className="eyebrow-gold">Data Konsultasi</p>
              <h2 className="section-title-premium mt-3">Siapkan informasi awal agar rekomendasi {service.title} lebih tepat</h2>
              <p className="section-copy-premium mt-4">
                Semakin lengkap data yang dikirim, semakin mudah tim kami memberi arahan spesifikasi, estimasi kebutuhan, dan langkah pemesanan melalui WhatsApp.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {consultationData.map(([title, description]) => (
                <article key={title} className="exclusive-card p-5">
                  <span className="block h-1 w-10 bg-gold" />
                  <h3 className="card-title-premium mt-4">{title}</h3>
                  <p className="card-copy-premium mt-3">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="site-dark-section py-16 text-white sm:py-20 lg:py-24">
        <div className="site-container">
          <p className="eyebrow-gold">Keunggulan Layanan</p>
          <h2 className="section-title-premium mt-3 max-w-3xl">Keunggulan yang membantu kendaraan bekerja lebih aman rapi dan siap mendukung operasional bisnis</h2>
          <div className="mt-10 grid auto-rows-fr gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {service.benefits.map((benefit) => (
              <article key={benefit} className="light-steel-panel flex min-h-[120px] flex-col justify-between p-5">
                <span className="block h-1 w-10 bg-gold" />
                <h3 className="mt-4 font-heading text-base font-extrabold leading-7 text-white">{benefit}</h3>
              </article>
            ))}
          </div>
          <div className="mt-9">
            <Link href="/galeri-proyek" className="inline-flex items-center text-sm font-bold text-gold transition hover:text-white">
              Lihat semua Produk Kami
            </Link>
          </div>
        </div>
      </section>

      <section className="site-dark-section py-16 text-white sm:py-20 lg:py-24">
        <div className="site-container">
          <p className="eyebrow-gold">Spesifikasi Teknis</p>
          <h2 className="section-title-premium mt-3 max-w-3xl">Detail teknis disesuaikan dengan chassis jenis muatan rute kerja dan kebutuhan legalitas kendaraan</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {service.specifications.map((specification) => (
              <div key={specification} className="exclusive-card flex min-h-[92px] items-center px-5 py-4 text-sm font-bold leading-7 text-white/86 sm:text-[0.95rem]">
                {specification}
              </div>
            ))}
          </div>
          <div className="mt-8 border border-gold/25 bg-white/[0.03] p-5 sm:flex sm:items-center sm:justify-between">
            <p className="max-w-2xl text-sm font-medium leading-7 text-white/72">
              Belum yakin spesifikasi yang paling tepat? Kirim tipe kendaraan, kapasitas muatan, dan kota operasional agar tim kami bisa memberi arahan awal.
            </p>
            <a href={whatsappUrl(whatsappMessage)} className="btn-cta mt-4 sm:mt-0">
              Diskusi Spesifikasi
            </a>
          </div>
        </div>
      </section>

      <section className="site-dark-section py-16 text-white sm:py-20 lg:py-24">
        <div className="site-container">
          <p className="eyebrow-gold">Proses Pengerjaan</p>
          <h2 className="section-title-premium mt-3 max-w-3xl">Tahapan kerja dibuat jelas sejak konsultasi sampai serah terima</h2>
          <div className="mt-10 grid auto-rows-fr gap-4 md:grid-cols-4">
            {processSteps.map(([title, description], index) => (
              <article key={title} className="exclusive-card p-5">
                <span className="text-sm font-bold text-gold">0{index + 1}</span>
                <h3 className="card-title-premium mt-3">{title}</h3>
                <p className="card-copy-premium mt-3">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="site-dark-section py-16 text-white sm:py-20 lg:py-24">
        <div className="site-container">
          <p className="eyebrow-gold">Galeri Terkait</p>
          <h2 className="section-title-premium mt-3">Referensi visual untuk membantu menentukan bentuk fungsi dan finishing {service.title}</h2>
          <div className={`mt-10 grid gap-5 ${isBoxService || isTankService || isBakBesiService || isWingBoxService || isDumpTruckService || isCraneTruckService || isFuelTruckService ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
            {galleryItems.map((item) => {
              return (
                <article key={item} className="group overflow-hidden border border-black/8 bg-industrial-black text-white">
                  <div className="relative aspect-[4/3]">
                    <Image src={getServiceGalleryImage(service, item)} alt={`${item} ${service.title}`} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover opacity-72 transition group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-industrial-black via-industrial-black/35 to-transparent" />
                    <h3 className="absolute bottom-5 left-5 right-5 font-heading text-lg font-bold">{item}</h3>
                  </div>
                </article>
              );
            })}
          </div>

          {isTankService ? (
            <div className="mt-6 space-y-6">
              <article className="exclusive-card p-6 sm:p-7">
                <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
                  <div>
                    <p className="eyebrow-gold">Model Tangki</p>
                    <h3 className="mt-3 font-heading text-2xl font-extrabold leading-tight tracking-[0.02em] text-white">
                      Model Tangki Sesuai Kebutuhan
                    </h3>
                    <p className="card-copy-premium mt-4">
                      Pilihan model tangki dapat disesuaikan dengan jenis cairan, kapasitas, rute kerja, kebutuhan industri, dan arahan legalitas kendaraan.
                    </p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {tankModels.map((model) => (
                      <span key={model} className="border border-white/10 bg-white/[0.025] px-4 py-3 text-sm font-bold uppercase leading-6 tracking-[0.08em] text-white/78">
                        {model}
                      </span>
                    ))}
                  </div>
                </div>
              </article>

              <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
                <article className="exclusive-card p-6 sm:p-7">
                  <p className="eyebrow-gold">Spesifikasi Teknis Tangki</p>
                  <h3 className="mt-3 font-heading text-2xl font-extrabold leading-tight tracking-[0.02em] text-white">
                    Spesifikasi Teknis Karoseri Tangki ANUGERAH URIP TEHNIK 88
                  </h3>
                  <p className="body-copy-premium mt-5">
                    Spesifikasi karoseri tangki dibuat berdasarkan fungsi cairan, kapasitas, chassis, distribusi beban, sistem pipa, valve, akses perawatan, finishing, dan kebutuhan legalitas kendaraan. Setiap detail teknis perlu disesuaikan agar tangki aman digunakan, kuat untuk operasional, dan mudah dirawat dalam jangka panjang.
                  </p>
                  <div className="mt-6 grid gap-3">
                    {tankSpecifications.map((specification) => (
                      <p key={specification} className="border-l border-gold/50 bg-white/[0.025] px-4 py-3 text-sm font-semibold leading-7 text-white/76">
                        {specification}
                      </p>
                    ))}
                  </div>
                </article>

                <article className="exclusive-card p-6 sm:p-7">
                  <p className="eyebrow-gold">Keunggulan Tangki</p>
                  <h3 className="mt-3 font-heading text-2xl font-extrabold leading-tight tracking-[0.02em] text-white">
                    Keunggulan Karoseri Tangki ANUGERAH URIP TEHNIK 88
                  </h3>
                  <div className="mt-6 space-y-4">
                    {tankAdvantages.map((advantage) => (
                      <p key={advantage} className="card-copy-premium border-b border-white/10 pb-4 last:border-b-0 last:pb-0">
                        {advantage}
                      </p>
                    ))}
                  </div>
                </article>
              </div>
            </div>
          ) : null}

          {isBakBesiService ? (
            <div className="mt-6 space-y-6">
              <article className="exclusive-card p-6 sm:p-7">
                <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
                  <div>
                    <p className="eyebrow-gold">Model Bak Besi</p>
                    <h3 className="mt-3 font-heading text-2xl font-extrabold leading-tight tracking-[0.02em] text-white">
                      Model Bak Besi Sesuai Kebutuhan
                    </h3>
                    <p className="card-copy-premium mt-4">
                      Model bak besi dapat disesuaikan dengan jenis muatan, cara bongkar muat, medan operasional, dan kebutuhan usaha.
                    </p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {bakBesiModels.map((model) => (
                      <span key={model} className="border border-white/10 bg-white/[0.025] px-4 py-3 text-sm font-bold uppercase leading-6 tracking-[0.08em] text-white/78">
                        {model}
                      </span>
                    ))}
                  </div>
                </div>
              </article>

              <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
                <article className="exclusive-card p-6 sm:p-7">
                  <p className="eyebrow-gold">Spesifikasi Teknis Bak Besi</p>
                  <h3 className="mt-3 font-heading text-2xl font-extrabold leading-tight tracking-[0.02em] text-white">
                    Spesifikasi Teknis Karoseri Bak Besi ANUGERAH URIP TEHNIK 88
                  </h3>
                  <p className="body-copy-premium mt-5">
                    Spesifikasi karoseri bak besi dibuat berdasarkan kebutuhan angkut, ukuran chassis, tinggi dinding, sistem bukaan, jenis lantai, dan kebutuhan pengaman muatan. Setiap detail perlu disesuaikan agar kendaraan kuat, mudah digunakan, dan siap mendukung pekerjaan harian.
                  </p>
                  <div className="mt-6 grid gap-3">
                    {bakBesiSpecifications.map((specification) => (
                      <p key={specification} className="border-l border-gold/50 bg-white/[0.025] px-4 py-3 text-sm font-semibold leading-7 text-white/76">
                        {specification}
                      </p>
                    ))}
                  </div>
                </article>

                <article className="exclusive-card p-6 sm:p-7">
                  <p className="eyebrow-gold">Keunggulan Bak Besi</p>
                  <h3 className="mt-3 font-heading text-2xl font-extrabold leading-tight tracking-[0.02em] text-white">
                    Keunggulan Karoseri Bak Besi ANUGERAH URIP TEHNIK 88
                  </h3>
                  <div className="mt-6 space-y-4">
                    {bakBesiAdvantages.map((advantage) => (
                      <p key={advantage} className="card-copy-premium border-b border-white/10 pb-4 last:border-b-0 last:pb-0">
                        {advantage}
                      </p>
                    ))}
                  </div>
                </article>
              </div>
            </div>
          ) : null}

          {isWingBoxService ? (
            <div className="mt-6 space-y-6">
              <article className="exclusive-card p-6 sm:p-7">
                <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
                  <div>
                    <p className="eyebrow-gold">Model Wing Box</p>
                    <h3 className="mt-3 font-heading text-2xl font-extrabold leading-tight tracking-[0.02em] text-white">
                      Model Wing Box Sesuai Kebutuhan Distribusi
                    </h3>
                    <p className="card-copy-premium mt-4">
                      Model karoseri wing box dapat disesuaikan dengan kebutuhan logistik, retail, gudang, ekspedisi, loading pallet, dan distribusi barang volume besar.
                    </p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {wingBoxModels.map((model) => (
                      <span key={model} className="border border-white/10 bg-white/[0.025] px-4 py-3 text-sm font-bold uppercase leading-6 tracking-[0.08em] text-white/78">
                        {model}
                      </span>
                    ))}
                  </div>
                </div>
              </article>

              <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
                <article className="exclusive-card p-6 sm:p-7">
                  <p className="eyebrow-gold">Spesifikasi Teknis Wing Box</p>
                  <h3 className="mt-3 font-heading text-2xl font-extrabold leading-tight tracking-[0.02em] text-white">
                    Spesifikasi Teknis Karoseri Wing Box ANUGERAH URIP TEHNIK 88
                  </h3>
                  <p className="body-copy-premium mt-5">
                    Spesifikasi karoseri wing box dibuat berdasarkan kebutuhan loading cepat, ukuran chassis, volume muatan, jenis barang, sistem bukaan samping, panel, lantai, subframe, dan kebutuhan branding armada. Setiap detail teknis perlu disesuaikan agar truk wing box aman, rapi, dan efisien untuk operasional distribusi.
                  </p>
                  <div className="mt-6 grid gap-3">
                    {wingBoxSpecifications.map((specification) => (
                      <p key={specification} className="border-l border-gold/50 bg-white/[0.025] px-4 py-3 text-sm font-semibold leading-7 text-white/76">
                        {specification}
                      </p>
                    ))}
                  </div>
                </article>

                <article className="exclusive-card p-6 sm:p-7">
                  <p className="eyebrow-gold">Keunggulan Wing Box</p>
                  <h3 className="mt-3 font-heading text-2xl font-extrabold leading-tight tracking-[0.02em] text-white">
                    Keunggulan Karoseri Wing Box ANUGERAH URIP TEHNIK 88
                  </h3>
                  <div className="mt-6 space-y-4">
                    {wingBoxAdvantages.map((advantage) => (
                      <p key={advantage} className="card-copy-premium border-b border-white/10 pb-4 last:border-b-0 last:pb-0">
                        {advantage}
                      </p>
                    ))}
                  </div>
                </article>
              </div>
            </div>
          ) : null}

          {isDumpTruckService ? (
            <div className="mt-6 space-y-6">
              <article className="exclusive-card p-6 sm:p-7">
                <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
                  <div>
                    <p className="eyebrow-gold">Model Dump Truck</p>
                    <h3 className="mt-3 font-heading text-2xl font-extrabold leading-tight tracking-[0.02em] text-white">
                      Model Dump Truck Sesuai Kebutuhan Operasional
                    </h3>
                    <p className="card-copy-premium mt-4">
                      Model karoseri dump truck dapat disesuaikan dengan kebutuhan angkut material, volume bak, jenis chassis, sistem hidrolik, medan kerja, dan target penggunaan kendaraan.
                    </p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {dumpTruckModels.map((model) => (
                      <span key={model} className="border border-white/10 bg-white/[0.025] px-4 py-3 text-sm font-bold uppercase leading-6 tracking-[0.08em] text-white/78">
                        {model}
                      </span>
                    ))}
                  </div>
                </div>
              </article>

              <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
                <article className="exclusive-card p-6 sm:p-7">
                  <p className="eyebrow-gold">Spesifikasi Teknis Dump Truck</p>
                  <h3 className="mt-3 font-heading text-2xl font-extrabold leading-tight tracking-[0.02em] text-white">
                    Spesifikasi Teknis Karoseri Dump Truck ANUGERAH URIP TEHNIK 88
                  </h3>
                  <p className="body-copy-premium mt-5">
                    Spesifikasi karoseri dump truck dibuat berdasarkan kebutuhan angkut material curah, ukuran chassis, volume bak, sistem hidrolik, titik tumpu, struktur subframe, dan medan operasional. Setiap detail teknis perlu disesuaikan agar bak dump kuat, stabil, dan efisien untuk pekerjaan proyek maupun operasional harian.
                  </p>
                  <div className="mt-6 grid gap-3">
                    {dumpTruckSpecifications.map((specification) => (
                      <p key={specification} className="border-l border-gold/50 bg-white/[0.025] px-4 py-3 text-sm font-semibold leading-7 text-white/76">
                        {specification}
                      </p>
                    ))}
                  </div>
                </article>

                <article className="exclusive-card p-6 sm:p-7">
                  <p className="eyebrow-gold">Keunggulan Dump Truck</p>
                  <h3 className="mt-3 font-heading text-2xl font-extrabold leading-tight tracking-[0.02em] text-white">
                    Keunggulan Karoseri Dump Truck ANUGERAH URIP TEHNIK 88
                  </h3>
                  <div className="mt-6 space-y-4">
                    {dumpTruckAdvantages.map((advantage) => (
                      <p key={advantage} className="card-copy-premium border-b border-white/10 pb-4 last:border-b-0 last:pb-0">
                        {advantage}
                      </p>
                    ))}
                  </div>
                </article>
              </div>
            </div>
          ) : null}

          {isBoxService ? (
            <article className="exclusive-card mt-6 p-6 sm:p-7">
              <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
                <div>
                  <p className="eyebrow-gold">Spesifikasi Teknis Box</p>
                  <h3 className="mt-3 font-heading text-2xl font-extrabold leading-tight tracking-[0.02em] text-white">
                    Spesifikasi umum karoseri box dapat disesuaikan dengan kebutuhan armada.
                  </h3>
                </div>
                <div>
                  <p className="body-copy-premium">
                    Spesifikasi karoseri box mencakup rangka, panel, lantai, pintu, engsel, pengunci, finishing cat, dimensi sesuai chassis, serta aksesori pendukung operasional. Setiap detail dapat disesuaikan dengan jenis muatan, pola distribusi, kebutuhan keamanan barang, dan identitas armada perusahaan.
                  </p>
                  <div className="mt-6 grid gap-3 sm:grid-cols-3">
                    {["Rangka dan panel sesuai kebutuhan muatan", "Pintu, engsel, dan pengunci dapat dikustom", "Finishing dan branding mengikuti identitas armada"].map((item) => (
                      <p key={item} className="border-l border-gold/50 bg-white/[0.025] px-4 py-3 text-sm font-semibold leading-7 text-white/76">
                        {item}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ) : null}
        </div>
      </section>

      <section className="site-dark-section py-16 text-white sm:py-20 lg:py-24">
        <div className="site-container">
          <p className="eyebrow-gold">FAQ</p>
          <h2 className="section-title-premium mt-3 max-w-3xl">Pertanyaan yang sering ditanyakan sebelum memesan {service.title}</h2>
          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            {service.faqs.map((faq) => (
              <article key={faq.question} className="exclusive-card p-6">
                <h3 className="card-title-premium">{faq.question}</h3>
                <p className="card-copy-premium mt-3">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="site-dark-section py-16 text-white sm:py-20 lg:py-24">
        <div className="site-container">
          <p className="eyebrow-gold">Tautan Terkait</p>
          <h2 className="section-title-premium mt-3 max-w-3xl">Tautan terkait untuk membantu Anda membandingkan layanan melihat referensi proyek dan melanjutkan konsultasi</h2>

          <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="exclusive-card p-5 sm:p-6">
              <h3 className="font-heading text-xl font-extrabold leading-7 text-white">Layanan terkait</h3>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {relatedServices.map((relatedService) => (
                <Link key={relatedService.slug} href={`/layanan/${relatedService.slug}`} className="border border-white/10 bg-white/[0.025] p-4 transition hover:border-gold/60 hover:bg-gold/10">
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-gold">Layanan</span>
                  <h4 className="mt-2 font-heading text-base font-extrabold leading-6 text-white">{relatedService.title}</h4>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-white/64">{relatedService.shortDescription}</p>
                </Link>
              ))}
              </div>
            </div>

            <div className="grid gap-4">
              <Link href="/galeri-proyek" className="exclusive-card p-5 transition hover:-translate-y-1 hover:border-gold">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-gold">Produk Kami</span>
                <h4 className="card-title-premium mt-3">Lihat referensi hasil pekerjaan karoseri</h4>
                <p className="card-copy-premium mt-3">Gunakan galeri sebagai bahan diskusi bentuk, fungsi, dan finishing unit.</p>
              </Link>
              <Link href="/kontak" className="exclusive-card p-5 transition hover:-translate-y-1 hover:border-gold">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-gold">Kontak</span>
                <h4 className="card-title-premium mt-3">Konsultasi spesifikasi dan estimasi kebutuhan</h4>
                <p className="card-copy-premium mt-3">Kirim detail kendaraan, lokasi, dan target penggunaan agar rekomendasi lebih tepat.</p>
              </Link>
            </div>
          </div>

          <div className="mt-12">
            <h3 className="font-heading text-xl font-extrabold leading-7 text-white">Artikel terkait</h3>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {relatedArticles.map((article) => (
                <Link key={article.slug} href={`/artikel/${article.slug}`} className="exclusive-card p-5 transition hover:-translate-y-1 hover:border-gold">
                  <span className="text-xs font-bold text-gold">{article.date}</span>
                  <h4 className="card-title-premium mt-3">{article.title}</h4>
                  <p className="card-copy-premium mt-3">{article.metaDescription}</p>
                  <span className="mt-5 inline-block text-sm font-bold text-gold">Baca artikel</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="site-dark-section section-padding text-white">
        <div className="site-container grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="eyebrow-gold">Konsultasi Sekarang</p>
            <h2 className="mt-3 max-w-3xl font-heading text-3xl font-bold sm:text-5xl">
              Butuh {service.title} untuk armada Anda?
            </h2>
            <p className="mt-5 max-w-2xl leading-7 text-white/68">
              Kirim detail kendaraan, kota, kapasitas, dan kebutuhan karoseri. Tim kami siap membantu memberi arahan awal yang lebih tepat.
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



