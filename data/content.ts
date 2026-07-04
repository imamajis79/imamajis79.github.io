export type Service = {
  slug: string;
  title: string;
  excerpt: string;
  description: string;
  benefits: string[];
  specs: string[];
};

export const services: Service[] = [
  {
    slug: "karoseri-box-besi",
    title: "Karoseri Box Besi",
    excerpt: "Box kendaraan komersial untuk distribusi barang, logistik, retail, dan operasional harian.",
    description:
      "Pembuatan box besi dengan struktur kuat, dimensi menyesuaikan chassis, dan finishing rapi untuk armada distribusi yang membutuhkan daya tahan tinggi.",
    benefits: ["Struktur rangka kokoh", "Layout sesuai kebutuhan muatan", "Finishing premium dan tahan pakai"],
    specs: ["Rangka besi pilihan", "Panel plat atau kombinasi material", "Pintu belakang atau samping sesuai kebutuhan"]
  },
  {
    slug: "wing-box",
    title: "Karoseri Wing Box",
    excerpt: "Solusi loading cepat untuk armada logistik dengan akses bukaan samping luas.",
    description:
      "Wing box dirancang untuk efisiensi bongkar muat barang pallet, ritel modern, dan distribusi volume tinggi dengan konstruksi yang presisi.",
    benefits: ["Akses loading lebih luas", "Cocok untuk distribusi intensif", "Meningkatkan produktivitas armada"],
    specs: ["Sistem engsel dan hidrolik", "Rangka subframe presisi", "Panel samping ringan dan kuat"]
  },
  {
    slug: "bak-terbuka",
    title: "Karoseri Bak Terbuka",
    excerpt: "Bak angkut untuk material, alat kerja, hasil produksi, dan kebutuhan operasional lapangan.",
    description:
      "Bak terbuka dibuat dengan pertimbangan kapasitas, keamanan muatan, serta akses kerja yang mudah untuk sektor konstruksi, manufaktur, dan perkebunan.",
    benefits: ["Tangguh untuk medan kerja", "Perawatan mudah", "Dimensi fleksibel"],
    specs: ["Lantai plat bordes atau plat rata", "Dinding bak lipat atau tetap", "Hook dan pengaman muatan"]
  },
  {
    slug: "dump-truck",
    title: "Karoseri Dump Truck",
    excerpt: "Bak dump untuk material curah dengan sistem hidrolik dan struktur penguat.",
    description:
      "Pembuatan karoseri dump truck untuk kebutuhan material curah, proyek, dan tambang ringan dengan perhatian pada titik tumpu, hidrolik, dan keamanan operasional.",
    benefits: ["Sistem dumping efisien", "Konstruksi diperkuat", "Dirancang sesuai beban kerja"],
    specs: ["Hidrolik sesuai kapasitas", "Subframe kuat", "Tailgate dan pengunci muatan"]
  },
  {
    slug: "modifikasi-kendaraan-komersial",
    title: "Modifikasi Kendaraan Komersial",
    excerpt: "Penyesuaian fungsi kendaraan agar lebih cocok dengan proses bisnis dan standar armada.",
    description:
      "Layanan modifikasi untuk kendaraan operasional, mulai dari penambahan kompartemen, rak, partisi, hingga penyesuaian bodi sesuai workflow bisnis.",
    benefits: ["Armada lebih fungsional", "Desain menyesuaikan SOP", "Mendukung identitas perusahaan"],
    specs: ["Custom layout", "Aksesori operasional", "Finishing cat dan branding dasar"]
  }
];

export const cities = ["Jakarta", "Bekasi", "Tangerang", "Depok", "Bogor", "Karawang", "Cikarang", "Bandung", "Semarang", "Surabaya"];

export const articles = [
  {
    slug: "cara-memilih-karoseri-box-untuk-armada-logistik",
    title: "Cara Memilih Karoseri Box untuk Armada Logistik",
    excerpt: "Panduan praktis menentukan material, dimensi, pintu, dan finishing box kendaraan komersial.",
    date: "2026-05-20",
    content: [
      "Karoseri box yang tepat dimulai dari pola distribusi. Armada harian membutuhkan akses pintu yang efisien, struktur yang mudah dirawat, dan bobot yang tetap rasional untuk kapasitas muatan.",
      "Pertimbangkan jenis barang, rute, frekuensi loading, serta kebutuhan keamanan. Untuk barang bernilai tinggi, desain kunci dan panel perlu mendapat perhatian khusus.",
      "Diskusikan chassis, ukuran box, dan cara muat barang sejak awal agar hasil karoseri tidak hanya terlihat rapi, tetapi juga nyaman digunakan tim operasional."
    ]
  },
  {
    slug: "keunggulan-wing-box-untuk-distribusi-modern",
    title: "Keunggulan Wing Box untuk Distribusi Modern",
    excerpt: "Wing box membantu proses bongkar muat lebih cepat, terutama untuk distribusi pallet dan retail.",
    date: "2026-05-12",
    content: [
      "Wing box memberi akses samping yang luas sehingga forklift atau tim loading dapat bekerja lebih cepat. Ini sangat membantu pada jadwal distribusi yang padat.",
      "Selain efisiensi, wing box juga perlu dirancang dengan sistem engsel, hidrolik, dan panel yang tepat agar tetap aman digunakan dalam jangka panjang.",
      "Untuk perusahaan logistik, investasi pada wing box sering berdampak pada waktu tunggu yang lebih pendek dan utilisasi armada yang lebih baik."
    ]
  },
  {
    slug: "checklist-sebelum-membuat-karoseri-kendaraan",
    title: "Checklist Sebelum Membuat Karoseri Kendaraan",
    excerpt: "Hal penting yang perlu disiapkan sebelum memesan karoseri agar proses produksi lebih presisi.",
    date: "2026-04-28",
    content: [
      "Sebelum membuat karoseri, siapkan data chassis, estimasi muatan, jenis barang, rute, dan kebutuhan akses bongkar muat.",
      "Foto referensi boleh membantu, tetapi keputusan akhir sebaiknya mengikuti kebutuhan operasional dan batas teknis kendaraan.",
      "Komunikasi yang jelas sejak awal membuat desain lebih presisi, waktu produksi lebih terarah, dan hasil akhir lebih sesuai ekspektasi."
    ]
  }
];

