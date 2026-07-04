import Image from "next/image";
import Link from "next/link";
import { FeaturedProjectGallery } from "@/components/featured-project-gallery";
import { JsonLd } from "@/components/json-ld";
import { SectionHeader } from "@/components/section";
import { projects } from "@/data/content";
import { services } from "@/data/services";
import { faqSchema, organizationSchema, websiteSchema } from "@/lib/seo";
import { siteConfig, whatsappUrl } from "@/lib/site";

const trustItems = [
  "Berpengalaman puluhan tahun",
  "Material berkualitas",
  "Garansi pengerjaan",
  "SRUT lengkap & Harga Kompetitif",
  "Tepat waktu",
  "Melayani seluruh Indonesia"
];

const advantages = [
  {
    title: "Engineering presisi",
    text: "Setiap desain karoseri disesuaikan dengan chassis, fungsi kendaraan, beban kerja, dan kebutuhan operasional lapangan."
  },
  {
    title: "Material dan produksi terukur",
    text: "Pemilihan material, rangka, panel, hidrolik, dan finishing dibuat untuk mendukung ketahanan armada komersial."
  },
  {
    title: "Konsultasi jelas sejak awal",
    text: "Tim membantu memetakan kebutuhan, spesifikasi, estimasi, dan opsi pengerjaan agar keputusan lebih terarah."
  },
  {
    title: "Harga Kompetitif",
    text: "Harga dirancang tetap kompetitif tanpa mengurangi kualitas material, konstruksi, dan ketelitian pengerjaan."
  }
];

const orderFlow = [
  ["Konsultasi", "Ceritakan jenis kendaraan, fungsi, dimensi, dan kebutuhan operasional."],
  ["Survey kebutuhan", "Tim meninjau spesifikasi chassis, muatan, material, dan target penggunaan."],
  ["Penawaran", "Anda menerima rekomendasi teknis, estimasi biaya, dan lingkup pekerjaan."],
  ["Produksi", "Pembuatan karoseri dilakukan dengan kontrol kualitas dan komunikasi berkala."],
  ["Serah terima", "Unit diperiksa bersama sebelum digunakan untuk kebutuhan operasional."]
];

const testimonials = [
  {
    quote:
      "Kami sangat puas dengan hasil pengerjaan karoseri dari PT ANUGERAH URIP TEHNIK 88. Kualitas konstruksi sangat baik, pengerjaan rapi, kuat, dan sesuai spesifikasi yang kami butuhkan. Hasilnya bahkan melebihi ekspektasi. Yang paling menarik, harga yang ditawarkan sangat kompetitif tanpa mengurangi kualitas. Proses pengerjaan juga tepat waktu dan didukung tim yang profesional. PT ANUGERAH URIP TEHNIK 88 layak menjadi pilihan utama untuk kebutuhan karoseri kendaraan niaga.",
    name: "Haryo Turyono",
    role: "Komisaris PT Samui Subur Sukses",
    logo: "/images/logo-samui-subur-sukses.png",
    logoFrame: "h-28 w-28 sm:h-32 sm:w-32"
  },
  {
    quote:
      "PT ANUGERAH URIP TEHNIK 88 memberikan kualitas karoseri yang sangat memuaskan dengan standar pengerjaan yang rapi, kuat, dan profesional. Dari sisi harga juga sangat kompetitif dibandingkan kualitas yang diberikan. Kami melihat komitmen tinggi terhadap mutu, ketepatan waktu, dan kepuasan pelanggan. Sangat layak menjadi mitra terpercaya untuk kebutuhan karoseri kendaraan niaga.",
    name: "Jaya Wardani",
    role: "Chief Marketing Officer PT Mustika Prima Berlian - Authorized Dealer Mitsubishi",
    logo: "/images/logo-mustika-prima-berlian.png",
    logoFrame: "h-24 w-full max-w-[270px] sm:h-28"
  }
];

const workshopVideo = {
  embedUrl: "https://www.youtube.com/embed/OWPv4p2tX7Y?rel=0&modestbranding=1"
};


