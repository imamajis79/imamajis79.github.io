export type ServiceFaq = {
  question: string;
  answer: string;
};

export type ServiceItem = {
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  benefits: string[];
  specifications: string[];
  faqs: ServiceFaq[];
  image: string;
  seoTitle: string;
  seoDescription: string;
};

export const services: ServiceItem[] = [
  {
    title: "Karoseri Tangki",
    slug: "karoseri-tangki",
    shortDescription: "Jasa pembuatan karoseri truk tangki ANUGERAH URIP TEHNIK 88 untuk tangki air, BBM, solar, chemical, limbah cair, stainless food grade, dan tangki vacuum custom.",
    fullDescription:
      "ANUGERAH URIP TEHNIK 88 melayani jasa pembuatan karoseri truk tangki custom untuk kebutuhan industri, distribusi, proyek, dan armada perusahaan di seluruh Indonesia. Kami mengerjakan karoseri tangki air bersih, tangki BBM, tangki solar industri, tangki CPO, tangki limbah cair, tangki chemical, tangki stainless food grade, tangki vacuum, dan tangki kapasitas besar dengan konstruksi kuat, pengerjaan presisi, harga kompetitif, bergaransi, serta dapat dikonsultasikan untuk kebutuhan legalitas dan SRUT. Setiap tangki dirancang berdasarkan jenis cairan, kapasitas angkut, berat jenis muatan, spesifikasi chassis, distribusi beban, rute kerja, sistem pipa, valve, manhole, akses perawatan, dan kebutuhan operasional agar unit lebih aman, tahan lama, siap pakai, serta mendukung produktivitas bisnis.",
    benefits: [
      "Bengkel karoseri truk tangki terpercaya untuk kebutuhan bisnis dan industri",
      "Desain tangki disesuaikan dengan jenis cairan, kapasitas, dan kebutuhan muatan",
      "Perhitungan kapasitas mengikuti chassis, beban kerja, dan regulasi kendaraan",
      "Struktur dudukan tangki dibuat kuat untuk mendukung stabilitas armada",
      "Sistem pipa, valve, manhole, dan akses perawatan dapat dikustom",
      "Pengerjaan bergaransi dengan finishing rapi untuk tampilan armada yang profesional",
      "Cocok untuk tangki vacuum, BBM, solar, air bersih, limbah cair, chemical, stainless, dan food grade",
      "Konsultasi SRUT dan legalitas kendaraan dapat dibahas sejak awal",
      "Siap melayani pesanan karoseri tangki custom dan pengiriman ke seluruh Indonesia"
    ],
    specifications: [
      "Kapasitas tangki dihitung dari GVW chassis, berat jenis cairan, jumlah kompartemen, dan target operasional",
      "Material tangki menyesuaikan jenis muatan: air bersih, BBM, solar industri, CPO, limbah cair, chemical, stainless, atau food grade",
      "Shell, dish end, sekat dalam, dudukan tangki, dan subframe disesuaikan untuk menjaga kekuatan serta distribusi beban",
      "Manhole, pipa inlet-outlet, valve, jalur transfer, breather, tangga, railing, dan platform kerja dapat dikustom",
      "Opsi sistem tangki vacuum, pompa transfer, hose reel, sight glass, water level, dan kompartemen equipment sesuai kebutuhan",
      "Finishing menggunakan epoxy primer dan cat industri sesuai warna armada atau identitas perusahaan",
      "Kebutuhan dokumen teknis, estimasi harga, dan arahan SRUT dapat dikonsultasikan sebelum produksi"
    ],
    faqs: [
      {
        question: "Apakah kapasitas karoseri tangki bisa dibuat custom?",
        answer: "Bisa. Kapasitas tangki dapat disesuaikan dengan jenis chassis, berat jenis muatan, kebutuhan operasional, dan batas beban kendaraan agar tetap aman digunakan."
      },
      {
        question: "Jenis karoseri truk tangki apa saja yang bisa dibuat?",
        answer: "Kami dapat membantu pembuatan karoseri tangki air bersih, tangki BBM, tangki solar, tangki CPO, tangki limbah cair, tangki chemical, tangki stainless food grade, tangki vacuum, dan tangki industri custom sesuai kebutuhan."
      },
      {
        question: "Apa yang perlu disiapkan sebelum memesan karoseri tangki?",
        answer: "Siapkan tipe kendaraan atau chassis, jenis cairan, estimasi kapasitas, area operasional, kebutuhan pipa atau valve, serta target penggunaan agar rekomendasi spesifikasi lebih tepat."
      },
      {
        question: "Apakah PT Anugerah Urip Tehnik 88 membantu konsultasi spesifikasi tangki?",
        answer: "Ya. Tim kami dapat membantu memberi arahan awal terkait kapasitas, material, layout tangki, akses perawatan, dan kebutuhan teknis lainnya sebelum proses penawaran."
      },
      {
        question: "Berapa harga pembuatan karoseri tangki custom?",
        answer: "Harga karoseri tangki custom menyesuaikan kapasitas, jenis cairan, material, sistem pipa, valve, finishing, chassis, dan perlengkapan keselamatan. Konsultasi awal membantu menentukan spesifikasi yang tepat agar biaya lebih efisien dan hasil tetap kuat."
      },
      {
        question: "Apakah karoseri truk tangki bisa dilengkapi arahan SRUT?",
        answer: "Bisa. Kebutuhan SRUT, dokumen teknis, dan legalitas kendaraan dapat dikonsultasikan sejak awal agar spesifikasi karoseri lebih terarah dan sesuai kebutuhan operasional."
      },
      {
        question: "Apakah ANUGERAH URIP TEHNIK 88 melayani pemesanan karoseri tangki seluruh Indonesia?",
        answer: "Ya. Kami melayani konsultasi dan pemesanan karoseri truk tangki untuk berbagai wilayah Indonesia, termasuk kebutuhan armada perusahaan, proyek, distribusi, tambang, dan industri."
      }
    ],
    image: "/images/karoseri-truk-tangki-trailer-aut-88.png",
    seoTitle: "Jasa Pembuatan Karoseri Truk Tangki | ANUGERAH URIP TEHNIK 88",
    seoDescription: "Jasa karoseri truk tangki air, BBM, solar, limbah, chemical, stainless food grade, vacuum, custom, bergaransi, harga kompetitif, dan SRUT."
  },
  {
    title: "Karoseri Box Besi & Aluminium",
    slug: "karoseri-box-besi-aluminium",
    shortDescription: "ANUGERAH URIP TEHNIK 88 melayani pembuatan karoseri truk box besi dan aluminium berkualitas, kuat, rapi, bergaransi, dan harga kompetitif.",
    fullDescription:
      "ANUGERAH URIP TEHNIK 88 melayani pembuatan karoseri truk box besi dan aluminium berkualitas, kuat, rapi, bergaransi, dan harga kompetitif. Karoseri box cocok untuk armada logistik, ekspedisi, distribusi barang, retail, manufaktur, toko bahan bangunan, dan kebutuhan bisnis yang membutuhkan ruang muat tertutup, aman, rapi, dan efisien. Desain box dapat menyesuaikan jenis barang, kapasitas chassis, pilihan material box besi atau aluminium, kebutuhan pintu belakang atau pintu samping, sistem pengunci, lantai, ventilasi, branding armada, serta target penggunaan harian agar kendaraan lebih siap mendukung operasional perusahaan.",
    benefits: [
      "Pilihan box besi, box aluminium, atau kombinasi sesuai kebutuhan muatan",
      "Cocok untuk logistik, retail, ekspedisi, distribusi barang, dan armada niaga",
      "Ruang muat tertutup membantu menjaga barang lebih aman selama perjalanan",
      "Dimensi box, pintu, lantai, panel, dan pengunci dapat disesuaikan dengan chassis",
      "Finishing rapi untuk mendukung tampilan armada perusahaan yang profesional",
      "Konsultasi spesifikasi membantu menentukan model box yang kuat dan efisien"
    ],
    specifications: [
      "Dimensi box dibuat berdasarkan chassis, volume muatan, tinggi ruang barang, dan batas operasional kendaraan",
      "Rangka utama, cross member, subframe, dan dudukan box disesuaikan untuk kekuatan serta kestabilan muatan",
      "Panel dinding dapat menggunakan besi, aluminium, atau kombinasi material sesuai karakter barang dan target bobot kendaraan",
      "Lantai box dapat memakai plat, bordes, plywood khusus, atau material lain sesuai pola bongkar muat",
      "Pintu belakang, pintu samping, engsel heavy duty, handle, karet seal, dan sistem pengunci dapat dikustom",
      "Opsi ventilasi, lampu dalam, rak, sekat, bumper belakang, side guard, reflektor, dan branding armada",
      "Finishing cat dan detail visual disesuaikan dengan identitas perusahaan serta kebutuhan legalitas kendaraan"
    ],
    faqs: [
      {
        question: "Lebih baik box besi atau aluminium?",
        answer: "Box besi cocok untuk kebutuhan kuat, ekonomis, dan muatan yang membutuhkan daya tahan tinggi. Box aluminium lebih ringan, rapi, dan membantu efisiensi bobot kendaraan. Pilihan terbaik ditentukan dari jenis barang, rute, dan kapasitas chassis."
      },
      {
        question: "Apakah ukuran box bisa menyesuaikan kendaraan?",
        answer: "Bisa. Dimensi box dibuat berdasarkan chassis, kapasitas muatan, jenis barang, sistem pintu, dan kebutuhan distribusi agar kendaraan tetap fungsional, aman, dan proporsional."
      },
      {
        question: "Berapa harga pembuatan karoseri box besi atau aluminium?",
        answer: "Harga karoseri box besi dan aluminium menyesuaikan ukuran box, material panel, rangka, lantai, pintu, finishing, branding, dan aksesori. Konsultasi awal membantu menentukan spesifikasi yang sesuai anggaran tanpa mengurangi fungsi utama."
      },
      {
        question: "Apakah karoseri box bisa untuk armada logistik dan ekspedisi?",
        answer: "Bisa. Karoseri box sangat cocok untuk armada logistik, ekspedisi, retail, distribusi barang, dan operasional perusahaan karena ruang muat tertutup lebih aman dan mudah diatur."
      }
    ],
    image: "/images/karoseri-box-besi-anugerah-urip-tehnik-88.jpg",
    seoTitle: "Jasa Karoseri Box Besi dan Aluminium Custom | ANUGERAH URIP TEHNIK 88",
    seoDescription: "Jasa karoseri truk box besi dan aluminium berkualitas, kuat, rapi, bergaransi, harga kompetitif untuk logistik, ekspedisi, dan distribusi."
  },
  {
    title: "Karoseri Dump Truck",
    slug: "karoseri-dump-truck",
    shortDescription: "ANUGERAH URIP TEHNIK 88 melayani jasa pembuatan karoseri dump truck terbaik untuk berbagai model dan kapasitas, kuat, presisi, bergaransi, dan SRUT lengkap.",
    fullDescription:
      "ANUGERAH URIP TEHNIK 88 melayani jasa pembuatan karoseri dump truck terbaik untuk berbagai model dan kapasitas. Konstruksi dibuat kuat, rapi, presisi, bergaransi, dilengkapi SRUT, dan siap kerja untuk kebutuhan proyek, tambang, konstruksi, infrastruktur, perkebunan, serta angkutan material curah. Pengerjaan memperhatikan kekuatan bak, ketebalan plat, subframe, titik tumpu, sistem hidrolik, sudut dumping, tailgate, pengunci bak, distribusi beban, serta medan operasional agar dump truck lebih aman, fungsional, dan sesuai kebutuhan kerja lapangan.",
    benefits: [
      "Konstruksi bak kuat untuk material curah, proyek, tambang, dan pekerjaan berat",
      "Sistem hidrolik dapat disesuaikan dengan kapasitas dan pola operasional kendaraan",
      "Subframe, titik tumpu, dan pengunci bak dirancang untuk mendukung stabilitas",
      "Dimensi bak, tinggi dinding, tailgate, dan ketebalan plat dapat dikustom",
      "Cocok untuk pasir, batu, tanah, split, batubara, dan material proyek",
      "Konsultasi spesifikasi membantu menentukan desain dump truck yang aman dan efisien"
    ],
    specifications: [
      "Volume bak dump disesuaikan dengan chassis, jenis material, berat muatan, dan medan kerja",
      "Plat lantai, dinding samping, head board, dan tailgate dipilih sesuai karakter beban seperti pasir, batu, tanah, split, atau material tambang",
      "Subframe, dudukan engsel, cross member, dan titik tumpu hidrolik diperkuat sesuai kapasitas kerja",
      "Sistem hidrolik mencakup silinder, pompa, PTO atau power pack, mounting, selang, dan kontrol sesuai kebutuhan unit",
      "Tailgate dapat dibuat model ayun, bukaan atas-bawah, atau sistem pengunci khusus sesuai kebutuhan bongkar material",
      "Stopper bak, pengaman samping, mud guard, lampu, reflektor, dan aksesori keselamatan disesuaikan dengan operasional lapangan",
      "Finishing cat industri dibuat rapi agar unit siap kerja dan tetap mudah dirawat"
    ],
    faqs: [
      {
        question: "Apakah dump truck bisa dibuat untuk kebutuhan tambang?",
        answer: "Bisa. Spesifikasi bak, ketebalan plat, subframe, sistem hidrolik, dan pengaman muatan dapat disesuaikan untuk medan kerja berat seperti tambang, proyek konstruksi, dan infrastruktur."
      },
      {
        question: "Apakah hidrolik termasuk dalam pengerjaan?",
        answer: "Sistem hidrolik dapat masuk dalam paket pekerjaan sesuai spesifikasi unit. Jenis hidrolik, kapasitas angkat, mounting, dan sudut dumping akan disesuaikan dengan chassis serta target penggunaan."
      },
      {
        question: "Berapa harga pembuatan karoseri dump truck?",
        answer: "Harga karoseri dump truck menyesuaikan ukuran bak, ketebalan plat, sistem hidrolik, chassis, jenis material yang diangkut, finishing, dan aksesori keselamatan. Konsultasi awal membantu menentukan spesifikasi yang tepat."
      },
      {
        question: "Apakah dump truck bisa dibuat kapasitas kecil seperti 4 kubik?",
        answer: "Bisa. Kapasitas dump truck dapat disesuaikan dengan chassis dan kebutuhan operasional, termasuk kebutuhan kapasitas kecil untuk proyek, perkebunan, atau distribusi material lokal."
      }
    ],
    image: "/images/karoseri-dump-truck-hidrolik-terbaik-aut88.jpg",
    seoTitle: "Jasa Pembuatan Karoseri Dump Truck Custom | ANUGERAH URIP TEHNIK 88",
    seoDescription: "Jasa pembuatan karoseri dump truck terbaik untuk berbagai model dan kapasitas. Kuat, rapi, presisi, bergaransi, SRUT lengkap, dan siap kerja."
  },
  {
    title: "Karoseri Self Loader",
    slug: "karoseri-self-loader",
    shortDescription: "ANUGERAH URIP TEHNIK 88 melayani jasa pembuatan karoseri truk self loader terbaik untuk angkutan alat berat, mesin proyek, konstruksi kokoh, bergaransi, dan melayani seluruh Indonesia.",
    fullDescription:
      "ANUGERAH URIP TEHNIK 88 melayani jasa pembuatan karoseri truk self loader terbaik untuk angkutan alat berat, mesin proyek, kendaraan operasional, unit tambang, genset, dan peralatan kerja lapangan. Konstruksi dibuat kokoh, rapi, presisi, bergaransi, pengerjaan cepat sesuai alur produksi, dan melayani kebutuhan pelanggan di seluruh Indonesia. Desain self loader dapat mencakup ramp loading, winch, hook pengaman, lantai heavy duty, sistem pengunci muatan, stopper, side guard, serta opsi crane untuk membantu proses loading dan unloading lebih efisien sesuai chassis, kapasitas target, jenis muatan, dan kebutuhan perusahaan.",
    benefits: [
      "Memudahkan proses loading dan unloading alat berat, kendaraan, serta unit operasional",
      "Cocok untuk proyek, konstruksi, tambang, perkebunan, rental alat, dan pekerjaan lapangan",
      "Struktur lantai, ramp, dan subframe dirancang untuk mendukung beban kerja",
      "Layout self loader dapat disesuaikan dengan jenis muatan dan kapasitas chassis",
      "Dapat dikombinasikan dengan crane, winch, hook, dan pengaman muatan sesuai kebutuhan",
      "Melayani konsultasi karoseri truk self loader untuk Jakarta, Palembang, Bekasi, dan seluruh Indonesia"
    ],
    specifications: [
      "Panjang platform self loader disesuaikan dengan chassis, dimensi alat berat, dan kapasitas angkut target",
      "Lantai menggunakan plat atau bordes heavy duty dengan struktur penguat untuk menahan beban alat",
      "Ramp loading dibuat menyesuaikan sudut naik, ground clearance, dan jenis unit yang akan diangkut",
      "Subframe, cross member, dudukan ramp, dan titik pengikat muatan diperkuat untuk pekerjaan berat",
      "Opsi winch, hook, stopper roda, pengunci rantai, toolbox, dan lampu kerja dapat ditambahkan",
      "Untuk self loader crane, posisi crane, outrigger, subframe, dan platform dihitung agar distribusi beban lebih aman",
      "Side guard, reflective sticker, lampu rotator, dan perlengkapan keselamatan disiapkan sesuai kebutuhan unit"
    ],
    faqs: [
      {
        question: "Apakah self loader bisa dibuat untuk alat berat?",
        answer: "Bisa, selama spesifikasi chassis, berat alat, dan kebutuhan ramp diperhitungkan sejak awal."
      },
      {
        question: "Apakah tersedia sistem winch?",
        answer: "Winch dapat ditambahkan sebagai opsi sesuai kebutuhan operasional."
      },
      {
        question: "Berapa harga pembuatan karoseri truk self loader?",
        answer: "Harga pembuatan karoseri truk self loader menyesuaikan chassis, kapasitas angkut, panjang platform, sistem ramp, winch, opsi crane, dan aksesori keselamatan. Konsultasi awal membantu menentukan estimasi yang lebih tepat."
      },
      {
        question: "Apakah melayani karoseri truk self loader Jakarta, Palembang, dan Bekasi?",
        answer: "Ya. PT ANUGERAH URIP TEHNIK 88 melayani konsultasi dan pembuatan karoseri self loader untuk pelanggan dari Jakarta, Palembang, Bekasi, dan berbagai kota di Indonesia."
      },
      {
        question: "Apakah bisa perbaikan karoseri self loader?",
        answer: "Kebutuhan perbaikan karoseri self loader dapat dikonsultasikan, mulai dari pemeriksaan platform, ramp, pengunci, dudukan, subframe, hingga komponen pendukung lain sesuai kondisi unit."
      },
      {
        question: "Apakah self loader bisa dibuat dengan crane?",
        answer: "Bisa. Karoseri truk self loader crane dapat dibuat dengan penyesuaian posisi crane, subframe, platform, kapasitas angkut, dan pengaman muatan agar proses loading alat lebih efisien."
      }
    ],
    image: "/images/karoseri-self-loader-crane-aut88.jpg",
    seoTitle: "Jasa Pembuatan Karoseri Truk Self Loader Crane | ANUGERAH URIP TEHNIK 88",
    seoDescription: "Jasa karoseri truk self loader terbaik untuk angkutan alat berat dan mesin proyek. Konstruksi kokoh, pengerjaan cepat, bergaransi, seluruh Indonesia."
  },
  {
    title: "Karoseri Crane Truck",
    slug: "karoseri-crane-truck",
    shortDescription: "Jasa pembuatan karoseri crane truck untuk kebutuhan angkat, pindah barang, proyek, industri, konstruksi, dan kerja lapangan.",
    fullDescription:
      "Karoseri crane truck dibuat untuk kendaraan komersial yang membutuhkan fungsi angkat, pindah barang, bongkar muat material, pekerjaan proyek, konstruksi, industri, dan operasional lapangan. Pengerjaan memperhatikan dudukan crane, subframe penguat, distribusi beban, stabilitas kendaraan, area kerja, outrigger, serta keamanan operasional agar unit lebih siap digunakan sesuai kebutuhan bisnis.",
    benefits: [
      "Mendukung pekerjaan angkat, pindah barang, bongkar muat material, dan pekerjaan lapangan",
      "Subframe dan dudukan crane dirancang untuk membantu stabilitas kendaraan",
      "Cocok untuk proyek konstruksi, industri, pergudangan, utilitas, dan operasional perusahaan",
      "Desain bak, platform, dan posisi crane dapat menyesuaikan chassis serta kapasitas kerja",
      "Dapat dikonsultasikan untuk kebutuhan aksesori keselamatan, outrigger, dan legalitas kendaraan"
    ],
    specifications: [
      "Dudukan crane dibuat sesuai merek, tipe, kapasitas angkat, radius kerja, dan titik mounting pada chassis",
      "Subframe penguat dirancang untuk membantu distribusi beban crane, muatan, dan platform kerja",
      "Bak, flat deck, atau platform belakang dapat disesuaikan dengan jenis barang dan pola bongkar muat",
      "Outrigger, dudukan kaki, hose hidrolik, ruang operator, dan area swing crane diperhitungkan sejak desain awal",
      "Perlengkapan kerja seperti toolbox, lampu rotator, hook holder, stopper, side guard, dan reflektor dapat ditambahkan",
      "Finishing cat dan detail keselamatan disesuaikan dengan identitas armada serta kebutuhan operasional"
    ],
    faqs: [
      {
        question: "Apakah bisa menyesuaikan merek crane?",
        answer: "Bisa. Struktur dan dudukan dapat disesuaikan dengan spesifikasi crane yang digunakan."
      },
      {
        question: "Apakah perlu survey chassis?",
        answer: "Disarankan, agar kapasitas, titik beban, dan sistem pendukung dapat dirancang lebih tepat."
      }
    ],
    image: "/images/jasa-pembuatan-karoseri-truk-crane-aut88.jpg",
    seoTitle: "Jasa Pembuatan Karoseri Crane Truck Custom | ANUGERAH URIP TEHNIK 88",
    seoDescription: "Jasa pembuatan karoseri crane truck untuk proyek, industri, konstruksi, dan kerja lapangan. Dudukan crane, subframe kuat, custom, dan konsultasi legalitas."
  },
  {
    title: "Karoseri Wing Box",
    slug: "karoseri-wing-box",
    shortDescription: "ANUGERAH URIP TEHNIK 88 spesialis karoseri truk wing box terpercaya, profesional, bergaransi, dan siap custom untuk logistik, distribusi retail, dan ekspedisi.",
    fullDescription:
      "ANUGERAH URIP TEHNIK 88 adalah spesialis karoseri truk wing box terpercaya, profesional, berpengalaman, dan bergaransi untuk kebutuhan logistik, distribusi retail, ekspedisi, pergudangan, manufaktur, serta armada niaga. Pengerjaan wing box dibuat rapi dengan material kuat, desain kokoh, bukaan samping luas, dan konstruksi yang disesuaikan dengan chassis, ukuran muatan, sistem hidrolik, panel, lantai, seal, pengunci, kebutuhan loading pallet, serta identitas armada perusahaan. Dengan sistem bukaan model sayap, truk wing box membantu proses bongkar muat lebih cepat, efisien, dan siap menunjang operasional bisnis harian.",
    benefits: [
      "Akses bukaan samping luas untuk mempercepat proses loading dan unloading barang",
      "Cocok untuk armada logistik, retail, ekspedisi, gudang, dan distribusi pallet",
      "Desain wing box dapat disesuaikan dengan chassis, volume muatan, dan rute distribusi",
      "Panel, rangka, subframe, lantai, dan sistem bukaan dibuat untuk mendukung operasional harian",
      "Tampilan armada lebih profesional untuk kebutuhan branding perusahaan",
      "Konsultasi spesifikasi, estimasi, dan kebutuhan legalitas dapat dilakukan sejak awal"
    ],
    specifications: [
      "Panjang, tinggi, dan lebar wing box disesuaikan dengan chassis, volume barang, dan kebutuhan loading pallet",
      "Rangka utama, subframe, rangka atap, dan panel samping dibuat untuk mendukung bukaan sayap kanan-kiri",
      "Sistem bukaan wing dapat menggunakan hidrolik, gas spring, atau mekanisme pendukung sesuai ukuran panel",
      "Panel dinding, panel atap, lantai, seal karet, talang air, dan sistem pengunci dibuat agar ruang muat lebih terlindungi",
      "Pintu belakang, engsel heavy duty, stopper, handle, lampu dalam, dan akses bongkar muat dapat dikustom",
      "Finishing cat, branding armada, reflektor, lampu, side guard, dan aksesori keselamatan disesuaikan dengan kebutuhan distribusi",
      "Konsultasi teknis tersedia untuk menentukan spesifikasi wing box yang kuat, rapi, dan efisien sebelum produksi"
    ],
    faqs: [
      {
        question: "Apa keunggulan wing box dibanding box biasa?",
        answer: "Wing box memiliki bukaan samping luas seperti sayap sehingga akses bongkar muat lebih cepat, terutama untuk barang pallet, retail, dan distribusi dengan frekuensi loading tinggi."
      },
      {
        question: "Apakah wing box cocok untuk distribusi retail?",
        answer: "Sangat cocok. Karoseri wing box banyak digunakan untuk armada retail, logistik, gudang, ekspedisi, dan pengiriman barang volume besar karena akses muatnya lebih efisien."
      },
      {
        question: "Apakah ukuran karoseri wing box bisa dibuat custom?",
        answer: "Bisa. Ukuran, panel, sistem bukaan, lantai, pintu, dan finishing wing box dapat disesuaikan dengan chassis, jenis muatan, serta kebutuhan operasional perusahaan."
      },
      {
        question: "Apa data yang perlu disiapkan sebelum memesan wing box?",
        answer: "Siapkan tipe chassis, jenis barang, ukuran muatan, pola loading, lokasi operasional, kebutuhan hidrolik, dan referensi bentuk agar rekomendasi spesifikasi lebih tepat."
      },
      {
        question: "Berapa harga pembuatan karoseri wing box?",
        answer: "Harga karoseri wing box menyesuaikan dimensi box, jenis panel, sistem bukaan, kebutuhan hidrolik, lantai, pintu, finishing, branding, dan aksesori keselamatan. Tim kami dapat membantu memberi arahan spesifikasi agar biaya tetap kompetitif."
      }
    ],
    image: "/images/karoseri-truk-wing-box-bukaan-samping-aut88.jpg",
    seoTitle: "Spesialis Karoseri Truk Wing Box Terpercaya | ANUGERAH URIP TEHNIK 88",
    seoDescription: "ANUGERAH URIP TEHNIK 88 spesialis karoseri truk wing box profesional, berpengalaman, bergaransi, material kuat, desain kokoh, untuk logistik dan ekspedisi."
  },
  {
    title: "Karoseri SkyLift",
    slug: "karoseri-skylift",
    shortDescription: "Jasa pembuatan karoseri truk skylift untuk pekerjaan ketinggian, maintenance, utilitas, fasilitas publik, dan operasional lapangan.",
    fullDescription:
      "Karoseri skylift dirancang untuk mendukung pekerjaan di ketinggian seperti perawatan lampu jalan, jaringan utilitas, signage, fasilitas industri, gedung, dan kebutuhan maintenance. Struktur kendaraan dibuat dengan memperhatikan dudukan boom, platform kerja, subframe penguat, outrigger, stabilitas kendaraan, akses operator, dan keamanan kerja. PT ANUGERAH URIP TEHNIK 88 melayani jasa pembuatan karoseri truk skylift custom sesuai chassis, tinggi kerja, kebutuhan alat, dan area operasional.",
    benefits: [
      "Mendukung pekerjaan ketinggian untuk maintenance, utilitas, dan fasilitas publik",
      "Cocok untuk pekerjaan lampu jalan, jaringan, signage, gedung, industri, dan proyek lapangan",
      "Desain memperhatikan stabilitas kendaraan, dudukan boom, dan keamanan operator",
      "Layout platform, kompartemen alat, dan akses kerja dapat dikustom sesuai kebutuhan",
      "Dapat dikonsultasikan untuk kebutuhan spesifikasi, legalitas, dan perlengkapan keselamatan"
    ],
    specifications: [
      "Tinggi kerja skylift disesuaikan dengan spesifikasi boom, kapasitas platform, dan chassis yang digunakan",
      "Dudukan boom, turntable, subframe, dan distribusi beban dirancang agar unit lebih stabil saat bekerja",
      "Outrigger, kaki penyangga, sistem pengunci, dan area pijakan operator disesuaikan dengan kebutuhan lapangan",
      "Bucket atau platform kerja dilengkapi railing, akses operator, serta titik pengaman sesuai fungsi pekerjaan",
      "Kompartemen alat, lampu kerja, lampu rotator, panel kontrol, dan perlengkapan keselamatan dapat ditambahkan",
      "Finishing cat dan identitas armada dapat disesuaikan untuk kebutuhan utilitas, maintenance, atau fasilitas publik"
    ],
    faqs: [
      {
        question: "Apakah skylift bisa untuk pekerjaan utilitas?",
        answer: "Bisa. Unit dapat dirancang untuk kebutuhan maintenance, jaringan, fasilitas publik, atau industri."
      },
      {
        question: "Apakah tinggi kerja bisa disesuaikan?",
        answer: "Tinggi kerja mengikuti spesifikasi perangkat skylift dan kapasitas kendaraan yang digunakan."
      }
    ],
    image: "/images/jasa-pembuatan-karoseri-truk-skylift-aut88.jpg",
    seoTitle: "Jasa Pembuatan Karoseri Truk SkyLift Custom | ANUGERAH URIP TEHNIK 88",
    seoDescription: "Jasa pembuatan karoseri truk skylift untuk pekerjaan ketinggian, maintenance, utilitas, lampu jalan, dan fasilitas industri. Custom dan profesional."
  },
  {
    title: "Karoseri Towing Manual/Hidrolik",
    slug: "karoseri-towing-manual-hidrolik",
    shortDescription: "Jasa pembuatan karoseri truk towing hidrolik dan manual untuk angkut kendaraan, evakuasi mobil, operasional dealer, bengkel, dan fleet.",
    fullDescription:
      "Karoseri towing manual dan hidrolik dibuat untuk mendukung pengangkutan kendaraan secara aman, efisien, dan profesional. Desain dapat disesuaikan dengan jenis kendaraan yang diangkut, sistem platform, ramp manual atau hidrolik, winch, pengunci roda, lampu rotator, toolbox, serta pengaman unit. PT ANUGERAH URIP TEHNIK 88 melayani jasa pembuatan karoseri truk towing hidrolik untuk kebutuhan jasa towing, bengkel, dealer, asuransi, rental, evakuasi kendaraan, dan armada operasional perusahaan.",
    benefits: [
      "Tersedia opsi towing manual dan towing hidrolik sesuai kebutuhan operasional",
      "Cocok untuk jasa towing, bengkel, dealer, asuransi, rental, fleet, dan evakuasi kendaraan",
      "Proses loading kendaraan lebih aman dengan platform, ramp, winch, dan pengunci yang tepat",
      "Desain platform dapat disesuaikan untuk mobil kecil, kendaraan niaga ringan, dan kebutuhan armada",
      "Konstruksi rapi, kuat, fungsional, dan dapat dikonsultasikan untuk kebutuhan legalitas"
    ],
    specifications: [
      "Platform towing dibuat sesuai chassis, panjang kendaraan yang diangkut, dan kapasitas beban operasional",
      "Sistem manual atau hidrolik dapat dipilih berdasarkan kebutuhan loading, frekuensi kerja, dan anggaran",
      "Ramp belakang, sliding deck, atau tilt deck disesuaikan dengan jenis kendaraan yang akan dievakuasi",
      "Winch, roller, hook, wheel stopper, pengunci roda, dan titik ikat muatan dapat ditambahkan",
      "Toolbox, lampu rotator, lampu kerja, reflektor, mud guard, dan perlengkapan keselamatan disiapkan sesuai kebutuhan",
      "Finishing cat serta layout platform menyesuaikan identitas armada towing, bengkel, dealer, atau fleet"
    ],
    faqs: [
      {
        question: "Apa perbedaan towing manual dan hidrolik?",
        answer: "Towing manual lebih sederhana dan ekonomis, sedangkan hidrolik membantu proses loading lebih mudah dan cepat."
      },
      {
        question: "Apakah bisa untuk mobil kecil dan kendaraan niaga?",
        answer: "Bisa, spesifikasi platform disesuaikan dengan jenis kendaraan yang akan diangkut."
      },
      {
        question: "Berapa harga karoseri truk towing hidrolik?",
        answer: "Harga karoseri truk towing hidrolik menyesuaikan chassis, panjang platform, sistem hidrolik, winch, ramp, pengunci roda, toolbox, finishing, dan aksesori keselamatan yang digunakan."
      },
      {
        question: "Apakah bisa membuat towing untuk jasa evakuasi kendaraan?",
        answer: "Bisa. Karoseri towing dapat dibuat untuk kebutuhan jasa towing, evakuasi kendaraan, bengkel, dealer, asuransi, rental, dan armada operasional."
      }
    ],
    image: "/images/jasa-pembuatan-truk-towing-hidrolik-terbaik-aut88.jpg",
    seoTitle: "Jasa Pembuatan Karoseri Truk Towing Hidrolik | ANUGERAH URIP TEHNIK 88",
    seoDescription: "Jasa pembuatan karoseri truk towing hidrolik dan manual untuk evakuasi kendaraan, bengkel, dealer, rental, dan fleet. Kuat, rapi, custom."
  },
  {
    title: "Karoseri Water Truck Tambang",
    slug: "karoseri-water-truck-tambang",
    shortDescription: "ANUGERAH URIP TEHNIK 88 menghadirkan karoseri water truck tambang dengan konstruksi heavy duty, sistem semprot stabil, dan pilihan hydraulic, direct PTO, maupun independent power system.",
    fullDescription:
      "ANUGERAH URIP TEHNIK 88 menghadirkan karoseri water truck tambang yang dirancang untuk kebutuhan penyiraman jalan hauling, dust control, distribusi air kerja, water spray proyek, hingga support operasional area tambang dan industri. Kami dapat menyesuaikan unit dengan konfigurasi Hydraulic Power System, Direct PTO Power System, maupun Independent Power System agar performa pompa, tekanan semprot, dan pola kerja benar-benar sesuai dengan kebutuhan lapangan. Desain tangki, baffle plate, subframe, sistem pipa, spray bar, nozzle, water cannon, platform kerja, tangga akses, railing, hingga perlengkapan keselamatan dirancang dengan pendekatan engineering agar unit lebih kuat, stabil, mudah dirawat, dan siap bekerja di medan berat.",
    benefits: [
      "Mendukung dust control, water truck dust suppression, penyiraman jalan hauling, distribusi air, dan operasional lapangan berat",
      "Tersedia pilihan sistem Hydraulic Power, Direct PTO, dan Independent Power sesuai pola kerja unit",
      "Sistem semprot dapat dikustom dengan front spray, rear spray, side spray, gravity spray, spray bar, dan water cannon",
      "Konstruksi tangki, subframe, mounting, dan platform kerja dibuat heavy duty untuk medan tambang dan proyek",
      "Tekanan semprot, debit air, dan konfigurasi nozzle dapat diatur agar lebih efektif dan efisien",
      "Cocok untuk tambang, quarry, stockpile, batching plant, perkebunan, kawasan industri, dan proyek infrastruktur"
    ],
    specifications: [
      "Kapasitas tangki menyesuaikan chassis dan kebutuhan operasional, umum mulai sekitar 5.000 liter hingga 30.000 liter atau lebih",
      "Tangki dapat dibuat dari mild steel atau stainless steel dengan bentuk silinder, oval, atau elliptical tank",
      "Tangki dilengkapi baffle plate, manhole inspeksi, inlet filling port, outlet drain valve, dan subframe reinforced",
      "Pompa air dapat menggunakan centrifugal water pump atau high pressure pump dengan jalur pipa dan valve control sesuai kebutuhan",
      "Konfigurasi semprot dapat meliputi front spray, rear spray, side spray, gravity spray, spray bar, water cannon, dan hose reel",
      "Tersedia opsi cabin control, electric control panel, pneumatic valve control, level indicator, lampu rotator, dan tool box",
      "Finishing, warna armada, branding, serta perlengkapan keselamatan dapat disesuaikan dengan standar operasional perusahaan"
    ],
    faqs: [
      {
        question: "Apakah water truck bisa untuk medan tambang?",
        answer: "Bisa. Struktur tangki, subframe, mounting, platform kerja, dan sistem semprot dapat diperkuat sesuai kebutuhan jalan hauling, area stockpile, quarry, maupun medan proyek berat."
      },
      {
        question: "Apakah bisa memilih sistem hydraulic, direct PTO, atau independent power?",
        answer: "Bisa. Kami dapat menyesuaikan water truck dengan Hydraulic Power System, Direct PTO Power System, atau Independent Power System berdasarkan pola kerja, debit air, durasi semprot, dan kebutuhan operasional pelanggan."
      },
      {
        question: "Apakah sistem semprot bisa disesuaikan?",
        answer: "Bisa. Konfigurasi spray bar, nozzle, front spray, rear spray, side spray, water cannon, hose reel, kontrol valve, dan tekanan semprot dapat disesuaikan dengan target penyiraman di lapangan."
      },
      {
        question: "Apakah water truck cocok untuk dust control jalan hauling?",
        answer: "Cocok. Water truck dapat dirancang khusus untuk penyiraman jalan hauling dan pengendalian debu dengan kombinasi spray bar, nozzle, water cannon, dan kapasitas tangki yang sesuai kebutuhan area kerja."
      },
      {
        question: "Berapa kapasitas water truck tambang yang bisa dibuat?",
        answer: "Kapasitas water truck menyesuaikan chassis, target distribusi air, frekuensi kerja, medan operasional, dan sistem pompa yang dipilih. Tim kami membantu menentukan ukuran tangki yang aman, efektif, dan sesuai fungsi lapangan."
      },
      {
        question: "Berapa harga karoseri water truck tambang?",
        answer: "Harga karoseri water truck ditentukan oleh kapasitas tangki, jenis chassis, material, sistem penggerak pompa, konfigurasi spray, water cannon, panel kontrol, finishing, dan perlengkapan keselamatan. Konsultasi awal membantu menyusun spesifikasi yang tepat agar hasil tetap kuat dan efisien."
      },
      {
        question: "Apakah pembuatan water truck tambang bergaransi?",
        answer: "Ya. Pengerjaan water truck dapat dikonsultasikan dengan garansi sesuai ruang lingkup pekerjaan, spesifikasi teknis, dan komponen yang digunakan pada unit."
      }
    ],
    image: "/images/karoseri-water-truck-hydraulic-power-system-aut88.png",
    seoTitle: "Jasa Karoseri Water Truck Tambang Bergaransi | ANUGERAH URIP TEHNIK 88",
    seoDescription: "ANUGERAH URIP TEHNIK 88 melayani karoseri water truck tambang berpengalaman, desain kokoh, rapi, bergaransi, harga kompetitif, semua kapasitas."
  },
  {
    title: "Karoseri Fuel Truck Tambang",
    slug: "karoseri-fuel-truck-tambang",
    shortDescription: "ANUGERAH URIP TEHNIK 88 menghadirkan karoseri fuel truck tambang dengan sistem Engine Driven, Hydraulic, dan Direct Couple PTO untuk distribusi bahan bakar yang aman, stabil, dan siap kerja berat.",
    fullDescription:
      "ANUGERAH URIP TEHNIK 88 menghadirkan karoseri fuel truck tambang yang dirancang untuk distribusi solar industri, diesel fuel, mobile fuel service, pengisian alat berat, genset, kendaraan hauling, dan armada support operasional di area tambang, proyek konstruksi, quarry, perkebunan, pelabuhan, serta kawasan industri. Kami dapat menyesuaikan unit dengan konfigurasi Engine Driven System, Hydraulic System, maupun Direct Couple PTO agar proses transfer bahan bakar berjalan stabil, terukur, efisien, dan aman sesuai kebutuhan kerja lapangan. Desain tangki, jumlah kompartemen, pompa transfer, flow meter, hose reel, nozzle filling, filter system, valve system, grounding, kompartemen equipment, hingga perangkat keselamatan dirancang dengan pendekatan engineering agar unit lebih tangguh, rapi, mudah dirawat, dan siap dipakai untuk operasional harian yang berat.",
    benefits: [
      "Mendukung distribusi solar industri, pengisian alat berat, genset, kendaraan operasional, dan mobile fuel service lapangan",
      "Tersedia pilihan sistem Engine Driven, Hydraulic, dan Direct Couple PTO sesuai pola kerja unit",
      "Proses transfer bahan bakar lebih terukur dengan flow meter, hose reel, nozzle filling, dan valve control",
      "Tangki, subframe, mounting, kompartemen equipment, dan jalur perpipaan dibuat heavy duty untuk area kerja berat",
      "Sistem safety dapat dilengkapi grounding, APAR, emergency stop, spill containment, dan safety signage",
      "Cocok untuk tambang, proyek konstruksi, perkebunan, quarry, pelabuhan, kawasan industri, dan logistik"
    ],
    specifications: [
      "Kapasitas tangki menyesuaikan chassis dan kebutuhan distribusi, umum mulai sekitar 5.000 liter hingga 30.000 liter atau lebih",
      "Tangki dapat dibuat single compartment atau multi compartment dengan material mild steel, carbon steel, atau stainless steel",
      "Sistem transfer dapat menggunakan auxiliary engine, hydraulic drive melalui PTO, atau direct couple PTO sesuai konfigurasi unit",
      "Komponen utama dapat meliputi fuel transfer pump, flow meter, hose reel, selang pengisian, nozzle filling, filter system, dan valve system",
      "Grounding system, APAR, emergency stop, spill kit, warning label, tangga akses, walkway, dan kompartemen equipment dapat disesuaikan",
      "Subframe, mounting tangki, baffle plate, jalur pipa, dan dudukan pompa dirancang untuk operasional berat dan perawatan yang lebih mudah",
      "Finishing tangki, branding armada, dan detail perlengkapan mengikuti standar operasional serta identitas perusahaan pengguna"
    ],
    faqs: [
      {
        question: "Apakah fuel truck bisa dibuat untuk distribusi solar di area tambang?",
        answer: "Bisa. Fuel truck tambang dapat dirancang untuk distribusi solar industri, pengisian alat berat, kendaraan operasional, dan mobile fuel service dengan penyesuaian kapasitas tangki, sistem transfer, flow meter, hose reel, nozzle, dan perlengkapan keselamatan."
      },
      {
        question: "Apakah bisa memilih sistem Engine Driven, Hydraulic, atau Direct Couple PTO?",
        answer: "Bisa. Kami dapat menyesuaikan fuel truck dengan sistem Engine Driven, Hydraulic, atau Direct Couple PTO berdasarkan kebutuhan debit transfer, pola pengisian, jenis chassis, serta standar operasional pelanggan."
      },
      {
        question: "Berapa kapasitas fuel truck tambang yang bisa dibuat?",
        answer: "Kapasitas fuel truck menyesuaikan chassis, jenis bahan bakar, kebutuhan distribusi, pola pengisian, dan medan kerja. Tim kami membantu menghitung ukuran tangki yang aman dan efektif, mulai dari kapasitas menengah hingga volume besar sesuai fungsi unit."
      },
      {
        question: "Berapa harga pembuatan karoseri fuel truck tambang?",
        answer: "Harga karoseri fuel truck dipengaruhi kapasitas tangki, material, jumlah kompartemen, sistem transfer, flow meter, hose reel, nozzle, filter, sistem safety, finishing, dan detail perlengkapan lain. Konsultasi awal membantu menyusun spesifikasi yang tepat agar hasil kuat, aman, dan tetap efisien."
      },
      {
        question: "Apakah fuel truck bisa untuk pengisian alat berat di area proyek?",
        answer: "Bisa. Fuel truck dapat disiapkan untuk mobile fuel service dan pengisian alat berat di area proyek dengan penyesuaian hose reel, nozzle, flow meter, filter system, grounding, dan perlengkapan safety sesuai kebutuhan lapangan."
      },
      {
        question: "Apakah pembuatan fuel truck tambang bergaransi?",
        answer: "Ya. Pembuatan fuel truck dapat dikonsultasikan dengan garansi sesuai ruang lingkup pekerjaan, spesifikasi teknis, dan komponen yang digunakan pada unit."
      }
    ],
    image: "/images/karoseri-fuel-truck-engine-driven-system-aut88.png",
    seoTitle: "Jasa Karoseri Fuel Truck Tambang Custom | ANUGERAH URIP TEHNIK 88",
    seoDescription: "Jasa karoseri fuel truck tambang terbaik bergaransi. ANUGERAH URIP TEHNIK 88 menghadirkan fuel truck tangguh, aman, premium, harga kompetitif."
  },
  {
    title: "Karoseri Bak Besi",
    slug: "karoseri-bak-besi",
    shortDescription: "Bak besi kendaraan komersial untuk angkut material, barang produksi, dan kebutuhan operasional.",
    fullDescription:
      "Karoseri bak besi dibuat untuk kendaraan yang membutuhkan daya tahan tinggi dan fungsi angkut fleksibel. Desain bak dapat menyesuaikan dimensi chassis, tinggi dinding, lantai, sistem bukaan, serta kebutuhan pengaman muatan.",
    benefits: ["Kuat untuk angkut material", "Desain sederhana dan mudah dirawat", "Cocok untuk proyek dan distribusi", "Dimensi bak fleksibel"],
    specifications: [
      "Dimensi bak besi menyesuaikan chassis, panjang ruang muat, dan kebutuhan angkut barang",
      "Rangka bawah, cross member, dinding samping, dan head board dibuat sesuai target kekuatan",
      "Lantai dapat menggunakan plat besi atau bordes dengan ketebalan menyesuaikan karakter muatan",
      "Model bak dapat dibuat fixed side, dropside, pagar tinggi, atau bak besi 3 way sesuai kebutuhan",
      "Engsel, pengunci, hook muatan, stopper, dan dudukan terpal dapat ditambahkan",
      "Finishing cat, reflektor, side guard, dan detail keselamatan disesuaikan dengan fungsi kendaraan"
    ],
    faqs: [
      {
        question: "Apakah bak besi bisa dibuat lipat?",
        answer: "Bisa, dinding bak dapat dibuat lipat atau tetap sesuai kebutuhan operasional."
      },
      {
        question: "Apakah cocok untuk material proyek?",
        answer: "Cocok, terutama untuk kebutuhan angkut material, alat kerja, dan barang operasional."
      }
    ],
    image: "/images/karoseri-truk-bak-besi-dropside-aut88.jpg",
    seoTitle: "Jasa Karoseri Bak Besi untuk Kendaraan Komersial",
    seoDescription: "Pembuatan karoseri bak besi custom untuk kendaraan niaga, proyek, distribusi, dan kebutuhan angkut material."
  },
  {
    title: "Karoseri Mobil MBG",
    slug: "karoseri-mobil-mbg",
    shortDescription: "Jasa pembuatan karoseri mobil MBG dan mobil box makan bergizi gratis untuk layanan pemenuhan gizi, distribusi makanan, dan operasional program khusus.",
    fullDescription:
      "ANUGERAH URIP TEHNIK 88 melayani jasa pembuatan karoseri mobil MBG, mobil box makan bergizi gratis, dan kendaraan layanan pemenuhan gizi dengan desain menyesuaikan kebutuhan operasional. Mobil MBG dapat dirancang dengan box tertutup, rak penyimpanan, kompartemen makanan, bukaan samping, pintu belakang, lantai bordes aluminium, panel partisi, area kerja, serta finishing yang rapi agar proses distribusi makanan lebih tertata, aman, dan efisien. Layanan ini cocok untuk kebutuhan program makan bergizi gratis, distribusi makanan, pelayanan lapangan, dapur bergerak, armada logistik makanan, dan kendaraan operasional khusus.",
    benefits: [
      "Layout mobil MBG dapat dikustom mengikuti alur distribusi makanan",
      "Cocok untuk program makan bergizi gratis, layanan pemenuhan gizi, dan distribusi makanan",
      "Kompartemen, rak, storage, dan partisi dibuat lebih teratur untuk operasional harian",
      "Bukaan samping dan pintu belakang dapat disesuaikan agar akses kerja lebih mudah",
      "Finishing rapi untuk menunjang tampilan armada layanan yang profesional",
      "Desain dapat menyesuaikan chassis, kapasitas box, dan kebutuhan program khusus"
    ],
    specifications: [
      "Ukuran box mobil MBG disesuaikan dengan chassis, kapasitas distribusi, dan alur pelayanan makanan",
      "Rak penyimpanan, kompartemen makanan, panel partisi, dan storage dibuat sesuai jumlah paket atau kebutuhan operasional",
      "Bukaan samping, pintu belakang, engsel, handle, gas spring, dan sistem pengunci dapat dikustom",
      "Lantai dapat menggunakan bordes aluminium atau material lain yang mudah dibersihkan dan sesuai fungsi kerja",
      "Area kerja, meja lipat, lampu dalam, ventilasi, dan akses operator dapat ditambahkan sesuai kebutuhan program",
      "Finishing cat, branding armada, reflektor, lampu, dan aksesori keselamatan menyesuaikan identitas layanan",
      "Konsultasi layout tersedia sebelum produksi agar alur loading, penyimpanan, dan distribusi lebih efisien"
    ],
    faqs: [
      {
        question: "Apakah mobil MBG bisa dibuat sesuai layout khusus?",
        answer: "Bisa. Layout interior, rak, storage, bukaan samping, kompartemen makanan, dan area kerja dapat dirancang sesuai alur distribusi serta kebutuhan program."
      },
      {
        question: "Apakah bisa untuk distribusi makanan?",
        answer: "Bisa. Karoseri mobil MBG cocok untuk distribusi makanan, layanan pemenuhan gizi, program makan bergizi gratis, dan kebutuhan operasional lapangan dengan desain box yang lebih tertata."
      },
      {
        question: "Berapa harga pembuatan karoseri mobil MBG?",
        answer: "Harga karoseri mobil MBG menyesuaikan ukuran box, material, jumlah rak, kompartemen, bukaan samping, pintu, lantai, finishing, dan kebutuhan branding. Konsultasi awal membantu menentukan spesifikasi yang sesuai anggaran."
      },
      {
        question: "Apakah mobil MBG bisa menggunakan bukaan samping?",
        answer: "Bisa. Bukaan samping dapat dibuat untuk memudahkan proses loading, distribusi, dan pelayanan makanan, termasuk opsi pintu sayap, pintu lipat, atau model lain sesuai kebutuhan."
      }
    ],
    image: "/images/jasa-pembuatan-mobil-box-makan-bergizi-gratis-aut88.jpg",
    seoTitle: "Jasa Pembuatan Karoseri Mobil MBG Custom | ANUGERAH URIP TEHNIK 88",
    seoDescription: "Jasa karoseri mobil MBG dan mobil box makan bergizi gratis untuk distribusi makanan, layanan pemenuhan gizi, rak custom, dan bukaan samping."
  },
  {
    title: "Karoseri Custom",
    slug: "karoseri-custom",
    shortDescription: "ANUGERAH URIP TEHNIK 88 menghadirkan karoseri fungsi khusus dengan pendekatan engineering untuk LPT trailer, tangki storage, lube truck service, logging pole trailer, compactor, dan kendaraan kerja lain sesuai kebutuhan operasional.",
    fullDescription:
      "Layanan karoseri fungsi khusus ANUGERAH URIP TEHNIK 88 ditujukan untuk perusahaan dan pemilik armada yang membutuhkan kendaraan atau unit kerja dengan fungsi khusus yang tidak tersedia dalam model standar pabrikan. Kami membantu menerjemahkan kebutuhan operasional menjadi desain karoseri yang kuat, realistis, mudah dirawat, dan siap digunakan untuk pekerjaan lapangan yang menuntut. Pengerjaan dapat diarahkan untuk LPT trailer, tangki storage, lube truck service tambang, logging pole trailer, truk sampah compactor, service body, kendaraan support proyek, hingga unit industri dan utilitas lain yang membutuhkan layout, struktur, sistem kerja, dan perlengkapan yang disesuaikan dengan kebutuhan kerja.",
    benefits: [
      "Desain dibuat berdasarkan fungsi kerja nyata, alur operasional, beban muatan, akses operator, dan medan penggunaan",
      "Fleksibel untuk berbagai jenis chassis, trailer, service body, tangki statis, dan aplikasi industri khusus",
      "Cocok untuk tambang, kehutanan, perkebunan, konstruksi, utilitas, logistik, workshop, dan layanan lapangan",
      "Sistem mekanikal, hidrolik, perpipaan, kompartemen, platform kerja, dan akses maintenance dapat disesuaikan",
      "Konsultasi teknis sejak awal membantu memastikan desain tetap kuat, aman, fungsional, dan realistis diproduksi",
      "Finishing, branding armada, serta perlengkapan keselamatan dapat mengikuti standar visual dan SOP perusahaan"
    ],
    specifications: [
      "Layout unit dirancang berdasarkan fungsi kendaraan atau alat, jenis muatan, pola kerja, titik servis, area akses operator, dan target penggunaan",
      "Rangka, subframe, dudukan, panel, kompartemen, lantai, bracket, pintu, platform, railing, dan akses kerja dibuat menyesuaikan beban serta karakter operasional",
      "Unit dapat diarahkan untuk LPT trailer, logging pole trailer, tangki storage, lube truck service, truk sampah compactor, service body, dan kendaraan fungsi khusus lain",
      "Pilihan material dapat menyesuaikan risiko korosi, jenis fluida, kebutuhan sanitasi, kekuatan struktur, dan kondisi lapangan",
      "Sistem tambahan seperti hose reel, pompa, perpipaan, valve, hydraulic system, mekanikal drive, toolbox, lampu kerja, dan guard dapat diintegrasikan sesuai kebutuhan",
      "Finishing cat, branding, reflektor, lampu, APAR, warning sign, dan perlengkapan keselamatan lain dapat disesuaikan dengan standar armada",
      "Konsultasi teknis dilakukan sejak awal untuk memastikan desain tetap presisi, efisien, mudah dirawat, dan siap digunakan jangka panjang"
    ],
    faqs: [
      {
        question: "Apa saja yang bisa dibuat sesuai kebutuhan?",
        answer: "Mulai dari LPT trailer, logging pole trailer, tangki storage, lube truck service, compactor, service body, layout box khusus, bak khusus, tangki, towing, hingga kendaraan fungsi spesifik lain sesuai kebutuhan teknis pengguna."
      },
      {
        question: "Apakah bisa konsultasi dulu sebelum menentukan desain?",
        answer: "Bisa. Konsultasi awal sangat disarankan agar kebutuhan kerja, kapasitas, material, sistem tambahan, serta spesifikasi teknis bisa disusun lebih jelas sejak awal."
      },
      {
        question: "Apakah layanan ini bisa dibuat untuk kebutuhan tambang dan proyek?",
        answer: "Bisa. Desain dapat disesuaikan untuk kebutuhan tambang, proyek konstruksi, kehutanan, perkebunan, workshop alat berat, utilitas, distribusi, dan layanan lapangan dengan penyesuaian struktur, sistem kerja, dan perlengkapan keselamatan."
      },
      {
        question: "Apakah material dan sistem kerjanya bisa disesuaikan dengan aplikasi unit?",
        answer: "Ya. Material, ketebalan, layout kompartemen, sistem pompa, perpipaan, hidrolik, mekanikal, electrical support, hingga akses maintenance dapat disesuaikan dengan aplikasi unit dan standar operasional pengguna."
      }
    ],
    image: "/images/jasa-pembuatan-karoseri-lpt-trailer-aut88.jpg",
    seoTitle: "Jasa Karoseri Custom Kendaraan Komersial | ANUGERAH URIP TEHNIK 88",
    seoDescription: "Jasa karoseri custom untuk LPT trailer, tangki storage, lube truck service, logging pole trailer, compactor, dan kendaraan fungsi khusus dengan desain engineering yang kuat dan fungsional."
  },
  {
    title: "Jasa Body Repair Truk",
    slug: "jasa-body-repair-truk",
    shortDescription: "Jasa body repair truk untuk perbaikan kabin, bodi, panel, bak, box, rangka ringan, dan finishing karoseri agar armada kembali rapi, kuat, dan siap operasional.",
    fullDescription:
      "ANUGERAH URIP TEHNIK 88 melayani jasa body repair truk untuk memperbaiki kabin, bodi, panel, bak, box, pintu, dudukan, rangka ringan, dan bagian karoseri kendaraan komersial yang rusak akibat pemakaian, benturan, korosi, atau kebutuhan peremajaan armada. Pengerjaan dilakukan dengan pemeriksaan kondisi unit, perbaikan struktur sesuai tingkat kerusakan, pengelasan, penguatan, pendempulan, pengecatan, dan finishing agar tampilan kendaraan kembali rapi, fungsi karoseri lebih optimal, serta armada siap mendukung operasional perusahaan.",
    benefits: [
      "Mengembalikan tampilan truk agar lebih rapi dan profesional",
      "Membantu memperpanjang usia pakai kabin, body, bak, box, dan karoseri",
      "Perbaikan disesuaikan dengan tingkat kerusakan dan kebutuhan operasional",
      "Cocok untuk armada logistik, distribusi, proyek, towing, tangki, dump truck, dan kendaraan niaga",
      "Pengerjaan meliputi pengelasan, penguatan ringan, perapihan panel, dan finishing cat",
      "Estimasi pekerjaan dapat dibantu melalui foto unit sebelum pemeriksaan lanjutan"
    ],
    specifications: [
      "Perbaikan kabin, bodi, pintu, panel, bumper, dan area eksterior truk sesuai tingkat kerusakan",
      "Perbaikan bak besi, box, dudukan, rangka ringan, engsel, pengunci, dan bagian karoseri yang aus atau rusak",
      "Proses kerja dapat meliputi pelurusan, pengelasan, penguatan, pendempulan, primer, pengecatan, dan finishing",
      "Warna finishing dapat menyesuaikan warna lama, identitas armada, atau kebutuhan peremajaan kendaraan",
      "Pemeriksaan kondisi unit dilakukan untuk menentukan area repair, estimasi waktu, dan metode pengerjaan yang tepat",
      "Cocok untuk peremajaan armada agar kendaraan kembali rapi, layak tampil, dan siap operasional"
    ],
    faqs: [
      {
        question: "Apakah body repair bisa untuk semua jenis truk?",
        answer: "Bisa dilakukan untuk berbagai jenis truk, tergantung kondisi kerusakan dan struktur karoseri yang perlu diperbaiki."
      },
      {
        question: "Apakah perlu survey sebelum estimasi?",
        answer: "Disarankan, karena estimasi body repair lebih akurat setelah melihat foto atau kondisi unit secara langsung."
      },
      {
        question: "Bagian apa saja yang bisa diperbaiki dalam layanan body repair truk?",
        answer: "Perbaikan dapat mencakup kabin, bodi, panel, pintu, bak, box, dudukan, rangka ringan, area karoseri, serta finishing cat sesuai kondisi unit."
      },
      {
        question: "Apakah bisa body repair untuk armada perusahaan?",
        answer: "Bisa. Layanan ini cocok untuk armada operasional perusahaan yang membutuhkan peremajaan tampilan, perbaikan fungsi, dan kesiapan kendaraan untuk bekerja kembali."
      }
    ],
    image: "/images/bengkel-body-repair-truk-murah-aut88.jpg",
    seoTitle: "Jasa Body Repair Truk dan Perbaikan Karoseri | ANUGERAH URIP TEHNIK 88",
    seoDescription: "Jasa body repair truk untuk perbaikan kabin, body, bak, box, panel, rangka ringan, dan finishing karoseri agar armada kembali rapi."
  }
];