export const projects = [
  {
    title: "Karoseri Tangki Trailer Terbaik",
    category: "Tangki",
    image: "/images/karoseri-tangki-trailer-terbaik.png",
    alt: "Karoseri Tangki Trailer Terbaik"
  },
  {
    title: "Karoseri Tangki Vacuum Sedot Tinja Terbaik",
    category: "Tangki",
    image: "/images/karoseri-tangki-vacuum-sedot-tinja-terbaik.png",
    alt: "Karoseri Tangki Vacuum Sedot Tinja Terbaik"
  },
  {
    title: "Karoseri Truk Box Aluminium Terbaik",
    category: "Box",
    image: "/images/karoseri-truk-box-aluminium-terbaik.png",
    alt: "Karoseri Truk Box Aluminium Terbaik"
  },
  {
    title: "Karoseri Truk Tangki BBM Industri Terbaik",
    category: "Tangki",
    image: "/images/karoseri-truk-tangki-bbm-indsustri-terbaik.png",
    alt: "Karoseri Truk Tangki BBM Industri Terbaik"
  },
  {
    title: "Karoseri Lowbed Trailer Angkutan Alat Berat Terbaik",
    category: "Trailer",
    image: "/images/karoseri-lowbed-trailer-angkutan-alat-berat-terbaik.png",
    alt: "Karoseri Lowbed Trailer Angkutan Alat Berat Terbaik"
  },
  {
    title: "Karoseri Truk dan Mobil Box Besi Terbaik",
    category: "Box",
    image: "/images/karoseri-truk-dan-mobil-box-besi-terbaik.png",
    alt: "Karoseri Truk dan Mobil Box Besi Terbaik"
  },
  {
    title: "Karoseri Truk Tangki Vacuum 12.000 Liter Terbaik",
    category: "Tangki",
    image: "/images/karoseri-truk-tangki-vacuum-12000-liter-terbaik.png",
    alt: "Karoseri Truk Tangki Vacuum 12.000 Liter Terbaik"
  },
  {
    title: "Karoseri Mobil Box Makan Bergizi Gratis Terbaik",
    category: "Box",
    image: "/images/karoseri-mobil-box-makan-bergizi-gratis-terbaik.png",
    alt: "Karoseri Mobil Box Makan Bergizi Gratis Terbaik"
  },
  {
    title: "Karoseri Truk Tangki Stainless Steel 304 Terbaik",
    category: "Tangki",
    image: "/images/karoseri-truk-tangki-stainless-steel-304-terbaik.png",
    alt: "Karoseri Truk Tangki Stainless Steel 304 Terbaik"
  },
  {
    title: "Karoseri Truk Tangki Stainless Steel Terbaik",
    category: "Tangki",
    image: "/images/karoseri-truk-tangki-stainless-steel-terbaik.png",
    alt: "Karoseri Truk Tangki Stainless Steel Terbaik"
  },
  {
    title: "Karoseri Truk Wing Box Terbaik",
    category: "Box",
    image: "/images/karoseri-truk-wing-boxs-terbaik.png",
    alt: "Karoseri Truk Wing Box Terbaik"
  },
  {
    title: "Karoseri Truk Towing Hidrolik Terbaik",
    category: "Towing",
    image: "/images/karoseri-truk-towing-hidrolik-terbaik.png",
    alt: "Karoseri Truk Towing Hidrolik Terbaik"
  },
  {
    title: "Karoseri Truk Tangki CPO 5000 Liter Terbaik",
    category: "Tangki",
    image: "/images/karoseri-truk-tangki-cpo-5000-liter-terbaik.png",
    alt: "Karoseri Truk Tangki CPO 5000 Liter Terbaik"
  },
  {
    title: "Karoseri Water Truk Cannon Sprayer Terbaik",
    category: "Water Truck",
    image: "/images/karoseri-watertruk-cannon-sprayer-terbaik.png",
    alt: "Karoseri Water Truk Cannon Sprayer Terbaik"
  }
];
