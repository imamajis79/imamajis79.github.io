export type CityArea = {
  name: string;
  slug: string;
  description: string;
  marketFocus: string;
  serviceSlugs: string[];
  faqs: {
    question: string;
    answer: string;
  }[];
};

export const cities: CityArea[] = [
  {
    name: "Palembang",
    slug: "palembang",
    description:
      "PT Anugerah Urip Tehnik 88 melayani jasa karoseri truk Palembang untuk kebutuhan distribusi kota, angkutan proyek, perkebunan, dan armada operasional Sumatera Selatan. Setiap pekerjaan diarahkan agar kuat untuk rute harian, mudah dirawat, dan sesuai fungsi muatan.",
    marketFocus: "Cocok untuk armada niaga, distribusi material, kebutuhan proyek, dan operasional lintas wilayah Sumatera Selatan.",
    serviceSlugs: ["karoseri-dump-truck", "karoseri-bak-besi", "karoseri-tangki", "karoseri-custom"],
    faqs: [
      {
        question: "Apakah melayani konsultasi karoseri untuk unit dari Palembang?",
        answer: "Bisa. Calon pelanggan dapat mengirim detail chassis, foto unit, dan kebutuhan muatan melalui WhatsApp untuk diskusi awal."
      },
      {
        question: "Jenis karoseri apa yang sering dibutuhkan di Palembang?",
        answer: "Kebutuhan yang umum meliputi dump truck, bak besi, tangki, dan karoseri custom untuk operasional proyek atau distribusi."
      }
    ]
  },
  {
    name: "Jakarta",
    slug: "jakarta",
    description:
      "Jasa karoseri truk Jakarta difokuskan untuk perusahaan distribusi, retail, fleet operasional, dan bisnis yang membutuhkan kendaraan komersial rapi serta profesional. Desain karoseri dapat disesuaikan dengan pola loading, akses gudang, branding, dan ritme pengiriman perkotaan.",
    marketFocus: "Ideal untuk logistik urban, distribusi retail, kendaraan layanan, dan armada perusahaan yang membutuhkan tampilan premium.",
    serviceSlugs: ["karoseri-box-besi-aluminium", "karoseri-wing-box", "karoseri-mobil-mbg", "jasa-body-repair-truk"],
    faqs: [
      {
        question: "Apakah bisa membuat karoseri untuk armada distribusi Jakarta?",
        answer: "Bisa. Box besi/aluminium dan wing box dapat dirancang untuk kebutuhan distribusi padat, akses gudang, dan keamanan barang."
      },
      {
        question: "Apakah tersedia konsultasi desain sebelum produksi?",
        answer: "Tersedia. Tim membantu memetakan ukuran, pintu, material, dan layout agar unit lebih efisien dipakai harian."
      }
    ]
  },
  {
    name: "Bekasi",
    slug: "bekasi",
    description:
      "Untuk area Bekasi, PT Anugerah Urip Tehnik 88 mendukung kebutuhan karoseri truk bagi kawasan industri, pergudangan, logistik, dan supplier manufaktur. Fokus pengerjaan diarahkan pada struktur kuat, kapasitas muat terukur, dan kemudahan operasional armada.",
    marketFocus: "Relevan untuk kawasan industri, pengiriman pabrik, armada supplier, dan kendaraan niaga harian.",
    serviceSlugs: ["karoseri-box-besi-aluminium", "karoseri-wing-box", "karoseri-bak-besi", "karoseri-custom"],
    faqs: [
      {
        question: "Apakah karoseri bisa disesuaikan dengan kebutuhan pabrik di Bekasi?",
        answer: "Bisa. Layout box, bak, atau wing box dapat menyesuaikan jenis barang, SOP loading, dan kebutuhan operasional pabrik."
      },
      {
        question: "Apakah bisa konsultasi untuk beberapa unit fleet?",
        answer: "Bisa. Informasikan jumlah unit, jenis chassis, dan target penggunaan agar rekomendasi spesifikasi lebih tepat."
      }
    ]
  },
  {
    name: "Bogor",
    slug: "bogor",
    description:
      "Jasa karoseri truk Bogor melayani kebutuhan kendaraan komersial untuk distribusi regional, proyek, layanan lapangan, dan usaha yang membutuhkan unit kuat di rute perkotaan maupun area berbukit. Spesifikasi disusun agar fungsi kendaraan tetap stabil dan mudah digunakan.",
    marketFocus: "Cocok untuk distribusi regional, operasional proyek, layanan lapangan, dan armada usaha lokal.",
    serviceSlugs: ["karoseri-bak-besi", "karoseri-dump-truck", "karoseri-towing-manual-hidrolik", "karoseri-custom"],
    faqs: [
      {
        question: "Apakah bisa membuat bak atau dump truck untuk area Bogor?",
        answer: "Bisa. Desain bak dan dump truck dapat menyesuaikan medan kerja, jenis material, dan kapasitas chassis."
      },
      {
        question: "Bagaimana cara meminta estimasi untuk unit dari Bogor?",
        answer: "Kirim foto unit, tipe chassis, dimensi yang diinginkan, dan fungsi kendaraan melalui WhatsApp."
      }
    ]
  },
  {
    name: "Karawang",
    slug: "karawang",
    description:
      "Karawang memiliki kebutuhan armada industri dan distribusi yang tinggi. PT Anugerah Urip Tehnik 88 melayani jasa karoseri truk Karawang untuk kendaraan operasional pabrik, logistik, proyek, dan pengiriman barang dengan spesifikasi yang rapi dan fungsional.",
    marketFocus: "Tepat untuk armada kawasan industri, kendaraan supplier, distribusi barang, dan kebutuhan proyek manufaktur.",
    serviceSlugs: ["karoseri-box-besi-aluminium", "karoseri-wing-box", "karoseri-crane-truck", "karoseri-bak-besi"],
    faqs: [
      {
        question: "Apakah melayani kebutuhan karoseri untuk kawasan industri Karawang?",
        answer: "Bisa. Tim dapat membantu memilih bentuk karoseri sesuai jenis barang, metode loading, dan rute operasional."
      },
      {
        question: "Apakah crane truck cocok untuk kebutuhan proyek Karawang?",
        answer: "Cocok untuk pekerjaan angkat dan pindah barang, selama kapasitas crane dan chassis dihitung sejak awal."
      }
    ]
  },
  {
    name: "Cikarang",
    slug: "cikarang",
    description:
      "Jasa karoseri truk Cikarang mendukung kebutuhan kawasan industri, gudang, dan armada pengiriman yang menuntut efisiensi. Pengerjaan dapat diarahkan untuk mempercepat bongkar muat, menjaga keamanan barang, dan membuat tampilan kendaraan lebih profesional.",
    marketFocus: "Sesuai untuk logistik industri, distribusi komponen, armada gudang, dan kendaraan operasional perusahaan.",
    serviceSlugs: ["karoseri-wing-box", "karoseri-box-besi-aluminium", "karoseri-self-loader", "jasa-body-repair-truk"],
    faqs: [
      {
        question: "Apakah wing box direkomendasikan untuk Cikarang?",
        answer: "Direkomendasikan untuk armada yang sering bongkar muat di gudang atau pabrik karena akses samping lebih luas."
      },
      {
        question: "Apakah body repair truk bisa untuk armada industri?",
        answer: "Bisa. Perbaikan dapat meliputi panel, box, bak, dan bagian karoseri yang memengaruhi fungsi operasional."
      }
    ]
  },
  {
    name: "Lampung",
    slug: "lampung",
    description:
      "Untuk Lampung, layanan karoseri truk diarahkan pada kebutuhan perkebunan, distribusi hasil produksi, proyek, dan kendaraan niaga lintas kota. Desain dapat disesuaikan dengan muatan, jarak tempuh, dan kebutuhan ketahanan di lapangan.",
    marketFocus: "Cocok untuk distribusi hasil produksi, angkutan material, armada perkebunan, dan kendaraan operasional lintas Sumatera.",
    serviceSlugs: ["karoseri-bak-besi", "karoseri-dump-truck", "karoseri-tangki", "karoseri-water-truck-tambang"],
    faqs: [
      {
        question: "Apakah bisa membuat karoseri untuk kebutuhan perkebunan di Lampung?",
        answer: "Bisa. Bak besi, tangki, dan dump truck dapat disesuaikan dengan jenis muatan serta kondisi kerja."
      },
      {
        question: "Apakah water truck bisa untuk proyek di Lampung?",
        answer: "Bisa, terutama untuk penyiraman jalan kerja, dust control, dan kebutuhan distribusi air lapangan."
      }
    ]
  },
  {
    name: "Jambi",
    slug: "jambi",
    description:
      "Jasa karoseri truk Jambi melayani kebutuhan armada untuk proyek, perkebunan, distribusi bahan, dan kendaraan operasional yang membutuhkan konstruksi kuat. Spesifikasi dibuat dengan memperhatikan kapasitas, material, dan kemudahan perawatan.",
    marketFocus: "Relevan untuk sektor perkebunan, proyek jalan, distribusi material, dan armada kerja lapangan.",
    serviceSlugs: ["karoseri-dump-truck", "karoseri-water-truck-tambang", "karoseri-fuel-truck-tambang", "karoseri-bak-besi"],
    faqs: [
      {
        question: "Apakah fuel truck bisa dibuat untuk operasional area Jambi?",
        answer: "Bisa. Tangki dan sistem pendukung dapat dikustom sesuai kapasitas kendaraan dan kebutuhan distribusi bahan bakar."
      },
      {
        question: "Apa data awal yang perlu dikirim dari Jambi?",
        answer: "Kirim tipe chassis, foto unit, jenis muatan, perkiraan kapasitas, dan lokasi penggunaan kendaraan."
      }
    ]
  },
  {
    name: "Bengkulu",
    slug: "bengkulu",
    description:
      "Area Bengkulu membutuhkan kendaraan komersial yang siap bekerja untuk distribusi regional, material proyek, dan kebutuhan lapangan. PT Anugerah Urip Tehnik 88 membantu merancang karoseri truk yang kuat, sederhana dirawat, dan sesuai pola penggunaan.",
    marketFocus: "Tepat untuk angkutan proyek, armada material, distribusi regional, dan kendaraan kerja harian.",
    serviceSlugs: ["karoseri-bak-besi", "karoseri-dump-truck", "karoseri-towing-manual-hidrolik", "karoseri-custom"],
    faqs: [
      {
        question: "Apakah towing hidrolik bisa untuk area Bengkulu?",
        answer: "Bisa. Platform towing dapat dibuat manual atau hidrolik sesuai jenis kendaraan yang akan diangkut."
      },
      {
        question: "Apakah tersedia desain karoseri custom?",
        answer: "Tersedia. Kebutuhan khusus dapat dibahas dari fungsi kendaraan, jenis muatan, dan batas teknis chassis."
      }
    ]
  },
  {
    name: "Medan",
    slug: "medan",
    description:
      "Jasa karoseri truk Medan melayani kebutuhan armada komersial untuk distribusi skala besar, proyek, industri, dan operasional lintas Sumatera Utara. Desain dibuat untuk mendukung daya angkut, keamanan barang, dan durabilitas kendaraan.",
    marketFocus: "Ideal untuk logistik regional, distribusi industri, kendaraan proyek, dan armada niaga lintas kota.",
    serviceSlugs: ["karoseri-box-besi-aluminium", "karoseri-wing-box", "karoseri-dump-truck", "karoseri-fuel-truck-tambang"],
    faqs: [
      {
        question: "Apakah melayani konsultasi karoseri untuk fleet dari Medan?",
        answer: "Bisa. Spesifikasi beberapa unit dapat dibahas sekaligus agar standar armada lebih konsisten."
      },
      {
        question: "Layanan apa yang cocok untuk distribusi Medan?",
        answer: "Box besi/aluminium dan wing box cocok untuk barang distribusi, sedangkan dump truck cocok untuk material proyek."
      }
    ]
  },
  {
    name: "Pekanbaru",
    slug: "pekanbaru",
    description:
      "Untuk Pekanbaru, PT Anugerah Urip Tehnik 88 melayani jasa karoseri truk bagi kebutuhan perkebunan, migas pendukung, proyek, dan armada distribusi. Pengerjaan fokus pada fungsi, kekuatan struktur, serta kesesuaian unit dengan medan kerja.",
    marketFocus: "Cocok untuk operasional lapangan, distribusi bahan, kendaraan proyek, dan armada kerja sektor perkebunan.",
    serviceSlugs: ["karoseri-tangki", "karoseri-fuel-truck-tambang", "karoseri-water-truck-tambang", "karoseri-bak-besi"],
    faqs: [
      {
        question: "Apakah tangki bisa dibuat sesuai kebutuhan operasional Pekanbaru?",
        answer: "Bisa. Kapasitas, sistem pipa, valve, dan kompartemen dapat menyesuaikan kebutuhan unit."
      },
      {
        question: "Apakah karoseri bisa untuk rute lapangan?",
        answer: "Bisa, dengan penyesuaian struktur rangka, material, dan akses perawatan agar lebih siap digunakan."
      }
    ]
  },
  {
    name: "Padang",
    slug: "padang",
    description:
      "Jasa karoseri truk Padang disiapkan untuk kebutuhan distribusi regional, kendaraan proyek, dan armada niaga yang melewati rute bervariasi. Spesifikasi karoseri dapat disusun agar kendaraan tetap fungsional, aman, dan mudah dirawat.",
    marketFocus: "Sesuai untuk distribusi barang, angkutan material, layanan lapangan, dan armada niaga Sumatera Barat.",
    serviceSlugs: ["karoseri-box-besi-aluminium", "karoseri-bak-besi", "karoseri-dump-truck", "karoseri-towing-manual-hidrolik"],
    faqs: [
      {
        question: "Apakah box bisa dibuat untuk distribusi Padang?",
        answer: "Bisa. Ukuran box, pintu, dan material dapat disesuaikan dengan barang serta pola pengiriman."
      },
      {
        question: "Apakah dump truck cocok untuk angkut material di Padang?",
        answer: "Cocok, selama kapasitas bak, hidrolik, dan chassis dirancang sesuai beban kerja."
      }
    ]
  },
  {
    name: "Bandung",
    slug: "bandung",
    description:
      "Jasa karoseri truk Bandung melayani kebutuhan kendaraan distribusi, usaha produksi, retail, dan layanan bergerak. Tampilan karoseri dapat dibuat rapi dan profesional, sementara fungsi ruang muat disesuaikan dengan kebutuhan operasional harian.",
    marketFocus: "Cocok untuk distribusi produk, kendaraan usaha, armada retail, dan mobil layanan khusus.",
    serviceSlugs: ["karoseri-box-besi-aluminium", "karoseri-mobil-mbg", "karoseri-custom", "jasa-body-repair-truk"],
    faqs: [
      {
        question: "Apakah bisa membuat mobil layanan custom untuk Bandung?",
        answer: "Bisa. Layout interior, storage, dan fungsi layanan dapat dirancang sesuai alur kerja."
      },
      {
        question: "Apakah karoseri bisa dibuat dengan tampilan branding rapi?",
        answer: "Bisa. Finishing dan kebutuhan identitas armada dapat dibahas bersama sejak tahap konsultasi."
      }
    ]
  },
  {
    name: "Surabaya",
    slug: "surabaya",
    description:
      "Untuk Surabaya, layanan karoseri truk difokuskan pada armada logistik, industri, pelabuhan pendukung, dan distribusi regional Jawa Timur. Pengerjaan menekankan efisiensi loading, kekuatan konstruksi, dan tampilan armada yang profesional.",
    marketFocus: "Tepat untuk logistik regional, distribusi industri, kendaraan niaga, dan armada operasional perusahaan.",
    serviceSlugs: ["karoseri-wing-box", "karoseri-box-besi-aluminium", "karoseri-self-loader", "karoseri-crane-truck"],
    faqs: [
      {
        question: "Apakah wing box cocok untuk distribusi Surabaya?",
        answer: "Sangat cocok untuk kebutuhan bongkar muat cepat, khususnya armada logistik dan retail volume tinggi."
      },
      {
        question: "Apakah self loader bisa untuk kebutuhan proyek?",
        answer: "Bisa. Platform, ramp, dan pengaman muatan dapat disesuaikan dengan jenis unit yang diangkut."
      }
    ]
  },
  {
    name: "Denpasar",
    slug: "denpasar",
    description:
      "Jasa karoseri truk Denpasar melayani kebutuhan kendaraan distribusi, pariwisata pendukung, layanan kota, dan operasional bisnis di Bali. Desain diarahkan agar rapi, praktis, dan sesuai ruang kerja yang sering membutuhkan akses mudah.",
    marketFocus: "Cocok untuk distribusi barang, kendaraan layanan, food service, dan armada bisnis perkotaan.",
    serviceSlugs: ["karoseri-box-besi-aluminium", "karoseri-mobil-mbg", "karoseri-custom", "karoseri-towing-manual-hidrolik"],
    faqs: [
      {
        question: "Apakah mobil MBG atau layanan bergerak bisa untuk Denpasar?",
        answer: "Bisa. Karoseri dapat dibuat dengan layout penyimpanan, area kerja, dan akses operasional sesuai kebutuhan."
      },
      {
        question: "Apakah towing bisa dibuat compact untuk area kota?",
        answer: "Bisa, spesifikasi platform dan sistem loading dapat menyesuaikan jenis kendaraan yang dilayani."
      }
    ]
  },
  {
    name: "Mataram",
    slug: "mataram",
    description:
      "Untuk Mataram, PT Anugerah Urip Tehnik 88 melayani jasa karoseri truk bagi distribusi lokal, kendaraan layanan, proyek, dan kebutuhan usaha yang membutuhkan unit efisien. Spesifikasi dibuat agar sesuai kapasitas kendaraan dan pola kerja harian.",
    marketFocus: "Relevan untuk distribusi kota, usaha lokal, kendaraan layanan, dan armada pendukung proyek.",
    serviceSlugs: ["karoseri-box-besi-aluminium", "karoseri-bak-besi", "karoseri-mobil-mbg", "karoseri-custom"],
    faqs: [
      {
        question: "Apakah box aluminium cocok untuk Mataram?",
        answer: "Cocok untuk kebutuhan distribusi yang membutuhkan bobot lebih ringan dan tampilan rapi."
      },
      {
        question: "Apakah bisa konsultasi karoseri custom dari Mataram?",
        answer: "Bisa. Detail kebutuhan dapat dikirim melalui WhatsApp untuk arahan desain awal."
      }
    ]
  },
  {
    name: "Lombok",
    slug: "lombok",
    description:
      "Jasa karoseri truk Lombok melayani kendaraan komersial untuk distribusi, usaha lokal, pariwisata pendukung, dan operasional lapangan. Desain karoseri dapat dibuat lebih praktis untuk akses muatan, pengamanan barang, dan penggunaan harian.",
    marketFocus: "Cocok untuk kendaraan usaha, distribusi barang, layanan lapangan, dan angkutan operasional lokal.",
    serviceSlugs: ["karoseri-bak-besi", "karoseri-box-besi-aluminium", "karoseri-towing-manual-hidrolik", "karoseri-custom"],
    faqs: [
      {
        question: "Apakah bak besi bisa untuk kebutuhan usaha di Lombok?",
        answer: "Bisa. Dinding bak, lantai, dan pengaman muatan dapat disesuaikan dengan jenis barang."
      },
      {
        question: "Apakah bisa membuat towing untuk layanan kendaraan?",
        answer: "Bisa. Towing manual atau hidrolik dapat dipilih sesuai kebutuhan operasional."
      }
    ]
  },
  {
    name: "Sumbawa",
    slug: "sumbawa",
    description:
      "Area Sumbawa membutuhkan kendaraan kerja yang kuat untuk angkutan material, distribusi, pertanian, dan proyek. PT Anugerah Urip Tehnik 88 membantu membuat karoseri truk dengan struktur fungsional dan spesifikasi yang mudah dipakai di lapangan.",
    marketFocus: "Tepat untuk angkutan material, kendaraan proyek, armada usaha lapangan, dan distribusi lokal.",
    serviceSlugs: ["karoseri-dump-truck", "karoseri-bak-besi", "karoseri-water-truck-tambang", "karoseri-custom"],
    faqs: [
      {
        question: "Apakah dump truck bisa untuk kebutuhan proyek Sumbawa?",
        answer: "Bisa. Bak, hidrolik, dan subframe dapat disesuaikan dengan kapasitas serta target penggunaan."
      },
      {
        question: "Apakah water truck bisa dibuat untuk area kerja kering?",
        answer: "Bisa. Sistem tangki dan spray dapat dikustom untuk penyiraman jalan atau kebutuhan distribusi air."
      }
    ]
  },
  {
    name: "Semarang",
    slug: "semarang",
    description:
      "Jasa karoseri truk Semarang melayani kebutuhan armada distribusi, manufaktur, proyek, dan logistik Jawa Tengah. Desain karoseri dapat diarahkan untuk mempercepat loading, menjaga keamanan muatan, dan mendukung standar operasional perusahaan.",
    marketFocus: "Ideal untuk logistik, distribusi pabrik, kendaraan niaga, dan operasional proyek regional.",
    serviceSlugs: ["karoseri-wing-box", "karoseri-box-besi-aluminium", "karoseri-dump-truck", "jasa-body-repair-truk"],
    faqs: [
      {
        question: "Apakah box dan wing box cocok untuk Semarang?",
        answer: "Cocok untuk distribusi barang dan armada logistik yang membutuhkan akses loading efisien."
      },
      {
        question: "Apakah bisa body repair untuk unit operasional?",
        answer: "Bisa. Perbaikan dapat dilakukan pada panel, bak, box, atau bagian karoseri yang rusak."
      }
    ]
  },
  {
    name: "Yogyakarta",
    slug: "yogyakarta",
    description:
      "Untuk Yogyakarta, layanan karoseri truk cocok bagi kendaraan usaha, distribusi produk, layanan bergerak, dan operasional proyek skala lokal. Pengerjaan mengutamakan tampilan rapi, fungsi praktis, dan spesifikasi yang sesuai kebutuhan bisnis.",
    marketFocus: "Cocok untuk UMKM berkembang, distribusi kota, mobil layanan, dan kendaraan operasional khusus.",
    serviceSlugs: ["karoseri-box-besi-aluminium", "karoseri-mobil-mbg", "karoseri-custom", "karoseri-bak-besi"],
    faqs: [
      {
        question: "Apakah bisa membuat karoseri untuk kendaraan usaha di Yogyakarta?",
        answer: "Bisa. Layout dapat disesuaikan dengan barang, area kerja, dan kebutuhan branding dasar."
      },
      {
        question: "Apakah tersedia konsultasi sebelum memilih jenis karoseri?",
        answer: "Tersedia. Tim dapat membantu membandingkan box, bak, atau custom sesuai fungsi kendaraan."
      }
    ]
  },
  {
    name: "Kupang",
    slug: "kupang",
    description:
      "Jasa karoseri truk Kupang melayani kebutuhan kendaraan operasional, distribusi barang, angkutan material, dan layanan lapangan di Nusa Tenggara Timur. Spesifikasi karoseri diarahkan agar tahan dipakai, mudah dirawat, dan sesuai fungsi kerja.",
    marketFocus: "Relevan untuk distribusi regional, kendaraan proyek, angkutan barang, dan armada layanan lapangan.",
    serviceSlugs: ["karoseri-bak-besi", "karoseri-tangki", "karoseri-water-truck-tambang", "karoseri-custom"],
    faqs: [
      {
        question: "Apakah tangki atau water truck bisa untuk kebutuhan Kupang?",
        answer: "Bisa. Kapasitas tangki, jalur pipa, dan sistem semprot dapat menyesuaikan kebutuhan penggunaan."
      },
      {
        question: "Bagaimana konsultasi awal dari Kupang?",
        answer: "Kirim foto kendaraan, tipe chassis, kebutuhan karoseri, dan perkiraan kapasitas melalui WhatsApp."
      }
    ]
  }
];