const faqs = [
  ["Apakah bisa membuat karoseri custom?", "Bisa. Kebutuhan karoseri dapat disesuaikan dengan chassis, fungsi kendaraan, dimensi, dan pola kerja armada."],
  ["Apakah pekerjaan bergaransi?", "Ya, pekerjaan dapat disertai garansi sesuai jenis pekerjaan, material, dan kesepakatan teknis."],
  ["Bagaimana cara konsultasi cepat?", "Klik tombol WhatsApp dan kirim informasi kendaraan, kota, serta kebutuhan karoseri yang ingin dibuat."]
];

export default function Home() {
  const faqItems = faqs.map(([question, answer]) => ({ question, answer }));
  const homepageWhatsappMessage = "Halo PT Anugerah Urip Tehnik 88, saya ingin konsultasi karoseri kendaraan komersial.";

  return (
    <>
      <JsonLd data={organizationSchema()} />
      <JsonLd data={websiteSchema()} />
      <JsonLd data={faqSchema(faqItems)} />

      <section className="relative min-h-[calc(100vh-73px)] overflow-hidden site-dark-surface text-white">
        <Image
          src="/images/hero-workshop-wingbox.jpg"
          alt="Workshop pembuatan karoseri kendaraan komersial PT Anugerah Urip Tehnik 88"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(102deg,rgba(6,8,11,0.92)_0%,rgba(15,19,24,0.86)_32%,rgba(38,43,50,0.72)_58%,rgba(12,14,17,0.58)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(228,232,238,0.08)_0%,transparent_22%,rgba(0,0,0,0.22)_56%,rgba(4,5,7,0.52)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_74%_18%,rgba(214,168,79,0.14),transparent_26rem)]" />
        <div className="absolute inset-0 industrial-grid opacity-[0.14]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent" />
        <div className="absolute bottom-0 left-0 h-28 w-full bg-gradient-to-t from-industrial-black via-industrial-black/72 to-transparent" />
        <div className="site-container hero-content relative">
          <div className="hero-grid">
            <div className="hero-heading-col">
              <p className="hero-home-label">SPESIALIS KAROSERI KENDARAAN KOMERSIAL</p>
              <h1 className="hero-home-title smooth-fade-up mt-5">
                Mitra <span className="text-gold">Terbaik &amp; Terpercaya</span> untuk Pembuatan Karoseri Kendaraan Komersial
              </h1>
              <div className="hero-actions mt-9 flex flex-col gap-3 sm:flex-row">
                <a href={whatsappUrl(homepageWhatsappMessage)} className="hero-cta-primary">
                  Konsultasi WhatsApp
                </a>
                <Link href="/layanan" className="inline-flex items-center justify-center border border-white/18 bg-industrial-black/22 px-6 py-3 text-sm font-bold text-white/84 backdrop-blur-sm transition hover:border-gold hover:text-gold">
                  Lihat Layanan Kami
                </Link>
              </div>
            </div>
            <div className="hero-copy-col">
              <p className="hero-home-copy">
                Karoseri Anugerah Urip Tehnik 88 menghadirkan solusi karoseri berkualitas tinggi yang dirancang untuk memberikan kekuatan, keamanan, dan keandalan maksimal. Dengan pengalaman panjang, tenaga profesional, material berstandar, serta legalitas resmi, kami siap menjadi mitra terpercaya yang membantu meningkatkan produktivitas armada dan mendorong kesuksesan bisnis Anda.
              </p>
              <p className="hero-home-quote mt-7">
                <span className="bg-gradient-to-r from-champagne via-gold to-soft-gold bg-clip-text text-transparent">
                  &quot;Kami siap memberikan bukti nyata, bukan sekadar janji.&quot;
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="site-dark-section py-4 text-white">
        <div className="site-container grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {trustItems.map((item) => (
            <span key={item} className="metallic-trust-card">
              <span className="metallic-trust-text relative z-10">{item}</span>
            </span>
          ))}
        </div>
      </section>

      <section className="product-exploration-section defer-section text-white">
        <div className="site-container product-exploration-container">
          <article className="product-exploration-card">
            <div className="product-exploration-media">
              <iframe
                className="product-exploration-video"
                src={workshopVideo.embedUrl}
                title="Video eksplorasi produk Anugerah Urip Tehnik 88"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <div className="product-exploration-content">
              <p className="product-exploration-label">Eksplorasi Produk</p>
              <h2 className="product-exploration-title">Eksplorasi Produk Anugerah Urip Tehnik 88</h2>
              <p className="product-exploration-description">
                Selamat datang di ruang inovasi kami, tempat setiap kebutuhan mobilitas bisnis dirancang menjadi nyata. Anugerah Urip Tehnik 88 menghadirkan produk karoseri unggulan dengan material tangguh, fungsi efisien, dan desain modern. Dari kendaraan niaga hingga armada khusus berspesifikasi tinggi, setiap unit dikerjakan oleh tenaga ahli untuk memastikan standar kualitas dan performa terbaik. Temukan solusi karoseri yang tepat untuk mendukung perkembangan bisnis Anda bersama kami.
              </p>
              <div className="product-exploration-badges" aria-label="Keunggulan eksplorasi produk">
                <span>Material Tangguh</span>
                <span>Fungsi Efisien</span>
                <span>Desain Modern</span>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="site-dark-section defer-section section-padding text-white">
        <div className="site-container">
          <SectionHeader
            light
            eyebrow="Keunggulan Utama"
            title="Keunggulan Karoseri ANUGERAH URIP TEHNIK 88"
            description="Karoseri dirancang untuk memberikan performa optimal, ketahanan jangka panjang, dan solusi terpercaya bagi kebutuhan bisnis Anda."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {advantages.map((item) => (
              <article key={item.title} className="premium-panel p-6">
                <h2 className="font-heading text-xl font-bold text-graphite">{item.title}</h2>
                <p className="mt-3 text-sm leading-7 text-neutral-600">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="site-dark-section defer-section section-padding text-white">
        <div className="site-container grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeader
            light
            eyebrow="Tentang Perusahaan"
            title="Bengkel karoseri kendaraan komersial yang membantu pelanggan memilih spesifikasi tepat, kuat, legal, dan sesuai kebutuhan operasional."
          />
          <div className="space-y-5 text-base leading-8 text-white/68">
            <p>
              PT Anugerah Urip Tehnik 88 berfokus pada jasa pembuatan karoseri kendaraan komersial untuk kebutuhan distribusi, konstruksi, proyek, operasional industri, dan armada niaga.
            </p>
            <p>
              Kami mengutamakan spesifikasi yang realistis, pilihan material yang tepat, serta hasil pengerjaan yang siap mendukung aktivitas operasional pelanggan di lapangan.
            </p>
          </div>
        </div>
      </section>

      <section className="site-dark-section defer-section section-padding text-white">
        <div className="site-container">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <SectionHeader
              light
              eyebrow="Layanan Karoseri"
              title="Jasa pembuatan karoseri lengkap untuk truk tangki, box, dump truck, wing box, towing, kendaraan tambang, dan kebutuhan custom."
            />
            <p className="leading-7 text-white/62">
              Pilih layanan sesuai fungsi kendaraan, pola muatan, dan target operasional armada, mulai dari tangki hingga body repair truk.
            </p>
          </div>
          <div className="gold-divider mt-8" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {services.map((service, index) => (
              <Link key={service.slug} href={`/layanan/${service.slug}`} className="exclusive-card group p-5 transition hover:-translate-y-1 hover:border-gold">
                <span className="text-xs font-bold text-gold">{String(index + 1).padStart(2, "0")}</span>
                <h2 className="mt-3 font-heading text-lg font-bold">{service.title}</h2>
                <p className="mt-3 text-sm leading-6 text-white/62">{service.shortDescription}</p>
                <span className="mt-5 inline-block text-sm font-bold text-gold">Detail layanan</span>
              </Link>
            ))}
          </div>
          <div className="mt-10 border border-gold/25 bg-white/[0.03] p-6 lg:flex lg:items-center lg:justify-between">
            <div>
              <p className="eyebrow-gold">Konsultasi Layanan</p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-white">Butuh arahan memilih jenis karoseri yang tepat</h2>
            </div>
            <a href={whatsappUrl(homepageWhatsappMessage)} className="btn-cta mt-5 lg:mt-0">
              Konsultasi WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="site-dark-section defer-section section-padding text-white">
        <div className="site-container">
          <SectionHeader
            light
            eyebrow="Produk Kami Pilihan"
            title="Referensi hasil pekerjaan karoseri untuk membantu Anda menilai bentuk, kualitas, finishing, dan fungsi sebelum konsultasi spesifikasi."
          />
          <FeaturedProjectGallery projects={projects} />
          <div className="mt-10 border border-white/10 bg-industrial-black p-6 lg:flex lg:items-center lg:justify-between">
            <div>
              <p className="eyebrow-gold">Diskusi Produk</p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-white">Punya kebutuhan unit yang mirip dengan referensi kami</h2>
            </div>
            <Link href="/galeri-proyek" className="btn-cta mt-5 lg:mt-0">
              Lihat Produk Kami
            </Link>
          </div>
        </div>
      </section>

      <section className="site-dark-section defer-section section-padding text-white">
        <div className="site-container">
          <SectionHeader light eyebrow="Alur Pemesanan" title="Proses pemesanan dibuat sederhana, jelas, dan terarah." />
          <div className="mt-10 grid gap-4 md:grid-cols-5">
            {orderFlow.map(([title, text], index) => (
              <article key={title} className="premium-panel p-5">
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-gold">{String(index + 1).padStart(2, "0")}</span>
                <h2 className="mt-3 font-heading text-lg font-bold text-white">{title}</h2>
                <p className="mt-3 text-sm leading-7 text-white/68">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="site-dark-section defer-section section-padding text-white">
        <div className="site-container">
          <SectionHeader light eyebrow="Testimoni" title="Kepercayaan dibangun dari komunikasi yang jelas dan hasil kerja yang nyata." />
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {testimonials.map((item) => (
              <article key={item.name} className="premium-panel p-6 sm:p-8">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                  <div className={`${item.logoFrame} relative flex-none overflow-hidden bg-white p-3`}>
                    <Image src={item.logo} alt={item.name} fill sizes="160px" className="object-contain p-3" />
                  </div>
                  <div>
                    <h2 className="font-heading text-xl font-bold text-white">{item.name}</h2>
                    <p className="testimonial-role-script mt-1 text-sm leading-6">{item.role}</p>
                  </div>
                </div>
                <p className="mt-6 text-sm leading-7 text-white/72 sm:text-base sm:leading-8">&quot;{item.quote}&quot;</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="site-dark-section defer-section section-padding text-white">
        <div className="site-container">
          <SectionHeader light eyebrow="FAQ" title="Pertanyaan singkat sebelum konsultasi karoseri." />
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {faqs.map(([question, answer]) => (
              <article key={question} className="premium-panel p-6">
                <h2 className="font-heading text-lg font-bold text-white">{question}</h2>
                <p className="mt-3 text-sm leading-7 text-white/70">{answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="site-dark-section section-padding text-white">
        <div className="site-container">
          <div className="premium-panel p-6 sm:p-8 lg:flex lg:items-center lg:justify-between">
            <div>
              <p className="eyebrow-gold">Konsultasi WhatsApp</p>
              <h2 className="section-title-premium mt-3 max-w-3xl">Siap diskusi kebutuhan karoseri kendaraan komersial Anda</h2>
              <p className="section-copy-premium mt-5 max-w-2xl">
                Kirim tipe kendaraan, kebutuhan karoseri, kapasitas, dan kota operasional agar tim kami dapat memberi arahan awal yang lebih tepat.
              </p>
            </div>
            <a href={whatsappUrl(homepageWhatsappMessage)} className="btn-cta mt-6 lg:mt-0">
              Hubungi {siteConfig.marketingContacts[0].label}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
