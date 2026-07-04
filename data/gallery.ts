export const galleryCategories = [
  "Karoseri Tangki",
  "Karoseri Box Besi & Aluminium",
  "Karoseri Dump Truck",
  "Karoseri Self Loader",
  "Karoseri Crane Truck",
  "Karoseri Wing Box",
  "Karoseri SkyLift",
  "Karoseri Towing Manual/Hidrolik",
  "Karoseri Water Truck Tambang",
  "Karoseri Fuel Truck Tambang",
  "Karoseri Bak Besi",
  "Karoseri Mobil MBG",
  "Karoseri Custom",
  "Jasa Body Repair Truk"
] as const;

export type GalleryCategory = (typeof galleryCategories)[number];

export type GalleryItem = {
  id: string;
  title: string;
  category: GalleryCategory;
  location: string;
  image: string;
  alt: string;
  description?: string;
  specificationGroups?: {
    title: string;
    items: string[];
  }[];
};

export const galleryItems: GalleryItem[] = [
  {
    id: "karoseri-truk-tangki-vacuum-16000-liter",
    title: "Karoseri Truk Tangki Vacuum Kapasitas 16.000 Liter",
    category: "Karoseri Tangki",
    location: "Sedot tinja, lumpur, dan limbah cair",
    image: "/images/karoseri-truk-tangki-vacuum-aut88.jpg",
    alt: "Our Projects karoseri truk tangki vacuum kapasitas 16000 liter PT Anugerah Urip Tehnik 88",
    description:
      "Karoseri tangki vacuum kapasitas 16.000 liter dirancang untuk kebutuhan penyedotan, pengangkutan, dan pembuangan limbah cair, lumpur, serta tinja dengan sistem kerja vacuum bertekanan tinggi. Unit dapat disesuaikan dengan kebutuhan perusahaan, instansi pemerintah, jasa sedot tinja, pengelola limbah, industri, perkebunan, dan pertambangan.",
    specificationGroups: [
      {
        title: "Tangki Vacuum",
        items: [
          "Kapasitas tangki: 2.000 liter sampai 16.000 liter sesuai kebutuhan",
          "Material tangki: plat baja karbon SS400, ASTM A36, atau setara",
          "Ketebalan shell tangki: 4 mm sampai 8 mm",
          "Ketebalan dish end: 5 mm sampai 10 mm",
          "Bentuk tangki: silinder horizontal",
          "Sistem pengelasan: full welding CO2 atau MIG berkualitas tinggi",
          "Finishing: epoxy primer dan cat polyurethane"
        ]
      },
      {
        title: "Sistem Vacuum",
        items: [
          "Vacuum pump: Jurop, Moro, BP, Battioni Pagani, atau setara",
          "Kapasitas hisap: 600 sampai 12.000 m3/jam sesuai kebutuhan",
          "Tekanan vacuum maksimum: -0,85 bar sampai -0,95 bar",
          "Sistem penggerak: PTO atau Power Take Off kendaraan",
          "Dilengkapi separator udara dan liquid trap"
        ]
      },
      {
        title: "Sistem Pembuangan",
        items: [
          "Rear door hydraulic opening",
          "Pipa pembuangan utama diameter 4 inci sampai 6 inci",
          "Valve penguras heavy duty",
          "Sistem pembukaan pintu belakang dengan pengunci pengaman"
        ]
      },
      {
        title: "Chassis Kendaraan",
        items: [
          "Mitsubishi Canter",
          "Mitsubishi Fighter X",
          "Hino Dutro",
          "Hino Ranger",
          "Isuzu ELF",
          "Isuzu GIGA",
          "UD Trucks",
          "Mercedes-Benz Truck",
          "Chassis lain sesuai permintaan dan perhitungan teknis"
        ]
      },
      {
        title: "Perlengkapan Keselamatan",
        items: [
          "Safety pressure relief valve",
          "Vacuum gauge dan pressure gauge",
          "Lampu rotator",
          "Kotak APAR",
          "Mud guard dan side guard protection",
          "Reflective sticker keselamatan"
        ]
      },
      {
        title: "Perlengkapan Tambahan dan Legalitas",
        items: [
          "Sight glass",
          "Water level indicator",
          "Toolbox",
          "Sertifikasi SRUT dapat disiapkan sesuai regulasi Kementerian Perhubungan RI",
          "Spesifikasi akhir dapat disesuaikan dengan kebutuhan operasional pelanggan"
        ]
      }
    ]
  },
  {
    id: "karoseri-box-besi-aluminium-01",
    title: "Karoseri Truk Box Besi Distribusi",
    category: "Karoseri Box Besi & Aluminium",
    location: "Armada distribusi barang dan logistik",
    image: "/images/karoseri-box-besi-anugerah-urip-tehnik-88.jpg",
    alt: "Our Projects karoseri truk box besi hitam PT Anugerah Urip Tehnik 88 untuk armada distribusi",
    description:
      "Karoseri truk box besi dirancang untuk kebutuhan distribusi barang, logistik, retail, dan armada operasional perusahaan. Konstruksi box dibuat kuat, rapi, dan fungsional agar ruang muat lebih aman, tampilan armada terlihat profesional, serta operasional pengiriman lebih terarah.",
    specificationGroups: [
      {
        title: "Fungsi Kendaraan",
        items: [
          "Cocok untuk distribusi barang harian, logistik, retail, dan kebutuhan armada perusahaan",
          "Ruang muat tertutup membantu melindungi barang dari cuaca dan risiko kerusakan",
          "Dimensi box dapat disesuaikan dengan chassis, kapasitas muatan, dan pola distribusi"
        ]
      },
      {
        title: "Konstruksi Box",
        items: [
          "Rangka dan panel dirancang untuk kebutuhan operasional kendaraan niaga",
          "Pilihan material besi, aluminium, atau kombinasi sesuai fungsi dan target bobot",
          "Pintu, engsel, pengunci, dan akses bongkar muat dapat disesuaikan kebutuhan"
        ]
      },
      {
        title: "Finishing dan Legalitas",
        items: [
          "Finishing cat dapat disesuaikan dengan identitas armada perusahaan",
          "Dapat dikonsultasikan untuk kebutuhan branding, reflektor keselamatan, dan aksesori pendukung",
          "Arahan dokumen dan SRUT dapat dibahas sejak awal sesuai kebutuhan kendaraan"
        ]
      }
    ]
  },
  {
    id: "karoseri-dump-truck-01",
    title: "Karoseri Dump Truck Standard U-type",
    category: "Karoseri Dump Truck",
    location: "Angkut material curah, proyek, dan kebutuhan tambang",
    image: "/images/karoseri-dump-truck-kuning-aut88-jakarta.jpg",
    alt: "Our Projects karoseri dump truck kuning PT Anugerah Urip Tehnik 88 untuk proyek dan tambang",
    description:
      "Karoseri dump truck kuning dirancang untuk kebutuhan angkut material curah, pasir, batu, tanah, hasil proyek, dan operasional tambang. Struktur bak dibuat kuat, fungsional, dan menyesuaikan chassis agar kendaraan siap mendukung pekerjaan lapangan.",
    specificationGroups: [
      {
        title: "Fungsi Dump Truck",
        items: [
          "Cocok untuk angkut material curah, konstruksi, proyek, tambang, dan pekerjaan lapangan",
          "Bak dump membantu proses bongkar material lebih cepat dengan sistem hidrolik",
          "Dimensi dan kapasitas bak dapat disesuaikan dengan chassis serta target muatan"
        ]
      },
      {
        title: "Konstruksi Bak",
        items: [
          "Struktur bak, subframe, lantai, dinding, dan tailgate dibuat sesuai kebutuhan beban kerja",
          "Sistem hidrolik disesuaikan dengan kapasitas bak dan titik tumpu kendaraan",
          "Pengunci bak, pengaman muatan, dan aksesori pendukung dapat dikustom"
        ]
      },
      {
        title: "Finishing dan Operasional",
        items: [
          "Finishing cat dapat disesuaikan dengan warna armada atau identitas perusahaan",
          "Cocok untuk operasional harian di area proyek, material, dan medan kerja berat",
          "Kebutuhan legalitas dan spesifikasi teknis dapat dikonsultasikan sejak awal"
        ]
      }
    ]
  },
  {
    id: "karoseri-self-loader-01",
    title: "Karoseri Self Loader Crane",
    category: "Karoseri Self Loader",
    location: "Angkut alat berat, kendaraan proyek, dan unit operasional",
    image: "/images/karoseri-self-loader-crane-aut88.jpg",
    alt: "Our Projects karoseri truk self loader crane profesional PT Anugerah Urip Tehnik 88 untuk angkutan alat berat",
    description:
      "Karoseri Self Loader Crane produksi Anugerah Urip Tehnik 88 merupakan kendaraan angkut multifungsi yang mengintegrasikan platform angkut dengan truck mounted crane dalam satu unit, sehingga mampu melakukan proses loading, unloading, lifting, handling, dan transportasi tanpa memerlukan alat angkat tambahan. Unit ini dirancang untuk mendukung operasional pada sektor konstruksi, pertambangan, energi, telekomunikasi, manufaktur, logistik, utilitas, perkebunan, dan proyek infrastruktur dengan mengutamakan kekuatan struktur, stabilitas pengangkatan, keselamatan operasional, dan efisiensi kerja.",
    specificationGroups: [
      {
        title: "Spesifikasi Teknis Umum",
        items: [
          "Jenis produk: karoseri self loader crane",
          "Tipe kendaraan: truck mounted crane",
          "Fungsi: loading, lifting, handling, dan transportation",
          "Kapasitas angkut deck menyesuaikan kapasitas chassis",
          "Panjang deck sesuai wheelbase chassis",
          "Lebar deck sekitar 2.300 sampai 2.500 mm",
          "Material deck: high tensile steel plate",
          "Rangka utama: heavy duty structural steel",
          "Cross member: reinforced structural steel",
          "Metode pengelasan: MIG atau FCAW sesuai WPS",
          "Finishing: epoxy primer dan polyurethane industrial top coat"
        ]
      },
      {
        title: "Spesifikasi Crane",
        items: [
          "Jenis crane: hydraulic truck mounted crane",
          "Kapasitas angkat sekitar 2 sampai 15 ton sesuai kebutuhan",
          "Boom type: telescopic hydraulic boom",
          "Jumlah boom: 2 sampai 6 section, opsional",
          "Sudut putar: 360 derajat continuous atau limited rotation sesuai tipe crane",
          "Jangkauan kerja menyesuaikan kapasitas crane",
          "Sistem kendali: manual hydraulic atau remote control, opsional",
          "Hook block: heavy duty alloy steel",
          "Wire rope: high tensile steel wire rope"
        ]
      },
      {
        title: "Sistem Hidrolik dan Deck",
        items: [
          "Hydraulic pump: PTO driven hydraulic pump",
          "Hydraulic tank: steel hydraulic oil reservoir",
          "Control valve: crane multi control valve",
          "Hydraulic hose: high pressure hydraulic hose",
          "Safety valve: pressure relief valve",
          "Main frame: heavy duty structural steel",
          "Sub frame: reinforced steel construction",
          "Deck floor: steel checker plate atau flat plate",
          "Head board: reinforced steel bulkhead",
          "Side railing: foldable steel side board, opsional",
          "Lashing point: heavy duty cargo tie down",
          "Crane mounting: reinforced crane base frame"
        ]
      },
      {
        title: "Stabilizer dan Sistem Keselamatan",
        items: [
          "Jenis stabilizer: hydraulic outrigger",
          "Tipe: H-type atau A-type sesuai model crane",
          "Material: high strength structural steel",
          "Foot pad: heavy duty steel pad",
          "Pengoperasian: hydraulic manual atau remote",
          "Hydraulic holding valve dan overload protection system sesuai tipe crane",
          "Load holding check valve, emergency stop system, outrigger safety lock, dan boom safety lock",
          "Anti slip platform, rear under run protection, side under run protection, reflective safety tape, LED side marker lamp, reverse alarm, dan wheel chock holder"
        ]
      },
      {
        title: "Pengecatan, Kompatibilitas, dan Fitur Opsional",
        items: [
          "Surface preparation dan sand blasting opsional",
          "Epoxy zinc rich primer dan polyurethane industrial top coat",
          "Warna sesuai identitas perusahaan serta branding corporate livery",
          "Kompatibel untuk Mitsubishi Canter, Mitsubishi Fighter, Hino Dutro, Hino Ranger, Isuzu ELF, Isuzu GIGA, UD Trucks Quester, Mercedes-Benz Axor, Scania, Volvo, MAN Truck, dan chassis lain sesuai GVW serta kapasitas crane",
          "Fitur opsional: radio remote control crane, hydraulic winch, fly jib extension, cargo side board, folding side railing, LED working lamp, toolbox heavy duty, stainless steel toolbox, rear camera, GPS tracking system, fire extinguisher box, hydraulic oil cooler, crane moment indicator, automatic hook latch, dan reflective sticker perusahaan"
        ]
      },
      {
        title: "Standar Manufaktur dan Keunggulan Produk",
        items: [
          "Struktur karoseri dirancang berdasarkan analisis distribusi beban untuk menjaga kestabilan saat kendaraan bergerak maupun saat crane beroperasi",
          "Material baja mengacu pada standar ASTM, JIS, atau SNI sesuai spesifikasi proyek",
          "Proses pengelasan mengikuti WPS untuk memastikan kualitas sambungan yang konsisten dan berkekuatan tinggi",
          "Sistem hidrolik menggunakan komponen berkualitas industri untuk operasi berulang dengan tekanan kerja tinggi",
          "Seluruh unit menjalani inspeksi dimensi, pemeriksaan kualitas pengelasan, pengujian fungsi sistem hidrolik, dan uji operasional crane sebelum serah terima",
          "Dapat dilengkapi SRUT sesuai ketentuan yang berlaku apabila spesifikasi karoseri, crane, dan chassis memenuhi persyaratan teknis",
          "Desain multifungsi, struktur heavy duty, outrigger hidrolik, deck angkut yang bisa dikustom, mudah perawatan, dan ideal untuk konstruksi, alat berat ringan, mesin industri, tiang listrik, kontainer kecil, serta kebutuhan lifting di area proyek"
        ]
      }
    ]
  },
  {
    id: "karoseri-self-loader-02",
    title: "Karoseri Self Loader 30 Ton",
    category: "Karoseri Self Loader",
    location: "Self loader heavy duty untuk kebutuhan proyek",
    image: "/images/karoseri-self-loader-30-ton-aut88.jpg",
    alt: "Our Projects karoseri truk self loader 30 ton terbaik PT Anugerah Urip Tehnik 88 untuk kebutuhan proyek",
    description:
      "Karoseri Truk Self Loader kapasitas 30 ton produksi Anugerah Urip Tehnik 88 merupakan kendaraan angkut berat yang dirancang khusus untuk loading, lifting, hauling, dan unloading berbagai jenis muatan berkapasitas besar secara efisien dalam satu unit kerja. Sistem ini menggabungkan deck angkut heavy duty dengan mekanisme hidrolik self loading sehingga proses pemindahan material dapat dilakukan lebih cepat, lebih aman, dan tanpa memerlukan alat bantu angkat tambahan pada area operasional tertentu.",
    specificationGroups: [
      {
        title: "Spesifikasi Teknis Umum",
        items: [
          "Jenis produk: karoseri truk self loader",
          "Kapasitas angkut: 30 ton",
          "Fungsi utama: loading, lifting, transportation, dan unloading",
          "Sistem kerja: hydraulic self loader system",
          "Tipe deck: heavy duty flat deck atau reinforced cargo deck",
          "Panjang deck sesuai chassis dan kebutuhan operasional",
          "Lebar deck sesuai dimensi kendaraan",
          "Material deck: high tensile steel plate",
          "Material struktur utama: heavy duty structural steel",
          "Konstruksi: reinforced frame construction",
          "Metode pengelasan: MIG, FCAW, atau SMAW sesuai WPS",
          "Finishing: epoxy primer dan polyurethane industrial top coat"
        ]
      },
      {
        title: "Konstruksi Deck",
        items: [
          "Main frame: heavy duty structural steel",
          "Sub frame: reinforced steel subframe",
          "Cross member: high strength cross member",
          "Floor plate: steel plate atau checker plate heavy duty",
          "Head board: reinforced front bulkhead",
          "Side protection: side under run protection",
          "Rear protection: rear under run protection",
          "Tie down point: heavy duty lashing hook atau D-ring"
        ]
      },
      {
        title: "Sistem Self Loader Hidrolik",
        items: [
          "Sistem angkat: hydraulic self loader",
          "Tipe cylinder: heavy duty hydraulic cylinder",
          "Jumlah cylinder menyesuaikan desain dan kapasitas unit",
          "Hydraulic pump: PTO driven hydraulic pump",
          "Hydraulic tank: heavy duty oil reservoir",
          "Control valve: multi-section hydraulic control valve",
          "Hydraulic hose: high pressure hydraulic hose",
          "Working pressure disesuaikan kebutuhan sistem",
          "Safety valve: hydraulic relief valve",
          "Oil filter: hydraulic return filter"
        ]
      },
      {
        title: "Sistem Stabilisasi dan Keselamatan",
        items: [
          "Outrigger: hydraulic stabilizer atau manual stabilizer",
          "Tipe stabilizer: H-type atau A-type sesuai kebutuhan",
          "Material: high strength steel",
          "Foot pad: heavy duty steel pad",
          "Fungsi: menjaga kestabilan saat proses loading dan unloading",
          "Hydraulic safety lock, load holding valve, overload protection system, dan emergency stop system",
          "Anti slip step atau platform, rear camera ready, reverse alarm, reflective safety tape, side marker lamp, dan wheel chock holder"
        ]
      },
      {
        title: "Komponen Operasional, Pengecatan, dan Chassis",
        items: [
          "Winch atau pulling system opsional sesuai kebutuhan",
          "Ramp system: hydraulic ramp atau foldable ramp, opsional",
          "Cargo retainer: heavy duty stopper atau locking point",
          "Toolbox: heavy duty toolbox",
          "Working lamp: LED working lamp, opsional",
          "Control system: manual hydraulic atau remote control, opsional",
          "Surface preparation, sanding, cleaning, degreasing, anti corrosion epoxy primer, intermediate coating, dan polyurethane top coat",
          "Custom color sesuai identitas perusahaan",
          "Kompatibel untuk Hino Ranger atau Profia, Mitsubishi Fighter atau FN Series, Isuzu GIGA, UD Trucks, Mercedes-Benz Axor, Scania, Volvo, MAN Truck, dan chassis lain sesuai GVW serta spesifikasi proyek"
        ]
      },
      {
        title: "Fitur Opsional, Standar Manufaktur, dan Keunggulan",
        items: [
          "Fitur opsional: hydraulic winch, hydraulic ramp, remote control system, folding side railing, LED work light, rear camera, GPS tracking, fire extinguisher box, toolbox stainless steel, branding, additional lashing point, dan load indicator",
          "Rangka dibuat menggunakan material baja berkekuatan tinggi untuk menahan beban kerja berat dan beban dinamis",
          "Proses fabrikasi dilakukan dengan pengelasan sesuai WPS untuk menjaga kekuatan sambungan dan presisi struktur",
          "Sistem hidrolik menggunakan komponen industri yang mendukung performa angkat stabil dan aman",
          "Setiap unit melewati pemeriksaan dimensi, inspeksi visual pengelasan, pengujian fungsi hidrolik, serta pengecekan keselamatan sebelum serah terima",
          "Dapat dilengkapi SRUT sesuai ketentuan yang berlaku apabila spesifikasi unit dan chassis memenuhi persyaratan teknis dari instansi berwenang",
          "Kapasitas besar 30 ton, sistem self loader hidrolik yang efisien, konstruksi heavy duty, mudah perawatan, dan ideal untuk alat berat ringan, material konstruksi, mesin industri, logistik proyek, serta pengangkutan beban khusus"
        ]
      }
    ]
  },
  {
    id: "karoseri-self-loader-03",
    title: "Karoseri Truk Self Loader Crane",
    category: "Karoseri Self Loader",
    location: "Self loader crane untuk unit operasional",
    image: "/images/karoseri-truk-self-loader-crane-terbaik-aut88.jpg",
    alt: "Our Projects karoseri truk self loader crane terbaik PT Anugerah Urip Tehnik 88",
    description:
      "Karoseri truk self loader crane cocok untuk perusahaan yang membutuhkan armada multifungsi untuk mengangkut, menaikkan, menurunkan, dan memindahkan unit kerja. Desain dapat menyesuaikan jenis crane, panjang platform, ramp, pola operasional, serta kebutuhan konsultasi harga pembuatan karoseri truk self loader.",
    specificationGroups: [
      {
        title: "Fungsi Multifungsi",
        items: [
          "Membantu proses angkut dan pemindahan unit menggunakan kombinasi self loader dan crane",
          "Cocok untuk proyek, utilitas, rental alat, tambang, perkebunan, dan industri",
          "Desain bisa dikustom berdasarkan chassis, kapasitas kerja, dan jenis muatan"
        ]
      },
      {
        title: "Detail Pengerjaan",
        items: [
          "Dudukan crane, subframe, ramp, dan lantai platform dibuat sesuai kebutuhan",
          "Outrigger, pengunci muatan, dan aksesori keselamatan dapat ditambahkan",
          "Arahan teknis dan kebutuhan legalitas dapat dibahas sebelum produksi"
        ]
      }
    ]
  },
  {
    id: "karoseri-crane-truck-01",
    title: "Karoseri Truk Crane Telescopic",
    category: "Karoseri Crane Truck",
    location: "Pekerjaan angkat, pindah barang, dan operasional proyek",
    image: "/images/jasa-pembuatan-karoseri-truk-crane-aut88.jpg",
    alt: "Our Projects karoseri truk crane PT Anugerah Urip Tehnik 88 untuk proyek dan industri",
    description:
      "Karoseri Truk Crane Telescopic Anugerah Urip Tehnik 88 dirancang sebagai solusi kendaraan angkut dan angkat yang kuat, presisi, dan efisien untuk kebutuhan industri konstruksi, logistik, proyek infrastruktur, pertambangan, perkebunan, hingga distribusi material berat. Menggunakan sistem telescopic boom crane yang dapat memanjang secara bertahap, unit ini mampu menjangkau area kerja lebih luas dengan pengoperasian yang stabil dan fleksibel.",
    specificationGroups: [
      {
        title: "Spesifikasi Teknis Umum",
        items: [
          "Jenis produk: karoseri truk crane telescopic",
          "Tipe crane: telescopic boom crane atau hydraulic crane",
          "Fungsi utama: mengangkat, memindahkan, dan mengangkut material berat",
          "Kapasitas crane menyesuaikan kebutuhan, umum 3 ton sampai 15 ton atau lebih",
          "Jumlah boom: 2 section, 3 section, 4 section, atau sesuai kebutuhan",
          "Sistem boom: telescopic hydraulic extension",
          "Sistem penggerak: hydraulic system melalui PTO",
          "Sistem kontrol: manual control valve atau optional remote control",
          "Material rangka subframe: besi UNP, kanal C, H-beam sesuai kebutuhan kekuatan",
          "Material platform atau deck: plat baja bordes atau plat mild steel",
          "Konstruksi: full welding, reinforced structure, heavy duty frame",
          "Outrigger: hydraulic outrigger kanan-kiri untuk stabilitas kerja",
          "Sistem hidrolik: hydraulic pump, control valve, hose hydraulic, cylinder boom, cylinder outrigger",
          "Rotasi crane menyesuaikan tipe crane",
          "Panjang jangkauan boom menyesuaikan kapasitas dan model crane",
          "Chassis pendukung dapat menyesuaikan berbagai merek chassis truk",
          "Finishing: cat epoxy primer dan finishing paint anti karat",
          "Legalitas dapat disiapkan sesuai kebutuhan dokumen karoseri dan regulasi kendaraan",
          "Custom design: ukuran deck, posisi crane, kapasitas angkat, dan aksesoris dapat disesuaikan"
        ]
      },
      {
        title: "Keunggulan Produk",
        items: [
          "Struktur kuat untuk kerja berat dengan penguatan pada titik beban utama",
          "Sistem hidrolik responsif untuk gerakan crane yang lebih halus, kuat, dan mudah dikendalikan",
          "Jangkauan kerja lebih fleksibel karena boom telescopic dapat memanjang sesuai kebutuhan",
          "Dilengkapi outrigger stabilizer untuk menjaga kestabilan saat crane beroperasi",
          "Desain menyesuaikan kebutuhan industri pada posisi crane, panjang deck, kapasitas angkat, sistem kontrol, dan aksesoris",
          "Cocok untuk konstruksi, logistik, proyek jalan, pertambangan, perkebunan, manufaktur, bengkel alat berat, dan distribusi material industri"
        ]
      }
    ]
  },
  {
    id: "karoseri-crane-truck-02",
    title: "Karoseri Truk Crane Articulated",
    category: "Karoseri Crane Truck",
    location: "Unit crane truck sesuai kebutuhan kerja",
    image: "/images/karoseri-truk-crane-aut88.jpg",
    alt: "Our Projects jasa pembuatan karoseri truk crane custom PT Anugerah Urip Tehnik 88",
    description:
      "Karoseri Truk Crane Articulated Anugerah Urip Tehnik 88 merupakan solusi kendaraan angkut dan angkat dengan sistem articulated boom crane atau knuckle boom crane yang dirancang untuk kebutuhan kerja industri yang membutuhkan fleksibilitas tinggi, daya angkat kuat, serta kemampuan manuver yang presisi. Crane tipe articulated sangat efektif digunakan pada area kerja terbatas, proyek padat, gudang, logistik, pertambangan, perkebunan, hingga kebutuhan pengangkatan material berat dengan ruang operasional yang sempit.",
    specificationGroups: [
      {
        title: "Spesifikasi Teknis Umum",
        items: [
          "Jenis produk: karoseri truk crane articulated",
          "Tipe crane: articulated boom crane atau knuckle boom crane",
          "Fungsi utama: mengangkat, memindahkan, dan mengangkut material berat",
          "Kapasitas crane menyesuaikan kebutuhan, umum 3 ton sampai 15 ton atau lebih",
          "Model boom: folding boom atau lengan lipat hidrolik",
          "Jumlah section boom: 2 section, 3 section, 4 section, atau sesuai kebutuhan",
          "Sistem penggerak: hydraulic system melalui PTO",
          "Sistem kontrol: manual control valve atau optional remote control",
          "Sistem hidrolik: hydraulic pump, control valve, hydraulic cylinder, hose hydraulic, oil tank",
          "Outrigger: hydraulic stabilizer kanan-kiri",
          "Material subframe: besi UNP, kanal C, H-beam, atau material baja sesuai kebutuhan beban",
          "Material deck: plat baja bordes atau mild steel plate",
          "Konstruksi rangka: heavy duty reinforced frame dengan penguatan pada titik beban",
          "Rotasi crane menyesuaikan tipe dan kapasitas crane",
          "Posisi crane: belakang cabin, tengah deck, atau belakang deck sesuai desain kebutuhan",
          "Chassis pendukung dapat diaplikasikan pada berbagai merek dan tipe chassis truk",
          "Finishing: epoxy primer dan finishing paint anti karat",
          "Legalitas dapat disiapkan sesuai kebutuhan dokumen karoseri dan regulasi kendaraan",
          "Custom design: kapasitas, panjang deck, posisi crane, aksesoris, dan konfigurasi dapat disesuaikan"
        ]
      },
      {
        title: "Keunggulan dan Aplikasi",
        items: [
          "Manuver lebih fleksibel pada area kerja sempit berkat articulated boom",
          "Struktur heavy duty dengan penguatan pada dudukan crane, subframe, mounting, dan titik distribusi beban",
          "Sistem hidrolik kuat dan responsif untuk gerakan angkat, lipat, putar, dan turun yang stabil",
          "Dilengkapi outrigger stabilizer untuk menjaga keseimbangan kendaraan saat beroperasi",
          "Efisien untuk area kerja terbatas dibanding model telescopic pada radius kerja tertentu",
          "Desain menyesuaikan kebutuhan pada dimensi deck, kapasitas crane, posisi pemasangan, sistem kontrol, panjang lengan, dan aksesoris",
          "Cocok untuk proyek konstruksi, distribusi besi dan pipa, logistik pergudangan, pertambangan, perkebunan, pabrik, infrastruktur jalan dan jembatan, serta pengangkutan material berat di area terbatas"
        ]
      }
    ]
  },
  {
    id: "karoseri-wing-box-01",
    title: "Karoseri Truk Wing Box Bukaan Samping",
    category: "Karoseri Wing Box",
    location: "Distribusi retail, gudang, dan loading pallet",
    image: "/images/karoseri-truk-wing-box-bukaan-samping-aut88.jpg",
    alt: "Our Projects karoseri truk wing box bukaan samping PT Anugerah Urip Tehnik 88 untuk armada logistik",
    description:
      "Karoseri truk wing box bukaan samping dirancang untuk kebutuhan distribusi barang, retail, gudang, ekspedisi, dan loading pallet. Sistem bukaan model sayap membantu proses bongkar muat lebih cepat dari sisi kanan dan kiri kendaraan.",
    specificationGroups: [
      {
        title: "Fungsi Wing Box",
        items: [
          "Cocok untuk distribusi retail, gudang, ekspedisi, dan logistik volume besar",
          "Bukaan samping membantu akses loading dan unloading barang lebih cepat",
          "Dapat disesuaikan untuk kebutuhan pallet, barang kemasan, dan armada niaga"
        ]
      },
      {
        title: "Konstruksi dan Sistem Bukaan",
        items: [
          "Sistem wing kanan kiri dengan mekanisme hidrolik atau sistem pendukung sesuai kebutuhan",
          "Rangka, subframe, panel samping, panel atap, dan lantai menyesuaikan chassis",
          "Pintu belakang, engsel, seal, dan pengunci dapat dikustom sesuai pola operasional"
        ]
      },
      {
        title: "Finishing dan Operasional",
        items: [
          "Finishing cat dan branding dapat mengikuti identitas perusahaan",
          "Dapat ditambahkan lampu, reflektor, side guard, dan aksesori keselamatan",
          "Spesifikasi akhir dapat dikonsultasikan sesuai kebutuhan rute dan jenis muatan"
        ]
      }
    ]
  },
  {
    id: "karoseri-skylift-01",
    title: "Jasa Pembuatan Karoseri Truk SkyLift",
    category: "Karoseri SkyLift",
    location: "Pekerjaan ketinggian, utilitas, dan maintenance",
    image: "/images/jasa-pembuatan-karoseri-truk-skylift-aut88.jpg",
    alt: "Our Projects jasa pembuatan karoseri truk skylift PT Anugerah Urip Tehnik 88 untuk pekerjaan ketinggian",
    description:
      "Karoseri Truk SkyLift Anugerah Urip Tehnik 88 merupakan kendaraan kerja khusus yang dirancang untuk kebutuhan pekerjaan di ketinggian secara lebih aman, stabil, dan efisien. Unit ini menggunakan sistem hydraulic aerial platform atau manlift bucket yang dapat mengangkat operator ke area kerja tinggi dengan jangkauan vertikal maupun horizontal sesuai kebutuhan operasional.",
    specificationGroups: [
      {
        title: "Spesifikasi Teknis Umum",
        items: [
          "Jenis produk: karoseri truk SkyLift atau aerial work platform truck",
          "Fungsi utama: mengangkat operator untuk pekerjaan di ketinggian",
          "Tipe sistem angkat: hydraulic boom lift, aerial platform, atau man basket",
          "Model boom: telescopic boom, articulated boom, atau kombinasi sesuai kebutuhan",
          "Tinggi kerja menyesuaikan kebutuhan, umum 10 meter sampai 24 meter atau lebih",
          "Jangkauan horizontal menyesuaikan panjang boom dan kapasitas unit",
          "Kapasitas bucket: umum 1 sampai 2 operator, menyesuaikan desain dan standar beban",
          "Material bucket: steel basket, fiberglass basket, atau aluminium basket sesuai kebutuhan",
          "Sistem penggerak: PTO dari transmisi kendaraan",
          "Sistem hidrolik: hydraulic pump, control valve, hydraulic cylinder, hose hydraulic, dan oil tank",
          "Sistem kontrol: control panel bawah dan atas atau optional remote control",
          "Outrigger: hydraulic outrigger kanan-kiri untuk kestabilan kerja",
          "Subframe: besi UNP, kanal C, atau H-beam dengan konstruksi reinforced",
          "Rotasi boom menyesuaikan tipe dan kapasitas unit",
          "Safety system: emergency stop, safety valve, overload protection, dan manual lowering system",
          "Platform kerja dilengkapi railing pengaman dan titik pengait safety belt",
          "Finishing: epoxy primer dan finishing paint anti karat",
          "Custom design: tinggi kerja, model boom, ukuran bucket, posisi platform, dan aksesoris dapat disesuaikan"
        ]
      },
      {
        title: "Keunggulan, Aplikasi, dan Opsi",
        items: [
          "Aman untuk pekerjaan di ketinggian dengan railing pengaman, titik safety belt, emergency stop, dan kontrol hidrolik",
          "Sistem hidrolik stabil dan responsif untuk gerakan naik, turun, putar, dan jangkauan boom yang lebih presisi",
          "Outrigger stabilizer membantu menjaga keseimbangan kendaraan saat boom beroperasi",
          "Struktur rangka heavy duty dengan subframe dan dudukan boom yang diperkuat pada titik beban utama",
          "Fleksibel untuk pekerjaan listrik, lampu jalan, telekomunikasi, perawatan gedung, konstruksi, signage, dan fasilitas industri",
          "Aplikasi penggunaan: perawatan jaringan listrik, lampu PJU, jaringan telekomunikasi, reklame, billboard, fasad gedung, pemangkasan pohon, konstruksi area tinggi, pabrik, gudang, dan kawasan industri",
          "Opsi tambahan: bucket fiberglass, remote control system, dual control panel, emergency lowering system, work lamp, warning lamp, toolbox, safety harness point, insulated basket, dan branding",
          "Spesifikasi akhir dapat disesuaikan berdasarkan tinggi kerja, radius jangkauan, kapasitas bucket, tipe chassis, jenis boom, sistem hidrolik, standar keselamatan kerja, dan kondisi lapangan"
        ]
      }
    ]
  },
  {
    id: "karoseri-skylift-02",
    title: "Karoseri Mobil SkyLift",
    category: "Karoseri SkyLift",
    location: "Mobil skylift untuk fasilitas publik dan industri",
    image: "/images/karoseri-mobil-skylift-aut88.jpg",
    alt: "Our Projects karoseri mobil skylift PT Anugerah Urip Tehnik 88 untuk maintenance dan utilitas",
    description:
      "Karoseri mobil skylift dapat digunakan untuk pekerjaan fasilitas publik, utilitas, maintenance gedung, jaringan, dan kebutuhan operasional perusahaan. Desain unit dibuat menyesuaikan chassis, tinggi kerja, sistem boom, platform, serta keamanan operator.",
    specificationGroups: [
      {
        title: "Kebutuhan Operasional",
        items: [
          "Cocok untuk maintenance lampu, gedung, jaringan, signage, dan pekerjaan teknis lapangan",
          "Platform kerja dan boom dapat menyesuaikan kebutuhan tinggi serta area kerja",
          "Layout kendaraan dapat dibuat lebih praktis untuk membawa alat pendukung"
        ]
      },
      {
        title: "Pendukung Keselamatan",
        items: [
          "Outrigger membantu stabilitas kendaraan saat platform digunakan",
          "Kompartemen alat dan akses kerja dapat disesuaikan kebutuhan operator",
          "Finishing cat dan identitas armada dapat mengikuti kebutuhan perusahaan"
        ]
      }
    ]
  },
  {
    id: "karoseri-skylift-03",
    title: "Bengkel Karoseri SkyLift",
    category: "Karoseri SkyLift",
    location: "Unit skylift untuk pekerjaan ketinggian",
    image: "/images/bengkel-karoseri-skylift-aut88.jpg",
    alt: "Our Projects bengkel karoseri skylift PT Anugerah Urip Tehnik 88 untuk pekerjaan ketinggian",
    description:
      "Bengkel karoseri skylift PT ANUGERAH URIP TEHNIK 88 melayani pembuatan unit skylift untuk kebutuhan pekerjaan ketinggian, maintenance, utilitas, industri, dan fasilitas publik. Setiap unit dapat dikonsultasikan berdasarkan chassis, tinggi kerja, dan kebutuhan keselamatan.",
    specificationGroups: [
      {
        title: "Custom SkyLift",
        items: [
          "Dapat disesuaikan untuk kebutuhan fasilitas publik, utilitas, gedung, dan industri",
          "Spesifikasi mengikuti tinggi kerja, perangkat boom, dan chassis kendaraan",
          "Desain memperhatikan stabilitas, akses operator, dan keamanan kerja"
        ]
      },
      {
        title: "Konsultasi Teknis",
        items: [
          "Kebutuhan boom, platform, outrigger, dan kompartemen alat dapat dibahas sejak awal",
          "Tim membantu memberi arahan awal sesuai fungsi dan area operasional",
          "Kebutuhan legalitas serta spesifikasi pendukung dapat dikonsultasikan"
        ]
      }
    ]
  },
  {
    id: "karoseri-towing-manual-hidrolik-01",
    title: "Karoseri Truk Towing Hidrolik",
    category: "Karoseri Towing Manual/Hidrolik",
    location: "Evakuasi kendaraan, bengkel, dealer, dan fleet",
    image: "/images/jasa-pembuatan-truk-towing-hidrolik-terbaik-aut88.jpg",
    alt: "Our Projects jasa pembuatan truk towing hidrolik terbaik PT Anugerah Urip Tehnik 88",
    description:
      "Karoseri Truk Towing Hidrolik Anugerah Urip Tehnik 88 merupakan kendaraan angkut khusus yang dirancang untuk memindahkan kendaraan secara aman, praktis, dan efisien menggunakan sistem hydraulic sliding deck atau deck geser hidrolik. Unit ini sangat cocok digunakan untuk kebutuhan towing mobil, kendaraan operasional, unit mogok, kendaraan proyek, mobil showroom, kendaraan lelang, kendaraan ekspedisi, hingga layanan derek profesional.",
    specificationGroups: [
      {
        title: "Spesifikasi Teknis Umum",
        items: [
          "Jenis produk: karoseri truk towing hidrolik",
          "Fungsi utama: mengangkut, menarik, dan memindahkan kendaraan",
          "Sistem deck: hydraulic sliding deck atau deck geser hidrolik",
          "Model deck: flat deck, tilt deck, atau sliding deck sesuai kebutuhan",
          "Sistem penggerak: hydraulic system melalui PTO atau electric hydraulic",
          "Sistem hidrolik: hydraulic pump, hydraulic cylinder, control valve, hose hydraulic, dan oil tank",
          "Kapasitas angkut menyesuaikan tipe chassis dan desain karoseri",
          "Material subframe: besi UNP, kanal C, atau H-beam sesuai kebutuhan beban",
          "Material deck: plat bordes atau plat baja mild steel heavy duty",
          "Permukaan deck anti-slip untuk membantu keamanan saat kendaraan dinaikkan",
          "Winch: electric winch atau hydraulic winch sesuai kebutuhan",
          "Ramp atau sudut naik menggunakan sistem kemiringan deck untuk memudahkan loading kendaraan",
          "Pengunci kendaraan: stopper roda, hook pengikat, rantai, atau strap pengaman",
          "Side guard dan rear bumper heavy duty dapat disesuaikan dengan desain serta kebutuhan regulasi",
          "Lampu operasional: lampu belakang, side marker lamp, rotary lamp, atau warning lamp opsional",
          "Tool box untuk alat towing, rantai, strap, dan perlengkapan kerja",
          "Finishing: epoxy primer dan finishing paint anti karat",
          "Legalitas dapat disiapkan sesuai kebutuhan dokumen karoseri, SRUT, dan regulasi kendaraan",
          "Custom design: panjang deck, lebar deck, kapasitas, model winch, warna, dan aksesoris dapat disesuaikan"
        ]
      },
      {
        title: "Keunggulan, Aplikasi, dan Opsi",
        items: [
          "Loading kendaraan lebih mudah karena deck hidrolik membantu proses menaikkan dan menurunkan kendaraan secara praktis",
          "Struktur heavy duty dengan penguatan pada subframe, dudukan cylinder, titik tarik, dan area tumpuan beban",
          "Sistem hidrolik responsif agar gerakan deck bekerja halus, kuat, dan mudah dikendalikan operator",
          "Dilengkapi winch penarik untuk kendaraan rusak, mogok, atau tidak dapat dikemudikan",
          "Keamanan muatan lebih terjaga dengan stopper roda, hook pengikat, rantai atau strap pengaman, serta permukaan deck anti-slip",
          "Aplikasi penggunaan: layanan towing kendaraan mogok, mobil showroom dan dealer, kendaraan lelang, mobil derek asuransi dan bengkel, kendaraan proyek, mobil sport, mobil rendah, kendaraan premium, ekspedisi kendaraan, perusahaan, instansi, dan fleet operasional",
          "Opsi tambahan: electric winch, hydraulic winch, wireless remote winch, rotary lamp, LED work lamp, toolbox heavy duty, wheel stopper, tie down point, side rail, side guard, dan branding",
          "Spesifikasi akhir dapat disesuaikan berdasarkan tipe chassis, kapasitas angkut, panjang deck, lebar deck, jenis kendaraan yang diangkut, sistem hidrolik, kebutuhan winch, sudut loading, dan standar operasional pengguna"
        ]
      }
    ]
  },
  {
    id: "karoseri-towing-manual-hidrolik-02",
    title: "Harga Karoseri Truk Towing Hidrolik Baru",
    category: "Karoseri Towing Manual/Hidrolik",
    location: "Towing hidrolik baru sesuai chassis",
    image: "/images/harga-karoseri-truk-towing-hidrolik-baru-aut88.jpg",
    alt: "Our Projects harga karoseri truk towing hidrolik baru PT Anugerah Urip Tehnik 88",
    description:
      "Harga karoseri truk towing hidrolik baru menyesuaikan chassis, panjang platform, sistem hidrolik, ramp, winch, pengunci roda, toolbox, dan finishing. Konsultasi awal membantu menentukan spesifikasi yang tepat untuk kebutuhan armada.",
    specificationGroups: [
      {
        title: "Dasar Estimasi",
        items: [
          "Harga dipengaruhi chassis, panjang platform, sistem hidrolik, dan aksesori pendukung",
          "Kebutuhan towing mobil kecil, kendaraan niaga, atau fleet perlu dihitung sejak awal",
          "Opsi manual atau hidrolik dapat dipilih sesuai anggaran dan kebutuhan kerja"
        ]
      },
      {
        title: "Kebutuhan Unit",
        items: [
          "Ramp, winch, pengunci, lampu rotator, dan toolbox dapat disesuaikan",
          "Finishing cat dapat mengikuti identitas armada perusahaan",
          "Konsultasi spesifikasi membantu menghindari desain yang kurang sesuai fungsi"
        ]
      }
    ]
  },
  {
    id: "karoseri-towing-manual-hidrolik-03",
    title: "Bengkel Karoseri Truk Towing Hidrolik",
    category: "Karoseri Towing Manual/Hidrolik",
    location: "Bengkel karoseri towing berpengalaman",
    image: "/images/bengkel-karoseri-truk-towing-hidrolik-berpengalaman-aut88.jpg",
    alt: "Our Projects bengkel karoseri truk towing hidrolik berpengalaman PT Anugerah Urip Tehnik 88",
    description:
      "Bengkel karoseri truk towing hidrolik PT ANUGERAH URIP TEHNIK 88 melayani pembuatan towing untuk kebutuhan evakuasi kendaraan, armada bengkel, dealer, rental, dan operasional perusahaan dengan konstruksi rapi serta fungsional.",
    specificationGroups: [
      {
        title: "Pengerjaan Towing",
        items: [
          "Platform towing dibuat rapi untuk mendukung proses loading kendaraan",
          "Struktur, ramp, dan pengunci disesuaikan dengan target kendaraan yang diangkut",
          "Aksesori keselamatan dapat ditambahkan sesuai kebutuhan operasional"
        ]
      },
      {
        title: "Custom Armada",
        items: [
          "Desain dapat mengikuti kebutuhan bengkel, dealer, jasa towing, atau fleet",
          "Warna dan finishing dapat disesuaikan dengan identitas perusahaan",
          "Kebutuhan legalitas dan spesifikasi teknis dapat dikonsultasikan"
        ]
      }
    ]
  },
  {
    id: "karoseri-towing-manual-hidrolik-04",
    title: "Karoseri Towing Hidrolik",
    category: "Karoseri Towing Manual/Hidrolik",
    location: "Platform towing hidrolik untuk angkut kendaraan",
    image: "/images/karoseri-towing-hidrolik-aut88.jpg",
    alt: "Our Projects karoseri towing hidrolik PT Anugerah Urip Tehnik 88 dengan platform loading kendaraan",
    description:
      "Karoseri towing hidrolik membantu proses loading kendaraan menjadi lebih praktis melalui platform dan sistem pendukung yang dirancang sesuai fungsi. Unit dapat digunakan untuk jasa evakuasi, bengkel, dealer, rental, asuransi, dan armada operasional.",
    specificationGroups: [
      {
        title: "Platform Hidrolik",
        items: [
          "Platform dapat dirancang untuk membantu proses naik turun kendaraan",
          "Sistem hidrolik, winch, ramp, dan pengunci menyesuaikan kebutuhan unit",
          "Layout dibuat agar aman dan efisien untuk operasional harian"
        ]
      },
      {
        title: "Aksesori Pendukung",
        items: [
          "Lampu rotator, reflektor, toolbox, hook, dan pengaman roda dapat ditambahkan",
          "Finishing cat dapat disesuaikan dengan branding armada",
          "Spesifikasi akhir dapat dikonsultasikan berdasarkan jenis kendaraan yang diangkut"
        ]
      }
    ]
  },
  {
    id: "karoseri-water-truck-tambang-01",
    title: "Karoseri Water Truck Hydraulic Power System",
    category: "Karoseri Water Truck Tambang",
    location: "Water truck hydraulic untuk dust control, distribusi air, dan operasional tambang",
    image: "/images/karoseri-water-truck-hydraulic-power-system-aut88.png",
    alt: "Karoseri Water Truck Hydraulic Power System Anugerah Urip Tehnik 88",
    description:
      "Karoseri Water Truck Hydraulic Power System Anugerah Urip Tehnik 88 dirancang untuk kebutuhan penyiraman jalan tambang, proyek konstruksi, perkebunan, kawasan industri, pengendalian debu, distribusi air kerja, hingga operasional lapangan berat. Unit ini menggunakan hydraulic power system yang terintegrasi dengan PTO, hydraulic pump, hydraulic motor, control valve, dan sistem spray sehingga penyemprotan air dapat bekerja lebih kuat, stabil, dan efisien.",
    specificationGroups: [
      {
        title: "Spesifikasi Teknis Umum",
        items: [
          "Jenis produk: Karoseri Water Truck Hydraulic Power System untuk penyiraman jalan, dust control, distribusi air, dan support operasional lapangan",
          "Kapasitas tangki menyesuaikan chassis dan kebutuhan operasional, umum sekitar 5.000 sampai 30.000 liter atau lebih",
          "Material tangki dapat menggunakan mild steel atau stainless steel dengan bentuk silinder, oval, atau elliptical tank",
          "Tangki dilengkapi baffle plate, manhole inspeksi, inlet filling port, outlet drain valve, dan subframe reinforced"
        ]
      },
      {
        title: "Sistem Hydraulic dan Spray",
        items: [
          "Sistem penggerak pompa menggunakan PTO kendaraan yang diteruskan ke hydraulic pump dan hydraulic motor",
          "Pompa air dapat menggunakan centrifugal water pump atau high pressure pump sesuai kebutuhan debit dan tekanan",
          "Konfigurasi spray dapat meliputi front spray, rear spray, side spray, gravity spray, dan optional water cannon",
          "Nozzle, pipa distribusi, valve control, dan cabin control dapat disesuaikan dengan pola kerja lapangan"
        ]
      },
      {
        title: "Keunggulan Produk",
        items: [
          "Tekanan semprot lebih stabil untuk kebutuhan penyiraman area luas dan pengendalian debu harian",
          "Konstruksi tangki, mounting, dan titik beban utama dibuat kuat untuk operasional area kerja berat",
          "Sangat cocok untuk tambang, proyek konstruksi, perkebunan, kawasan industri, stockpile, dan quarry",
          "Desain unit dapat dikustom mengikuti kapasitas, warna armada, posisi nozzle, dan kebutuhan pengguna"
        ]
      },
      {
        title: "Konfigurasi Opsional",
        items: [
          "Water cannon, rear spray bar, side spray nozzle, front duck spray, dan hose reel",
          "Pneumatic valve control, electric control panel, cabin control system, dan level indicator",
          "Tool box, rotary lamp, fire fighting hose, branding, serta dokumen legalitas sesuai kebutuhan"
        ]
      }
    ]
  },
  {
    id: "karoseri-water-truck-tambang-02",
    title: "Karoseri Water Truck Direct PTO Power System",
    category: "Karoseri Water Truck Tambang",
    location: "Water truck direct PTO untuk proyek, tambang, dan distribusi air kerja",
    image: "/images/karoseri-water-truck-direct-pto-power-system-aut88.png",
    alt: "Karoseri Water Truck Tambang Direct PTO Power System Anugerah Urip Tehnik 88",
    description:
      "Karoseri Water Truck Direct PTO Power System Anugerah Urip Tehnik 88 merupakan kendaraan tangki air yang dirancang untuk penyiraman jalan tambang, proyek konstruksi, perkebunan, kawasan industri, distribusi air kerja, dan pengendalian debu. Sistem Direct PTO Power System memanfaatkan tenaga dari mesin kendaraan secara langsung melalui PTO sehingga pompa air dapat bekerja kuat, stabil, dan efisien untuk kebutuhan debit besar serta operasional harian yang berat.",
    specificationGroups: [
      {
        title: "Spesifikasi Teknis Umum",
        items: [
          "Jenis produk: Karoseri Water Truck Direct PTO Power System untuk penyiraman jalan, distribusi air, dan support operasional lapangan",
          "Sistem penggerak menggunakan Direct PTO dari transmisi kendaraan dengan model PTO drive shaft, coupling, atau pulley system",
          "Kapasitas tangki menyesuaikan chassis dan kebutuhan, umum sekitar 5.000 sampai 30.000 liter atau lebih",
          "Material tangki dapat menggunakan mild steel atau stainless steel dengan subframe reinforced dan baffle plate internal"
        ]
      },
      {
        title: "Sistem Direct PTO dan Spray",
        items: [
          "Pompa air dapat menggunakan centrifugal water pump atau high pressure pump sesuai kebutuhan debit dan tekanan",
          "Sistem spray dapat meliputi front spray, rear spray, side spray, gravity spray, spray bar, dan optional water cannon",
          "Pipa distribusi, nozzle spray, valve control, manhole, filling port, dan drain valve dibuat sesuai konfigurasi kerja",
          "Tangga, walkway, platform inspeksi, dan akses perawatan dirancang agar operator lebih mudah bekerja"
        ]
      },
      {
        title: "Keunggulan Produk",
        items: [
          "Tenaga pompa lebih efisien karena memanfaatkan tenaga mesin kendaraan secara langsung",
          "Sangat cocok untuk area tambang, quarry, batching plant, stockpile, perkebunan, dan proyek infrastruktur",
          "Konstruksi heavy duty membuat unit lebih stabil saat membawa volume air besar di medan berat",
          "Perawatan berkala lebih praktis karena sistem penggerak dapat dibuat lebih sederhana dan fungsional"
        ]
      },
      {
        title: "Konfigurasi Opsional",
        items: [
          "Water cannon, hose reel, rear spray bar, side spray nozzle, dan front duck spray",
          "Cabin control system, pneumatic valve control, electric control panel, dan level indicator",
          "Tool box, rotary lamp, branding, serta kebutuhan legalitas dan dokumen teknis kendaraan"
        ]
      }
    ]
  },
  {
    id: "karoseri-water-truck-tambang-03",
    title: "Karoseri Water Truck Independent Power System",
    category: "Karoseri Water Truck Tambang",
    location: "Water truck independent power untuk penyemprotan dan support operasional lapangan",
    image: "/images/karoseri-water-truck-independent-power-system-aut88.png",
    alt: "Karoseri Water Truk Independent Power System Anugerah Urip Tehnik 88",
    description:
      "Karoseri Water Truck Independent Power System Anugerah Urip Tehnik 88 merupakan kendaraan tangki air yang dirancang untuk penyiraman jalan tambang, proyek konstruksi, perkebunan, kawasan industri, pengendalian debu, distribusi air kerja, hingga support operasional lapangan. Unit ini menggunakan mesin penggerak tambahan atau auxiliary engine sehingga pompa air dapat bekerja mandiri tanpa bergantung langsung pada putaran mesin utama kendaraan.",
    specificationGroups: [
      {
        title: "Spesifikasi Teknis Umum",
        items: [
          "Jenis produk: Karoseri Water Truck Independent Power System untuk penyiraman jalan, pengendalian debu, distribusi air, dan support operasional",
          "Sistem penggerak pompa menggunakan auxiliary engine atau mesin tambahan yang terpisah dari mesin utama kendaraan",
          "Kapasitas tangki menyesuaikan chassis dan kebutuhan, umum sekitar 5.000 sampai 30.000 liter atau lebih",
          "Tangki dapat dibuat dari mild steel atau stainless steel dengan baffle plate, manhole, subframe reinforced, dan engine mounting yang kuat"
        ]
      },
      {
        title: "Sistem Independent Power dan Spray",
        items: [
          "Pompa air dapat digerakkan langsung oleh auxiliary engine melalui coupling, pulley, belt, atau konfigurasi mekanis lain",
          "Sistem spray dapat meliputi front spray, rear spray, side spray, gravity spray, spray bar, dan optional water cannon",
          "Tersedia opsi fuel tank auxiliary, control panel, valve control, hose reel, dan jalur pipa sesuai kebutuhan lapangan",
          "Sistem ini cocok untuk penyemprotan berdurasi panjang dengan tekanan dan debit air yang lebih mudah dikontrol"
        ]
      },
      {
        title: "Keunggulan Produk",
        items: [
          "Pompa bekerja mandiri tanpa membebani sistem PTO kendaraan secara langsung",
          "Lebih fleksibel untuk operasional saat unit berhenti lama di titik penyemprotan tertentu",
          "Tekanan dan debit air lebih stabil karena putaran auxiliary engine dapat disesuaikan",
          "Ideal untuk tambang, proyek infrastruktur, stockpile, quarry, kawasan industri, dan perkebunan"
        ]
      },
      {
        title: "Konfigurasi Opsional",
        items: [
          "Auxiliary diesel engine atau auxiliary gasoline engine sesuai konfigurasi unit",
          "Water cannon, rear spray bar, side spray nozzle, front duck spray, dan fire fighting hose",
          "Cabin control, electric control panel, pneumatic valve control, level indicator, tool box, dan branding"
        ]
      }
    ]
  },
  {
    id: "karoseri-fuel-truck-tambang-01",
    title: "Karoseri Fuel Truck Tambang Engine Driven System",
    category: "Karoseri Fuel Truck Tambang",
    location: "Fuel truck engine driven untuk distribusi solar industri dan mobile fuel service",
    image: "/images/karoseri-fuel-truck-engine-driven-system-aut88.png",
    alt: "Karoseri Fuel Truck Tambang Engine Driven System Anugerah Urip Tehnik 88",
    description:
      "Karoseri Fuel Truck Tambang Engine Driven System Anugerah Urip Tehnik 88 merupakan kendaraan tangki bahan bakar yang dirancang khusus untuk kebutuhan distribusi, pengisian, dan support operasional bahan bakar di area pertambangan, proyek konstruksi, perkebunan, quarry, pelabuhan, kawasan industri, dan lokasi kerja berat lainnya. Unit ini menggunakan auxiliary engine atau mesin penggerak terpisah sehingga proses transfer bahan bakar dapat berjalan mandiri tanpa bergantung langsung pada putaran mesin utama kendaraan.",
    specificationGroups: [
      {
        title: "Spesifikasi Teknis Umum",
        items: [
          "Jenis produk: Karoseri Fuel Truck Tambang Engine Driven System untuk distribusi, transfer, dan pengisian bahan bakar",
          "Sistem penggerak pompa menggunakan auxiliary engine atau engine power pack yang bekerja mandiri",
          "Kapasitas tangki menyesuaikan chassis dan kebutuhan operasional, umum sekitar 5.000 sampai 30.000 liter atau lebih",
          "Tangki dapat dibuat single compartment atau multi compartment dengan material mild steel, carbon steel, atau stainless steel"
        ]
      },
      {
        title: "Sistem Transfer dan Komponen",
        items: [
          "Dilengkapi fuel transfer pump, flow meter, hose reel, selang pengisian, nozzle filling, filter system, dan valve system",
          "Grounding system, safety equipment, spill containment, dan kompartemen equipment dapat disesuaikan dengan standar operasional",
          "Subframe, mounting tangki, tangga, walkway anti-slip, dan engine mounting dibuat kuat untuk medan kerja berat",
          "Finishing menggunakan epoxy primer dan cat anti karat sesuai identitas armada"
        ]
      },
      {
        title: "Keunggulan Produk",
        items: [
          "Sistem pompa mandiri membuat proses pengisian bahan bakar tetap berjalan stabil saat unit berhenti di lapangan",
          "Sangat cocok untuk pengisian alat berat, genset, kendaraan operasional, dan equipment tambang",
          "Flow meter membantu pengukuran volume bahan bakar agar distribusi lebih terkontrol",
          "Desain dapat dikustom mengikuti kapasitas tangki, jenis pompa, hose reel, sistem safety, dan branding perusahaan"
        ]
      },
      {
        title: "Aplikasi Penggunaan",
        items: [
          "Distribusi solar industri di area tambang, quarry, batching plant, stockpile, dan perkebunan",
          "Pengisian bahan bakar alat berat, genset, armada hauling, kendaraan proyek, dan equipment lapangan",
          "Support fuel service untuk kawasan industri, pelabuhan, logistik, dan proyek infrastruktur"
        ]
      }
    ]
  },
  {
    id: "karoseri-fuel-truck-tambang-02",
    title: "Fuel Truck Tambang Hydraulic System",
    category: "Karoseri Fuel Truck Tambang",
    location: "Fuel truck hydraulic untuk distribusi bahan bakar dan mobile fuel service tambang",
    image: "/images/karoseri-fuel-truck-hydraulic-system-aut88.png",
    alt: "Karoseri Fuel Truck Tambang Hydraulic System Anugerah Urip Tehnik 88",
    description:
      "Karoseri Fuel Truck Tambang Hydraulic System Anugerah Urip Tehnik 88 merupakan kendaraan tangki bahan bakar yang dirancang untuk kebutuhan distribusi, transfer, dan pengisian bahan bakar di area pertambangan, proyek konstruksi, perkebunan, quarry, pelabuhan, kawasan industri, serta lokasi operasional berat lainnya. Sistem ini memanfaatkan PTO, hydraulic pump, hydraulic motor, control valve, dan fuel transfer pump sehingga proses pengisian bahan bakar dapat berjalan stabil, efisien, dan mudah dikontrol.",
    specificationGroups: [
      {
        title: "Spesifikasi Teknis Umum",
        items: [
          "Jenis produk: Karoseri Fuel Truck Tambang Hydraulic System untuk distribusi, transfer, dan pengisian bahan bakar",
          "Sistem penggerak pompa menggunakan hydraulic system melalui PTO kendaraan",
          "Komponen hidrolik dapat meliputi PTO, hydraulic pump, hydraulic motor, control valve, oil tank, dan hydraulic hose",
          "Kapasitas tangki menyesuaikan chassis dan kebutuhan operasional, umum sekitar 5.000 sampai 30.000 liter atau lebih"
        ]
      },
      {
        title: "Sistem Transfer dan Safety",
        items: [
          "Pompa transfer, flow meter, hose reel, selang pengisian, nozzle filling, filter system, dan valve system dapat dikustom",
          "Grounding system, APAR, emergency stop, spill containment, warning label, dan safety signage dapat dilengkapi sesuai kebutuhan",
          "Tangki, subframe, mounting, baffle plate, tangga, dan walkway dibuat heavy duty untuk medan kerja berat",
          "Finishing tangki dapat mengikuti identitas armada serta standar operasional perusahaan"
        ]
      },
      {
        title: "Keunggulan Produk",
        items: [
          "Performa transfer lebih stabil karena pompa dikendalikan melalui sistem hidrolik kendaraan",
          "Tidak memerlukan mesin penggerak tambahan seperti pada engine driven system",
          "Proses pengisian lebih praktis, terukur, dan mudah dioperasikan dengan flow meter serta hose reel",
          "Sangat cocok untuk alat berat, genset, kendaraan hauling, drilling unit, dan armada support tambang"
        ]
      },
      {
        title: "Aplikasi Penggunaan",
        items: [
          "Distribusi solar industri di area tambang, proyek konstruksi, quarry, dan stockpile",
          "Pengisian bahan bakar alat berat, genset, armada operasional, dan kendaraan support",
          "Mobile fuel service untuk kawasan industri, perkebunan, pelabuhan, dan logistik"
        ]
      }
    ]
  },
  {
    id: "karoseri-fuel-truck-tambang-03",
    title: "Fuel Truck Direct Couple PTO System",
    category: "Karoseri Fuel Truck Tambang",
    location: "Fuel truck direct couple PTO untuk distribusi solar industri dan pengisian alat berat",
    image: "/images/karoseri-fuel-truck-direct-couple-pto-system-aut88.png",
    alt: "Karoseri Fuel Truk Direct Couple PTO System Anugerah Urip Tehnik 88",
    description:
      "Karoseri Fuel Truck Tambang Direct Couple PTO Anugerah Urip Tehnik 88 merupakan kendaraan tangki bahan bakar yang dirancang untuk kebutuhan distribusi, transfer, dan pengisian bahan bakar di area pertambangan, proyek konstruksi, perkebunan, quarry, pelabuhan, kawasan industri, serta lokasi operasional berat. Sistem ini menggunakan tenaga langsung dari PTO kendaraan dan diteruskan ke pompa melalui coupling, drive shaft, atau adaptor mekanis sehingga transfer tenaga menjadi lebih efisien, responsif, dan stabil tanpa memerlukan mesin penggerak tambahan.",
    specificationGroups: [
      {
        title: "Spesifikasi Teknis Umum",
        items: [
          "Jenis produk: Karoseri Fuel Truck Tambang Direct Couple PTO untuk distribusi, transfer, dan pengisian bahan bakar",
          "Sistem penggerak pompa menggunakan Direct Couple PTO dari kendaraan melalui coupling, drive shaft, flange adaptor, atau universal joint",
          "Kapasitas tangki menyesuaikan chassis dan kebutuhan operasional, umum sekitar 5.000 sampai 30.000 liter atau lebih",
          "Tangki dapat dibuat single compartment atau multi compartment dengan konstruksi heavy duty dan baffle plate internal"
        ]
      },
      {
        title: "Sistem Transfer dan Komponen",
        items: [
          "Pompa transfer, flow meter, hose reel, selang pengisian, nozzle filling, filter system, dan valve system dapat dikonfigurasi sesuai kebutuhan",
          "Dudukan pompa dibuat presisi agar sejajar dengan jalur PTO dan mudah diakses untuk perawatan berkala",
          "Grounding system, APAR, emergency stop, spill kit storage, dan safety signage dapat ditambahkan sesuai standar operasional",
          "Finishing tangki dan kompartemen equipment dapat mengikuti identitas perusahaan pengguna"
        ]
      },
      {
        title: "Keunggulan Produk",
        items: [
          "Transfer tenaga lebih efisien karena tenaga dari kendaraan diteruskan langsung ke pompa",
          "Tidak membutuhkan auxiliary engine sehingga konfigurasi unit lebih sederhana dan ringkas",
          "Perawatan lebih mudah karena sistem mekanis direct couple lebih praktis untuk inspeksi berkala",
          "Sangat cocok untuk pengisian alat berat, genset, kendaraan support tambang, dan fuel service lapangan"
        ]
      },
      {
        title: "Aplikasi Penggunaan",
        items: [
          "Distribusi solar industri di area tambang, quarry, batching plant, dan stockpile",
          "Pengisian bahan bakar alat berat, armada hauling, genset, dan equipment proyek",
          "Fuel service untuk perkebunan, kawasan industri, pelabuhan, logistik, dan proyek infrastruktur"
        ]
      }
    ]
  },
  {
    id: "karoseri-bak-besi-01",
    title: "Karoseri Truk Bak Besi Dropside",
    category: "Karoseri Bak Besi",
    location: "Angkut material, barang produksi, dan kebutuhan proyek",
    image: "/images/karoseri-truk-bak-besi-dropside-aut88.jpg",
    alt: "Our Projects karoseri truk bak besi dropside PT Anugerah Urip Tehnik 88 untuk angkut material dan barang",
    description:
      "Karoseri Truk Bak Besi Dropside Anugerah Urip Tehnik 88 merupakan karoseri bak terbuka yang dirancang untuk kebutuhan angkut barang industri, material proyek, hasil perkebunan, alat kerja, mesin, barang logistik, hingga kebutuhan operasional harian perusahaan. Dengan sistem dropside atau bak buka samping, proses bongkar muat menjadi lebih mudah, cepat, dan fleksibel karena dinding bak dapat dibuka dari sisi kanan, kiri, maupun belakang sesuai desain.",
    specificationGroups: [
      {
        title: "Spesifikasi Teknis Umum",
        items: [
          "Jenis produk: Karoseri Truk Bak Besi Dropside untuk angkut material, logistik, hasil perkebunan, dan kebutuhan operasional",
          "Model bak terbuka dengan sistem dropside dan pintu samping kanan-kiri serta pintu belakang yang dapat dibuka-tutup",
          "Material rangka utama dapat menggunakan besi UNP, kanal C, atau baja profil dengan subframe reinforced",
          "Dinding bak dan lantai dapat menggunakan plat besi, mild steel plate, atau plat bordes heavy duty"
        ]
      },
      {
        title: "Sistem Konstruksi Dropside",
        items: [
          "Menggunakan engsel heavy duty, tiang penguat, handle lock, stopper, dan pengait pintu agar bak tetap aman saat membawa muatan",
          "Rear gate dan side gate dirancang untuk memudahkan loading dan unloading dari berbagai sisi kendaraan",
          "Dimensi bak, tinggi dinding, ketebalan plat, dan konfigurasi pintu dapat disesuaikan dengan jenis muatan dan tipe chassis",
          "Dapat ditambahkan tie down point, side guard, rear bumper, spakbor, dan lampu side marker sesuai kebutuhan armada"
        ]
      },
      {
        title: "Keunggulan Produk",
        items: [
          "Bongkar muat lebih cepat dan fleksibel dibanding bak konvensional karena akses dari samping dan belakang lebih mudah",
          "Konstruksi bak lebih kuat untuk mendukung material proyek, barang industri, mesin, dan kebutuhan distribusi lapangan",
          "Sistem pengunci aman membantu menjaga dinding bak tetap stabil saat kendaraan berjalan",
          "Finishing anti karat, warna armada, branding, dan kebutuhan legalitas dapat disesuaikan sejak awal pemesanan"
        ]
      }
    ]
  },
  {
    id: "karoseri-mobil-mbg-01",
    title: "Mobil Box Makan Bergizi",
    category: "Karoseri Mobil MBG",
    location: "Layanan pemenuhan gizi dan distribusi makanan",
    image: "/images/jasa-pembuatan-mobil-box-makan-bergizi-gratis-aut88.jpg",
    alt: "Our Projects jasa pembuatan mobil box makan bergizi gratis ANUGERAH URIP TEHNIK 88",
    description:
      "Mobil Box Makan Bergizi Anugerah Urip Tehnik 88 merupakan kendaraan distribusi makanan siap saji yang dirancang untuk mendukung pengiriman makanan bergizi secara aman, higienis, rapi, dan efisien. Unit ini cocok digunakan untuk kebutuhan distribusi katering, dapur produksi, program makan bergizi, sekolah, instansi, perusahaan, rumah sakit, pesantren, fasilitas sosial, hingga operasional logistik makanan harian.",
    specificationGroups: [
      {
        title: "Spesifikasi Teknis Umum",
        items: [
          "Jenis produk: Mobil Box Makan Bergizi atau food distribution box vehicle untuk distribusi makanan siap saji dan logistik pangan",
          "Model karoseri berupa box tertutup dengan opsi dry box, insulated box, atau thermal box sesuai kebutuhan operasional",
          "Interior dapat menggunakan stainless steel, aluminium, ACP food grade, atau material yang mudah dibersihkan",
          "Lantai box dapat menggunakan plat bordes aluminium, stainless steel, atau plywood heavy duty dengan lapisan anti-slip"
        ]
      },
      {
        title: "Sistem Desain Box Distribusi",
        items: [
          "Ruang box dapat dibuat dengan rak bertingkat, partisi, ventilasi, dan sistem pintu yang mendukung distribusi multi-drop",
          "Pintu belakang menggunakan double swing door dengan engsel heavy duty, locking bar, dan karet seal untuk membantu menjaga kebersihan ruang muatan",
          "Untuk kebutuhan tertentu, box dapat dilengkapi insulated panel, drain plug, LED interior lamp, dan rear step agar operasional lebih praktis",
          "Dimensi box, layout rak, material interior, dan branding armada dapat disesuaikan dengan pola distribusi pengguna"
        ]
      },
      {
        title: "Keunggulan Produk",
        items: [
          "Ruang muatan lebih higienis dan mudah dibersihkan sehingga lebih aman untuk distribusi makanan",
          "Makanan lebih terlindungi dari debu, hujan, panas langsung, dan kontaminasi luar selama perjalanan",
          "Rak penyimpanan dapat dikustom agar makanan, tray, kontainer, dan perlengkapan distribusi tertata rapi",
          "Cocok untuk operasional harian dengan rute sekolah, kantor, instansi, dapur produksi, dan fasilitas sosial"
        ]
      }
    ]
  },
  {
    id: "karoseri-mobil-mbg-02",
    title: "Karoseri Mobil MBG dengan Rak dan Bukaan Samping",
    category: "Karoseri Mobil MBG",
    location: "Distribusi makanan dan layanan bergerak",
    image: "/images/jasa-pembuatan-mobil-mbg-aut88.jpg",
    alt: "Karoseri mobil MBG ANUGERAH URIP TEHNIK 88 dengan rak dan bukaan samping untuk distribusi makanan",
    description:
      "Karoseri mobil MBG dapat dibuat dengan rak penyimpanan, kompartemen makanan, bukaan samping, dan platform kerja untuk memudahkan proses loading serta pelayanan. Desain seperti ini membantu operasional distribusi makanan menjadi lebih rapi dan efisien.",
    specificationGroups: [
      {
        title: "Layout Operasional",
        items: [
          "Rak dan kompartemen dibuat mengikuti kebutuhan jumlah paket atau wadah makanan",
          "Bukaan samping membantu akses pengambilan dan pengisian barang lebih mudah",
          "Lantai bordes dan panel interior dapat disesuaikan dengan kebutuhan kerja"
        ]
      }
    ]
  },
  {
    id: "karoseri-mobil-mbg-03",
    title: "Karoseri Mobil MBG Custom",
    category: "Karoseri Mobil MBG",
    location: "Kendaraan operasional program khusus",
    image: "/images/karoseri-mobil-mbg-murah-aut88.jpg",
    alt: "Karoseri mobil MBG ANUGERAH URIP TEHNIK 88 untuk kendaraan operasional program makanan",
    description:
      "Mobil MBG dapat dirancang sesuai chassis, ukuran box, jumlah rak, kebutuhan bukaan, dan standar operasional pelanggan. Unit ini cocok untuk layanan bergerak, distribusi makanan, dan kendaraan program khusus yang membutuhkan layout rapi serta mudah digunakan.",
    specificationGroups: [
      {
        title: "Kebutuhan Unit",
        items: [
          "Ukuran box, pintu, rak, partisi, dan finishing dapat menyesuaikan kebutuhan program",
          "Desain dibuat agar akses kerja lebih mudah dan kompartemen lebih tertata",
          "Konsultasi awal membantu menentukan spesifikasi yang sesuai fungsi dan anggaran"
        ]
      }
    ]
  },
  {
    id: "karoseri-custom-01",
    title: "Jasa Pembuatan Karoseri LPT Trailer",
    category: "Karoseri Custom",
    location: "Armada trailer dan kebutuhan angkut khusus",
    image: "/images/jasa-pembuatan-karoseri-lpt-trailer-aut88.jpg",
    alt: "Our Projects jasa pembuatan karoseri LPT trailer ANUGERAH URIP TEHNIK 88 untuk kendaraan operasional khusus",
    description:
      "Karoseri LPT trailer dibuat untuk kebutuhan angkut khusus yang membutuhkan struktur kuat, dudukan presisi, dan konfigurasi rangka sesuai fungsi operasional. Desain dapat disesuaikan dengan chassis, karakter beban, medan kerja, dan kebutuhan armada perusahaan.",
    specificationGroups: [
      {
        title: "Fungsi Kendaraan",
        items: [
          "Cocok untuk armada angkut khusus, pekerjaan proyek, perkebunan, kehutanan, dan kebutuhan industri",
          "Layout rangka dapat disesuaikan dengan jenis muatan dan pola kerja kendaraan",
          "Desain dibuat untuk mendukung stabilitas, kekuatan, dan kemudahan perawatan"
        ]
      },
      {
        title: "Konstruksi Unit",
        items: [
          "Subframe, bracket, dudukan, dan pengaman muatan disesuaikan dengan kebutuhan teknis",
          "Material dan ketebalan mengikuti karakter beban serta medan operasional",
          "Finishing cat dan perlengkapan keselamatan dapat mengikuti standar armada"
        ]
      }
    ]
  },
  {
    id: "karoseri-custom-tangki-storage",
    title: "Karoseri Tangki Storage",
    category: "Karoseri Custom",
    location: "Tangki penyimpanan industri",
    image: "/images/karoseri-tangki-storage-aut88.jpg",
    alt: "Our Projects karoseri tangki storage ANUGERAH URIP TEHNIK 88 untuk kebutuhan penyimpanan industri",
    description:
      "Karoseri Tangki Storage Anugerah Urip Tehnik 88 merupakan produk tangki penyimpanan yang dirancang untuk kebutuhan penyimpanan cairan, bahan bakar, air, chemical tertentu, limbah cair, oli, dan kebutuhan fluida industri lainnya. Tangki storage dibuat menyesuaikan kapasitas, jenis material, fungsi penggunaan, posisi instalasi, sistem inlet-outlet, serta standar operasional pengguna.",
    specificationGroups: [
      {
        title: "Spesifikasi Teknis Umum",
        items: [
          "Jenis produk: Tangki Storage untuk penyimpanan air, bahan bakar, oli, chemical tertentu, limbah cair, dan fluida industri",
          "Model tangki dapat berupa horizontal tank, vertical tank, cylindrical tank, rectangular tank, atau skid tank",
          "Material tangki dapat menggunakan mild steel, carbon steel, stainless steel, atau aluminium sesuai jenis fluida",
          "Tipe konstruksi dapat dibuat single wall, double wall, single compartment, atau multi compartment sesuai kebutuhan keamanan"
        ]
      },
      {
        title: "Sistem Desain dan Fitting",
        items: [
          "Rangka dudukan dapat menggunakan skid frame, saddle support, leg support, atau frame base sesuai posisi instalasi",
          "Tangki dapat dilengkapi manhole, inlet port, outlet port, drain valve, vent system, level indicator, nozzle, dan piping system",
          "Internal baffle, ladder, platform inspeksi, grounding point, serta overflow pipe dapat ditambahkan sesuai aplikasi",
          "Finishing interior dan exterior dapat disesuaikan dengan kebutuhan coating, perlindungan korosi, dan identitas perusahaan"
        ]
      },
      {
        title: "Keunggulan Produk",
        items: [
          "Desain benar-benar menyesuaikan kapasitas, lokasi penempatan, jenis fluida, dan kebutuhan sistem pengguna",
          "Konstruksi tangki dibuat kuat dan presisi untuk mendukung penyimpanan statis maupun operasional lapangan",
          "Mudah untuk inspeksi dan perawatan karena dapat dilengkapi akses maintenance, drain valve, ladder, dan platform",
          "Cocok untuk area industri, pertambangan, perkebunan, workshop alat berat, pabrik, gudang, dan batching plant"
        ]
      }
    ]
  },
  {
    id: "karoseri-custom-lube-truck-service",
    title: "Karoseri Lube Truck Service Tambang",
    category: "Karoseri Custom",
    location: "Unit layanan pelumasan dan maintenance tambang",
    image: "/images/karoseri-lube-truck-service-tambang-aut88.jpg",
    alt: "Our Projects karoseri lube truck service tambang ANUGERAH URIP TEHNIK 88 untuk layanan maintenance alat berat",
    description:
      "Lube Truck Service Tambang Anugerah Urip Tehnik 88 merupakan kendaraan servis bergerak yang dirancang khusus untuk mendukung kebutuhan perawatan, pelumasan, pengisian oli, grease, coolant, dan fluida kerja pada alat berat di area pertambangan, perkebunan, konstruksi, quarry, pelabuhan, hingga kawasan industri. Unit ini berfungsi sebagai mobile service unit yang membantu tim maintenance melakukan pekerjaan servis langsung di lapangan tanpa harus membawa alat berat kembali ke workshop.",
    specificationGroups: [
      {
        title: "Spesifikasi Teknis Umum",
        items: [
          "Jenis produk: Lube Truck Service Tambang atau mobile lubrication service truck untuk servis lapangan alat berat",
          "Dapat membawa multi-tank untuk engine oil, hydraulic oil, gear oil, transmission oil, coolant, grease, dan waste oil",
          "Sistem pompa dapat menggunakan air operated pump, electric pump, hydraulic pump, serta grease pump sesuai kebutuhan",
          "Dilengkapi hose reel, flow meter, oil dispensing gun, grease gun, air compressor, storage cabinet, dan work bench opsional"
        ]
      },
      {
        title: "Sistem Servis dan Layout",
        items: [
          "Setiap jenis fluida dapat dipisahkan dalam kompartemen berbeda agar servis lebih rapi dan tidak tercampur",
          "Pompa transfer menyalurkan fluida ke hose reel dan nozzle dispensing melalui flow meter dan control valve",
          "Untuk kebutuhan grease dan pneumatic tools, unit dapat dilengkapi compressor, air tank, dan grease system",
          "Layout tangki, hose reel, cabinet, lampu kerja, platform, dan akses operator dapat disesuaikan sesuai SOP maintenance"
        ]
      },
      {
        title: "Keunggulan Produk",
        items: [
          "Meningkatkan efisiensi maintenance alat berat karena servis dapat dilakukan langsung di lapangan",
          "Mengurangi downtime operasional karena alat berat tidak perlu selalu kembali ke workshop",
          "Sistem multi-fluida lebih terorganisir untuk oli baru, oli bekas, grease, coolant, dan perlengkapan servis",
          "Konstruksi body, subframe, dudukan tangki, cabinet, dan platform dibuat heavy duty untuk medan kerja berat"
        ]
      }
    ]
  },
  {
    id: "karoseri-custom-logging-pole-trailer",
    title: "Karoseri Logging Pole Trailer",
    category: "Karoseri Custom",
    location: "Armada kehutanan dan angkutan kayu",
    image: "/images/karoseri-logging-pole-trailer-aut88.jpg",
    alt: "Our Projects karoseri logging pole trailer ANUGERAH URIP TEHNIK 88 untuk armada angkutan kayu",
    description:
      "Karoseri Logging Pole Trailer Anugerah Urip Tehnik 88 merupakan unit trailer angkut kayu gelondongan yang dirancang untuk kebutuhan transportasi log, timber, hasil hutan industri, perkebunan, dan material panjang di area operasional berat. Unit ini dibuat dengan konstruksi rangka kuat, sistem penopang kayu yang stabil, bolster heavy duty, stake post, fifth wheel coupling, axle trailer, serta sistem pengereman yang disesuaikan dengan kebutuhan angkut kayu di medan kerja berat.",
    specificationGroups: [
      {
        title: "Spesifikasi Teknis Umum",
        items: [
          "Jenis produk: Karoseri Logging Pole Trailer atau trailer angkut kayu untuk log, timber, dan material panjang",
          "Material rangka utama dapat menggunakan baja konstruksi heavy duty, H-Beam, I-Beam, atau fabricated beam",
          "Dilengkapi bolster heavy duty, stake post, chain binder, tie down point, dan sistem coupling sesuai prime mover",
          "Konfigurasi axle dapat dibuat single axle, tandem axle, atau tridem axle dengan mechanical atau air suspension"
        ]
      },
      {
        title: "Sistem Konstruksi Trailer",
        items: [
          "Rangka utama dibuat reinforced pada titik beban, area coupling, dudukan axle, dan area bolster",
          "Stake post dan sistem pengikat muatan membantu menjaga kayu tetap stabil saat melintasi jalan hutan dan medan berat",
          "Sistem rem, landing leg, ban, velg, rear bumper, lampu trailer, mudguard, dan wiring dapat disesuaikan dengan desain unit",
          "Panjang trailer, jumlah axle, suspensi, dan posisi bolster dapat dibuat sesuai panjang log dan standar operasional pengguna"
        ]
      },
      {
        title: "Keunggulan Produk",
        items: [
          "Konstruksi heavy duty membantu mendukung angkutan kayu gelondongan dan material panjang berkapasitas besar",
          "Stabil untuk area kehutanan, perkebunan, jalan tanah, proyek, dan operasional industri kayu",
          "Distribusi beban lebih optimal karena desain dapat disesuaikan dengan prime mover dan karakter muatan",
          "Finishing anti karat, sistem pengaman muatan, dan perlengkapan trailer dapat diatur sesuai kebutuhan armada"
        ]
      }
    ]
  },
  {
    id: "karoseri-custom-truk-sampah-compactor",
    title: "Karoseri Truk Sampah Compactor",
    category: "Karoseri Custom",
    location: "Kendaraan pengangkut sampah dan kebersihan kota",
    image: "/images/karoseri-truk-sampah-compactor-aut88.jpg",
    alt: "Our Projects karoseri truk sampah compactor ANUGERAH URIP TEHNIK 88 untuk operasional kebersihan",
    description:
      "Karoseri truk sampah compactor dirancang untuk mendukung pengangkutan sampah dengan sistem pemadatan, bak tertutup, dan mekanisme kerja yang membantu operasional kebersihan lebih efisien, rapi, dan higienis.",
    specificationGroups: [
      {
        title: "Fungsi Compactor",
        items: [
          "Cocok untuk armada kebersihan, pengelolaan sampah, fasilitas umum, dan operasional kota",
          "Bak tertutup membantu mengurangi tumpahan dan menjaga area kerja lebih rapi",
          "Sistem pemadatan dapat dirancang sesuai kapasitas chassis dan kebutuhan rute"
        ]
      },
      {
        title: "Sistem dan Safety",
        items: [
          "Mekanisme hidrolik, hopper, ejector, dan pintu belakang disesuaikan kebutuhan teknis",
          "Panel kontrol, lampu kerja, reflektor, dan pengaman operator dapat ditambahkan",
          "Finishing cat dan branding dapat mengikuti identitas instansi atau perusahaan"
        ]
      }
    ]
  },
  {
    id: "karoseri-custom-truk-compactor-terbaik",
    title: "Karoseri Truk Compactor",
    category: "Karoseri Custom",
    location: "Unit compactor sesuai kebutuhan",
    image: "/images/karoseri-truk-compactor-terbaik-aut88.jpg",
    alt: "Our Projects karoseri truk compactor ANUGERAH URIP TEHNIK 88 dengan konstruksi bak tertutup",
    description:
      "Truk compactor dapat dirancang sesuai kebutuhan volume, sistem pemadatan, akses operator, rute kerja, dan standar armada. Unit ini cocok untuk kebutuhan kebersihan, pengangkutan sampah, dan layanan operasional lingkungan.",
    specificationGroups: [
      {
        title: "Desain Unit",
        items: [
          "Volume bak, bentuk bodi, dan sistem pemadatan menyesuaikan chassis serta kebutuhan kerja",
          "Akses operator dan komponen hidrolik disusun agar perawatan lebih mudah",
          "Desain dapat dikonsultasikan sejak awal agar fungsi kendaraan lebih tepat guna"
        ]
      },
      {
        title: "Pengerjaan dan Finishing",
        items: [
          "Struktur bodi dibuat dengan memperhatikan kekuatan, kebersihan, dan keselamatan kerja",
          "Pintu, panel, pengunci, lampu, dan perlengkapan safety dapat disesuaikan",
          "Finishing cat dibuat rapi mengikuti warna armada atau identitas instansi"
        ]
      }
    ]
  },
  {
    id: "jasa-body-repair-truk-01",
    title: "Bengkel Body Repair Truk",
    category: "Jasa Body Repair Truk",
    location: "Perbaikan kabin, body, panel, dan karoseri",
    image: "/images/bengkel-body-repair-truk-murah-aut88.jpg",
    alt: "Our Projects bengkel body repair truk ANUGERAH URIP TEHNIK 88 untuk perbaikan kabin dan karoseri",
    description:
      "Jasa body repair truk dilakukan untuk memperbaiki kabin, bodi, panel, bak, box, rangka ringan, dan bagian karoseri yang rusak akibat pemakaian, benturan, korosi, atau kebutuhan peremajaan armada. Pengerjaan membantu mengembalikan tampilan kendaraan agar lebih rapi, kuat, dan siap operasional.",
    specificationGroups: [
      {
        title: "Area Perbaikan",
        items: [
          "Perbaikan kabin, bodi, pintu, panel, bumper, dan area eksterior truk",
          "Perbaikan bak, box, dudukan, rangka ringan, dan bagian karoseri kendaraan komersial",
          "Pengelasan, penguatan, pendempulan, primer, pengecatan, dan finishing sesuai kondisi unit"
        ]
      },
      {
        title: "Kebutuhan Armada",
        items: [
          "Cocok untuk armada logistik, distribusi, proyek, tangki, dump truck, towing, dan kendaraan niaga",
          "Estimasi pekerjaan dapat dibantu melalui foto kondisi unit sebelum pemeriksaan lanjutan",
          "Finishing dapat menyesuaikan warna kendaraan, kebutuhan armada, dan identitas perusahaan"
        ]
      }
    ]
  },
  {
    id: "jasa-body-repair-truk-02",
    title: "Proses Repair Karoseri Truk",
    category: "Jasa Body Repair Truk",
    location: "Peremajaan armada kendaraan niaga",
    image: "/images/body-repair-truk-workshop-aut88.jpg",
    alt: "Our Projects proses body repair karoseri truk ANUGERAH URIP TEHNIK 88 di area workshop",
    description:
      "Proses repair karoseri truk mencakup pemeriksaan kondisi unit, perbaikan area yang rusak, penguatan bagian tertentu, persiapan permukaan, dan finishing agar kendaraan kembali layak tampil serta siap mendukung pekerjaan harian.",
    specificationGroups: [
      {
        title: "Proses Pengerjaan",
        items: [
          "Pemeriksaan kondisi awal berdasarkan foto atau unit yang masuk workshop",
          "Perapihan panel, penguatan ringan, dan perbaikan bagian karoseri yang terdampak",
          "Finishing akhir dilakukan menyesuaikan kebutuhan visual dan fungsi kendaraan"
        ]
      }
    ]
  },
  {
    id: "karoseri-box-besi-aluminium-02",
    title: "Karoseri Truk Box Aluminium",
    category: "Karoseri Box Besi & Aluminium",
    location: "Box aluminium ringan untuk distribusi barang harian",
    image: "/images/karoseri-truk-box-aluminium.png",
    alt: "Produk Kami karoseri truk box aluminium PT Anugerah Urip Tehnik 88",
    description:
      "Karoseri Truk Box Aluminium produksi Anugerah Urip Tehnik 88 merupakan solusi transportasi logistik modern yang dirancang untuk memberikan perlindungan maksimal terhadap muatan, bobot kendaraan yang lebih ringan, serta daya tahan tinggi terhadap korosi. Dibangun menggunakan struktur rangka baja berkekuatan tinggi yang dipadukan dengan panel aluminium berkualitas, unit ini menawarkan kombinasi optimal antara kekuatan struktural, efisiensi bobot, dan umur pakai yang panjang untuk kebutuhan distribusi barang manufaktur, FMCG, elektronik, farmasi, makanan dan minuman, tekstil, hingga logistik umum.",
    specificationGroups: [
      {
        title: "Spesifikasi Teknis Umum",
        items: [
          "Jenis produk: karoseri truk box aluminium",
          "Tipe karoseri: closed cargo body",
          "Fungsi: transportasi dan distribusi barang umum",
          "Dimensi box: sesuai dimensi chassis dan kebutuhan pelanggan",
          "Material panel: aluminium alloy sheet",
          "Material rangka utama: structural steel high strength",
          "Material cross member: structural steel",
          "Material atap: aluminium sheet",
          "Material lantai: plat bordes baja atau plywood heavy duty, opsional",
          "Material pintu: aluminium double rear door",
          "Metode penyambungan: welding dan riveting system",
          "Sistem finishing: powder coating atau industrial painting"
        ]
      },
      {
        title: "Konstruksi Karoseri",
        items: [
          "Main frame: heavy duty structural steel",
          "Side frame: reinforced steel frame",
          "Roof frame: aluminium reinforced structure",
          "Floor support: heavy duty cross member",
          "Corner post: reinforced steel column",
          "Rear portal: heavy duty door frame",
          "Front bulkhead: reinforced aluminium panel"
        ]
      },
      {
        title: "Panel Box dan Sistem Pintu",
        items: [
          "Panel samping, panel depan, dan panel belakang menggunakan aluminium alloy",
          "Atap: aluminium sheet",
          "Insulasi: opsional PU foam atau rockwool",
          "Sealant: industrial weatherproof sealant",
          "Tipe pintu: double swing rear door",
          "Material pintu: aluminium frame",
          "Engsel: heavy duty stainless steel",
          "Pengunci: flush lock system",
          "Door seal: rubber weather seal",
          "Side door tersedia sebagai opsi"
        ]
      },
      {
        title: "Lantai Box dan Sistem Penerangan",
        items: [
          "Material lantai: plat bordes baja atau marine plywood",
          "Ketebalan menyesuaikan kapasitas muatan",
          "Permukaan anti slip",
          "Floor reinforcement: heavy duty cross member",
          "LED tail lamp dan LED clearance lamp",
          "LED interior lamp opsional",
          "Reflective safety tape dan side marker lamp"
        ]
      },
      {
        title: "Sistem Keselamatan dan Pengecatan",
        items: [
          "Rear under run protection dan side under run protection",
          "Anti slip floor, heavy duty door lock, dan safety reflector",
          "Mud guard, wheel chock holder opsional, dan fire extinguisher bracket opsional",
          "Struktur baja: surface preparation, epoxy anti corrosion primer, dan polyurethane top coat",
          "Panel aluminium: natural finish, powder coating opsional, dan company livery"
        ]
      },
      {
        title: "Kompatibilitas Chassis dan Fitur Opsional",
        items: [
          "Kompatibel untuk Mitsubishi Canter, Mitsubishi Fighter, Hino Dutro, Hino Ranger, Isuzu ELF, Isuzu GIGA, UD Trucks, Mercedes-Benz, Scania, Volvo, dan Fuso FN/FM Series",
          "Chassis lain dapat digunakan sesuai GVW dan spesifikasi teknis",
          "Fitur opsional: side door, roll up door, full aluminium floor, PU foam insulation, refrigerated unit preparation, dan roof ventilation",
          "Interior dapat dilengkapi cargo tie down ring, interior cargo rail, hydraulic tail lift, rear folding step, toolbox, kamera mundur, sensor parkir, GPS tracking, interior LED lighting, dan branding"
        ]
      },
      {
        title: "Standar Manufaktur dan Keunggulan Produk",
        items: [
          "Menggunakan material aluminium berkualitas tinggi yang ringan, kuat, dan tahan korosi",
          "Struktur rangka dirancang menggunakan analisis pembebanan untuk menjaga stabilitas dan kekuatan selama operasional",
          "Proses fabrikasi menggunakan prosedur pengelasan sesuai WPS",
          "Setiap unit menjalani inspeksi dimensi, pemeriksaan kualitas sambungan, dan uji fungsi sebelum serah terima",
          "Dapat dilengkapi SRUT sesuai regulasi yang berlaku apabila spesifikasi karoseri dan chassis memenuhi persyaratan teknis",
          "Panel aluminium lebih ringan dibanding panel baja sehingga membantu efisiensi konsumsi bahan bakar dan kapasitas angkut",
          "Konstruksi heavy duty, desain modular, perawatan lebih mudah, dan cocok untuk distribusi FMCG, elektronik, farmasi, tekstil, otomotif, ekspedisi, e-commerce, hingga distribusi industri"
        ]
      }
    ]
  },
  {
    id: "karoseri-box-besi-aluminium-03",
    title: "Karoseri Truk Box Aluminium AUT88",
    category: "Karoseri Box Besi & Aluminium",
    location: "Tampak belakang box aluminium untuk armada distribusi",
    image: "/images/karoseri-truk-box-aluminium-aut88.png",
    alt: "Produk Kami karoseri truk box aluminium AUT88 tampak belakang"
  },
  {
    id: "karoseri-dump-truck-02",
    title: "Karoseri Dump Truck Telescopic",
    category: "Karoseri Dump Truck",
    location: "Bak dump hidrolik untuk material curah",
    image: "/images/karoseri-dump-truck-hidrolik-terbaik-aut88.jpg",
    alt: "Our Projects karoseri dump truck hidrolik PT Anugerah Urip Tehnik 88 dengan bak terangkat",
    description:
      "Karoseri Dump Truck Telescopic produksi Anugerah Urip Tehnik 88 merupakan unit angkutan material berkapasitas tinggi yang dirancang untuk memenuhi kebutuhan operasional di sektor pertambangan, konstruksi, infrastruktur, perkebunan, quarry, dan industri. Menggunakan sistem hydraulic telescopic cylinder, unit ini mampu melakukan proses pengangkatan bak secara cepat, stabil, dan efisien sehingga mempercepat siklus bongkar muatan serta meningkatkan produktivitas kerja.",
    specificationGroups: [
      {
        title: "Spesifikasi Teknis Umum",
        items: [
          "Jenis produk: karoseri dump truck telescopic",
          "Tipe karoseri: rear dump body",
          "Sistem pengangkatan: hydraulic telescopic cylinder",
          "Fungsi: pengangkutan dan pembongkaran material curah",
          "Material angkut: pasir, batu, tanah, agregat, batubara, ore, hasil tambang, dan material konstruksi",
          "Kapasitas bak sesuai chassis dan kebutuhan operasional",
          "Volume bak sekitar 6 sampai 30 meter kubik menyesuaikan chassis",
          "Material lantai: high tensile steel plate atau Hardox opsional",
          "Material dinding samping: high tensile steel plate",
          "Konstruksi bak: heavy duty reinforced dump body",
          "Metode pengelasan: MIG atau FCAW sesuai WPS",
          "Finishing: epoxy primer dan polyurethane industrial top coat"
        ]
      },
      {
        title: "Konstruksi Bak",
        items: [
          "Floor plate: high tensile steel",
          "Side plate: high tensile steel",
          "Front wall: reinforced steel panel",
          "Cross member: heavy duty structural steel",
          "Longitudinal beam: heavy duty steel frame",
          "Rear gate: auto release tailgate",
          "Hinge system: heavy duty alloy steel"
        ]
      },
      {
        title: "Sistem Hidrolik dan Struktur Pendukung",
        items: [
          "Hydraulic cylinder: front mounted telescopic cylinder",
          "Cylinder type: multi stage telescopic",
          "Hydraulic pump: PTO driven hydraulic pump",
          "Hydraulic tank: heavy duty steel reservoir",
          "Control valve: manual atau pneumatic hydraulic valve",
          "Working pressure disesuaikan spesifikasi sistem",
          "Hydraulic hose: high pressure hydraulic hose",
          "Oil filter: hydraulic return filter",
          "Sub frame: heavy duty structural steel",
          "Chassis mounting: flexible mounting system",
          "Mud guard: heavy duty rubber",
          "Fender: steel fender",
          "Rear protection: rear under run protection",
          "Side protection: side under run protection"
        ]
      },
      {
        title: "Sistem Keselamatan dan Pengecatan",
        items: [
          "Safety body prop dan hydraulic safety valve",
          "Rear tailgate automatic lock dan anti slip access step",
          "Reflective safety tape dan side marker lamp",
          "Rear working lamp dan wheel chock holder tersedia sebagai opsi",
          "Struktur baja melalui surface preparation, sanding dan cleaning, epoxy anti corrosion primer, serta polyurethane industrial top coat",
          "Warna sesuai identitas perusahaan dan company branding opsional"
        ]
      },
      {
        title: "Kompatibilitas Chassis dan Fitur Opsional",
        items: [
          "Kompatibel untuk Mitsubishi Fuso Fighter, Mitsubishi Fuso FN Series, Hino Ranger FM, Hino Profia, Isuzu GIGA, UD Trucks Quester, Mercedes-Benz Axor, Scania, Volvo, MAN Truck, dan chassis lain sesuai GVW serta spesifikasi teknis",
          "Fitur opsional: Hardox wear plate, high lift tailgate, automatic tailgate system, electric tarp system, manual tarp system, side extension board, rear camera, LED working lamp, toolbox heavy duty, water tank, fire extinguisher box, grease lubrication point, GPS tracking, reverse sensor, dan company branding"
        ]
      },
      {
        title: "Standar Manufaktur dan Keunggulan Produk",
        items: [
          "Material baja mengacu pada standar ASTM, JIS, atau SNI sesuai spesifikasi proyek",
          "Fabrikasi menggunakan prosedur pengelasan sesuai WPS untuk memastikan kualitas sambungan yang kuat dan konsisten",
          "Seluruh struktur bak melalui inspeksi dimensi, pemeriksaan visual hasil pengelasan, dan uji fungsi sistem hidrolik sebelum pengiriman",
          "Sistem hidrolik menggunakan komponen berkualitas industri untuk performa pengangkatan yang stabil dan aman",
          "Lapisan pengecatan industri memberi perlindungan optimal terhadap korosi dan abrasi",
          "Dapat dilengkapi SRUT sesuai regulasi yang berlaku apabila spesifikasi karoseri dan chassis memenuhi persyaratan teknis",
          "Sistem hydraulic telescopic memberikan sudut angkat tinggi, konstruksi heavy duty kuat untuk beban kerja berat, desain bak optimal untuk aliran material, struktur rangka kokoh, dapat dikustom sesuai kebutuhan, mudah perawatan, dan sangat sesuai untuk pertambangan, konstruksi, perkebunan, quarry, serta logistik material curah"
        ]
      }
    ]
  },
  {
    id: "karoseri-wing-box-02",
    title: "Karoseri Wing Box Logistik Retail",
    category: "Karoseri Wing Box",
    location: "Armada logistik dan distribusi modern",
    image: "/images/karoseri-truk-wing-box-terbaik-aut88.jpg",
    alt: "Our Projects karoseri wing box logistik retail PT Anugerah Urip Tehnik 88 dengan tampilan profesional",
    description:
      "Karoseri Truk Wing Box Logistik Retail Anugerah Urip Tehnik 88 dirancang untuk mendukung kebutuhan distribusi barang retail, FMCG, logistik modern, pergudangan, ekspedisi, hingga pengiriman barang volume besar dengan proses bongkar muat yang lebih cepat, efisien, dan aman. Menggunakan sistem wing side opening, karoseri ini memudahkan akses barang dari sisi kanan dan kiri kendaraan sehingga ideal untuk operasional gudang, distribution center, toko retail, supermarket, minimarket, maupun pengiriman antar kota.",
    specificationGroups: [
      {
        title: "Spesifikasi Teknis Umum",
        items: [
          "Jenis produk: karoseri truk wing box logistik retail",
          "Fungsi utama: distribusi barang retail, FMCG, logistik, ekspedisi, dan pergudangan",
          "Sistem pintu: wing side opening kanan-kiri dengan pintu belakang",
          "Model box: box tertutup dengan akses bukaan samping model sayap",
          "Material rangka utama: besi hollow, baja ringan struktural, atau material sesuai kebutuhan",
          "Material panel dinding: plat galvanis, aluminium composite, aluminium sheet, atau panel sesuai kebutuhan",
          "Material lantai: plat bordes, plat baja, atau plywood heavy duty optional",
          "Rangka lantai: besi UNP, kanal C, atau hollow reinforced structure",
          "Atap box: plat galvanis, aluminium, atau FRP optional",
          "Sistem engsel wing: heavy duty hinge dengan penguatan struktur samping",
          "Sistem buka-tutup: hydraulic shock, gas spring, atau mechanical assist sesuai desain",
          "Pengunci pintu: locking system heavy duty, handle lock, rod lock, dan seal pintu",
          "Pintu belakang: double swing door dua daun",
          "Karet seal: rubber seal untuk perlindungan dari debu dan air hujan",
          "Interior box luas, rapi, dan mudah dibersihkan",
          "Lampu dalam box optional LED interior lamp",
          "Dimensi box menyesuaikan chassis dan kebutuhan kapasitas muatan",
          "Chassis pendukung: light truck, medium truck, hingga heavy duty truck",
          "Finishing: epoxy primer, cat finishing, atau branding sesuai kebutuhan perusahaan",
          "Legalitas dapat disiapkan sesuai kebutuhan dokumen karoseri dan regulasi kendaraan",
          "Custom design: ukuran box, material, pintu, branding, rak, dan aksesoris dapat disesuaikan"
        ]
      },
      {
        title: "Keunggulan, Aplikasi, dan Opsi",
        items: [
          "Proses bongkar muat lebih cepat karena akses barang bisa dari kanan dan kiri",
          "Cocok untuk distribusi retail modern seperti minimarket, supermarket, gudang, ekspedisi, dan FMCG",
          "Kapasitas muatan lebih maksimal dengan ruang box yang luas dan fungsional",
          "Struktur kuat dan stabil pada lantai, dinding, pilar, engsel wing, dan titik tumpuan pintu",
          "Perlindungan barang lebih aman dari panas, hujan, debu, dan risiko kerusakan",
          "Tampilan profesional untuk armada bisnis dengan opsi warna, logo, striping, dan branding",
          "Aplikasi penggunaan: distribusi retail dan grosir, FMCG, minimarket, supermarket, ekspedisi antar kota, makanan kemasan, minuman, elektronik ringan, farmasi non-cold storage, warehouse, dan distribution center",
          "Opsi tambahan: branding armada, LED interior box, side door tambahan, rak interior, lashing point, rubber bumper, step atau tangga akses, rear bumper, side guard, dan material sesuai kebutuhan"
        ]
      }
    ]
  },
  {
    id: "karoseri-truk-tangki-trailer-aut-88",
    title: "Karoseri Truk Tangki Trailer AUT 88",
    category: "Karoseri Tangki",
    location: "Trailer tangki untuk distribusi cairan",
    image: "/images/karoseri-truk-tangki-trailer-aut-88.png",
    alt: "Produk kami karoseri truk tangki trailer AUT 88",
    description:
      "Karoseri Truk Tangki Trailer Anugerah Urip Tehnik 88 merupakan kendaraan angkut cairan berkapasitas besar yang diproduksi dengan standar manufaktur tinggi untuk memenuhi kebutuhan sektor industri, migas, pertambangan, perkebunan, konstruksi, logistik, hingga utilitas. Setiap unit dirancang menggunakan konstruksi baja berkekuatan tinggi, sistem pengelasan presisi, serta material tangki berkualitas sehingga menghasilkan produk yang kuat, aman, tahan lama, dan memiliki performa operasional yang optimal.",
    specificationGroups: [
      {
        title: "Spesifikasi Teknis Umum",
        items: [
          "Nama produk: Karoseri Truk Tangki Trailer AUT 88",
          "Jenis kendaraan: semi trailer tank atau full trailer tank",
          "Fungsi: pengangkutan berbagai jenis cairan",
          "Aplikasi: air bersih, air industri, BBM, solar, pertalite, pertamax, CPO, minyak nabati, chemical, limbah cair, molasses, dan cairan industri lainnya",
          "Standar produksi: mengacu pada standar manufaktur karoseri nasional",
          "Sistem produksi: menyesuaikan kebutuhan pelanggan"
        ]
      },
      {
        title: "Spesifikasi Tangki",
        items: [
          "Kapasitas tangki: sekitar 20.000 sampai 45.000 liter atau sesuai permintaan",
          "Bentuk tangki: silinder horizontal atau elliptical",
          "Material tangki: carbon steel ASTM A36, SS304, SS316, atau aluminium alloy",
          "Ketebalan shell: 4 mm sampai 8 mm menyesuaikan aplikasi",
          "Ketebalan head dish: 5 mm sampai 10 mm",
          "Internal baffle tersedia sesuai kebutuhan",
          "Jumlah kompartemen: 1 sampai 8 kompartemen, menyesuaikan kebutuhan",
          "Manhole: ukuran 20 inci sampai 24 inci heavy duty",
          "Breather valve sesuai aplikasi",
          "Sight glass dan level indicator tersedia sebagai opsi"
        ]
      },
      {
        title: "Sistem Pipa",
        items: [
          "Sistem loading: top loading atau bottom loading",
          "Sistem unloading: gravity, pump, atau PTO pump",
          "Diameter pipa: 2 inci sampai 6 inci",
          "Material pipa: carbon steel atau stainless steel",
          "Valve: ball valve atau butterfly valve",
          "API valve, emergency shut off valve, dan quick coupling tersedia sebagai opsi"
        ]
      },
      {
        title: "Rangka Trailer",
        items: [
          "Main frame: heavy duty high tensile steel",
          "Cross member: high strength steel",
          "King pin: 2 inci atau 3.5 inci, JOST atau setara",
          "Landing gear: heavy duty 28 ton",
          "Rear bumper: heavy duty"
        ]
      },
      {
        title: "Sistem Suspensi dan Axle",
        items: [
          "Suspensi: mechanical suspension atau air suspension",
          "Leaf spring, shock absorber, dan equalizer beam heavy duty",
          "Jumlah axle: 2 axle, 3 axle, atau menyesuaikan kebutuhan",
          "Kapasitas axle: 13 ton per axle",
          "Merk axle: BPW, FUWA, SAF, atau menyesuaikan kebutuhan",
          "Wheel hub heavy duty"
        ]
      },
      {
        title: "Sistem Rem dan Finishing",
        items: [
          "Brake system: full air brake",
          "Brake chamber: T30/30",
          "Parking brake: spring brake",
          "ABS tersedia sebagai opsi",
          "Surface preparation: sand blasting SA 2.5",
          "Primer: epoxy zinc rich primer",
          "Intermediate coat: epoxy high build",
          "Top coat: polyurethane automotive paint",
          "Warna: sesuai corporate identity"
        ]
      },
      {
        title: "Opsi Kustomisasi",
        items: [
          "Kapasitas tangki, jumlah kompartemen, dan material tangki dapat disesuaikan",
          "Pilihan material: carbon steel, SS304, SS316, atau aluminium",
          "Sistem pompa: hydraulic, PTO, atau electric",
          "Loading dan unloading system dapat dibuat sesuai kebutuhan",
          "API system, bottom loading system, dan vapor recovery system tersedia",
          "Fuel meter system dan flow meter digital tersedia sebagai opsi",
          "Thermal insulation dan heating coil tersedia untuk aplikasi tertentu",
          "Logo, livery perusahaan, dan desain khusus mengikuti standar operasional pelanggan"
        ]
      },
      {
        title: "Keunggulan dan Catatan Teknis",
        items: [
          "Desain engineering presisi untuk memastikan distribusi beban lebih seimbang",
          "Material berkualitas tinggi tahan terhadap tekanan, korosi, dan penggunaan jangka panjang",
          "Pengelasan profesional dengan kontrol kualitas di setiap tahapan produksi",
          "Konstruksi rangka heavy duty untuk berbagai kondisi jalan dan kebutuhan operasional",
          "Sistem perpipaan efisien untuk mempercepat proses loading dan unloading",
          "Desain memudahkan inspeksi, perawatan, dan servis berkala",
          "Konfigurasi fleksibel, finishing premium, dan dukungan legalitas termasuk pengurusan SRUT",
          "Seluruh spesifikasi bersifat umum dan dapat disesuaikan berdasarkan jenis cairan, kapasitas, konfigurasi sasis trailer, dan standar operasional pelanggan"
        ]
      }
    ]
  },
  {
    id: "karoseri-truk-tangki-air-5000-liter-aut-88",
    title: "Karoseri Truk Tangki Air 5.000 Liter AUT 88",
    category: "Karoseri Tangki",
    location: "Tangki air bersih kapasitas 5.000 liter",
    image: "/images/karoseri-truk-tangki-air-5000-liter-aut-88.png",
    alt: "Produk kami karoseri truk tangki air 5.000 liter AUT 88",
    description:
      "Karoseri Truk Tangki Air 5.000 Liter Anugerah Urip Tehnik 88 merupakan kendaraan angkut air yang dirancang untuk memberikan performa optimal dalam distribusi air bersih, penyiraman jalan, pengendalian debu, kebutuhan proyek konstruksi, perkebunan, pertambangan, hingga operasional instansi pemerintah. Tangki diproduksi menggunakan material baja berkualitas tinggi dengan proses fabrikasi presisi, pengelasan profesional, serta penguatan struktur internal sehingga menghasilkan konstruksi yang kokoh, aman, tahan terhadap tekanan operasional, dan memiliki umur pakai yang panjang.",
    specificationGroups: [
      {
        title: "Data Teknis Umum",
        items: [
          "Nama produk: Karoseri Truk Tangki Air 5.000 Liter",
          "Produsen: Anugerah Urip Tehnik 88",
          "Jenis kendaraan: truk tangki air",
          "Kapasitas efektif: sekitar 5.000 liter",
          "Fungsi: distribusi air bersih, penyiraman jalan, dust suppression, proyek konstruksi, industri, dan perkebunan",
          "Sistem produksi: menyesuaikan kebutuhan",
          "Standar produksi: mengacu pada standar manufaktur karoseri nasional"
        ]
      },
      {
        title: "Spesifikasi Tangki",
        items: [
          "Kapasitas tangki: sekitar 5.000 liter",
          "Bentuk tangki: silinder horizontal atau oval",
          "Material tangki standar: mild steel ASTM A36",
          "Opsi material: stainless steel SS304 atau SS316",
          "Ketebalan body: 4 mm",
          "Ketebalan head dish: 5 mm",
          "Penguat internal: baffle plate anti gelombang",
          "Jumlah kompartemen: single compartment",
          "Manhole: diameter 500 mm heavy duty",
          "Water level indicator optional",
          "Drain system tersedia"
        ]
      },
      {
        title: "Konstruksi Sub Frame",
        items: [
          "Material: high strength steel",
          "Sistem dudukan: flexible mounting",
          "Cross member: heavy duty",
          "Anti vibrasi: rubber mounting"
        ]
      },
      {
        title: "Sistem Pengisian dan Pengeluaran Air",
        items: [
          "Top loading: standar",
          "Bottom filling: optional",
          "Inlet pipe: 3 inci",
          "Filling valve: ball valve",
          "Gravity discharge: standar",
          "Water pump: PTO driven atau engine driven, opsional",
          "Kapasitas pompa menyesuaikan kebutuhan",
          "Outlet pipe: 2.5 inci sampai 3 inci",
          "Ball valve heavy duty"
        ]
      },
      {
        title: "Sistem Penyemprotan dan Aksesoris Standar",
        items: [
          "Front spray dan rear spray: standar",
          "Side spray dan water cannon: optional",
          "Spray nozzle: heavy duty brass",
          "Heavy duty manhole cover",
          "Tangga belakang anti slip dan walkway anti slip",
          "Safety hand rail, toolbox, mud guard, dan wheel chock holder",
          "Reflective safety tape, rear protection bar, dan side guard",
          "Water level pipe dan stainless steel name plate"
        ]
      },
      {
        title: "Finishing dan Dimensi Estimasi",
        items: [
          "Surface preparation: sand blasting SA 2.5",
          "Primer: epoxy zinc rich primer",
          "Intermediate coat: epoxy high build",
          "Top coat: polyurethane automotive paint",
          "Warna: sesuai corporate identity",
          "Panjang tangki: sekitar 3.000 sampai 3.500 mm",
          "Diameter tangki: sekitar 1.500 sampai 1.700 mm",
          "Tinggi keseluruhan menyesuaikan chassis",
          "Lebar maksimum sesuai regulasi kendaraan",
          "Dimensi dapat berubah sesuai merek dan tipe chassis yang digunakan"
        ]
      },
      {
        title: "Kompatibilitas Chassis dan Fitur Opsional",
        items: [
          "Dapat dipasang pada chassis 4x2 atau 4x4 seperti Hino Dutro, Mitsubishi Fuso Canter, Isuzu ELF, Toyota Dyna, dan UD Trucks light duty",
          "Chassis lain dapat digunakan sesuai GVW dan spesifikasi teknis",
          "Pompa PTO kapasitas besar dan self priming water pump",
          "Water cannon 360 derajat dan hydraulic hose reel",
          "Flow meter digital, pressure gauge, dan sensor level air digital",
          "Stainless steel tank, tangki food grade, dan internal coating anti korosi",
          "Logo cutting sticker, lampu rotary LED, kamera mundur, dan sistem remote water cannon"
        ]
      },
      {
        title: "Keunggulan Produk dan Legalitas",
        items: [
          "Heavy duty construction dengan sistem penguatan internal untuk meningkatkan kekuatan struktur dan mengurangi efek gelombang air",
          "Precision welding technology untuk sambungan yang kuat, rapi, dan meminimalkan risiko kebocoran",
          "Long service life berkat finishing sand blasting, epoxy primer, dan polyurethane paint",
          "High operational efficiency pada proses pengisian, distribusi, dan penyiraman air",
          "Easy maintenance karena komponen dirancang mudah diakses untuk inspeksi dan perawatan berkala",
          "Custom engineering solution untuk spesifikasi tangki, sistem pompa, konfigurasi penyemprotan, hingga pilihan material",
          "Diproduksi oleh tenaga kerja profesional dengan quality control di setiap tahap produksi",
          "Mendukung pengurusan SRUT, garansi kebocoran tangki sesuai ketentuan perusahaan, serta layanan purna jual yang responsif"
        ]
      }
    ]
  },
  {
    id: "karoseri-tangki-vacuum-crude-oil-aut-88",
    title: "Karoseri Tangki Vacuum Crude Oil AUT 88",
    category: "Karoseri Tangki",
    location: "Tangki vacuum untuk crude oil",
    image: "/images/karoseri-tangki-vacuum-crude-oil-aut-88.jpg",
    alt: "Produk kami karoseri tangki vacuum crude oil AUT 88",
    description:
      "Karoseri Tangki Vacuum Crude Oil merupakan kendaraan khusus yang dirancang untuk proses penghisapan, penyimpanan sementara, pengangkutan, dan pembuangan crude oil, oil sludge, drilling mud, waste oil, oily water, serta berbagai jenis limbah cair industri dengan viskositas sedang hingga tinggi. Unit diproduksi menggunakan konstruksi tangki heavy duty, sistem vacuum berkapasitas tinggi, serta rangka pendukung yang dirancang untuk memberikan kekuatan struktural, keamanan operasional, dan umur pakai yang panjang pada kondisi kerja industri yang berat.",
    specificationGroups: [
      {
        title: "Spesifikasi Teknis Umum",
        items: [
          "Jenis produk: karoseri tangki vacuum crude oil",
          "Fungsi: vacuum loading, transportation, dan discharge",
          "Media angkut: crude oil, oil sludge, waste oil, oily water, drilling mud, dan industrial liquid waste",
          "Kapasitas tangki: 5.000 sampai 20.000 liter atau sesuai kebutuhan",
          "Material shell tangki: carbon steel ASTM A36, SS400, atau ASTM A516 Grade 70 sebagai opsi",
          "Material head atau dish end: carbon steel pressed dish end",
          "Ketebalan shell: 6 mm sampai 10 mm menyesuaikan kapasitas",
          "Ketebalan head: 6 mm sampai 12 mm",
          "Internal baffle: full baffle plate, opsional sesuai kapasitas",
          "Metode pengelasan: full welding MIG, FCAW, atau SMAW sesuai WPS",
          "Pengujian kebocoran: hydrostatic test atau vacuum leak test",
          "Finishing permukaan: sand blasting, epoxy primer, dan polyurethane finish coat"
        ]
      },
      {
        title: "Sistem Vacuum",
        items: [
          "Jenis pompa: rotary vane vacuum pump atau liquid ring vacuum pump",
          "Kapasitas hisap disesuaikan kebutuhan operasional",
          "Maximum vacuum hingga sekitar 95 persen vacuum",
          "Sistem penggerak: PTO atau power take off",
          "Transmisi: gearbox heavy duty",
          "Safety system: vacuum relief valve",
          "Separator: oil mist separator",
          "Filter: vacuum filter system"
        ]
      },
      {
        title: "Sistem Pipa dan Pembuangan",
        items: [
          "Pipa hisap: carbon steel schedule pipe",
          "Diameter pipa: 3 inci sampai 6 inci",
          "Flexible hose: oil resistant industrial hose",
          "Valve: ball valve atau butterfly valve industrial grade",
          "Quick coupling: camlock aluminium atau stainless steel",
          "Drain valve: industrial drain valve",
          "Sistem discharge: vacuum pressure discharge",
          "Rear door: hydraulic opening system, opsional",
          "Bottom outlet: manual atau pneumatic valve",
          "Hydraulic cylinder: double acting hydraulic cylinder"
        ]
      },
      {
        title: "Konstruksi Karoseri dan Sistem Akses",
        items: [
          "Sub frame: structural steel heavy duty",
          "Dudukan tangki: saddle support heavy duty",
          "Pengikat tangki: clamp system high strength",
          "Fender: steel fender",
          "Mud guard: heavy duty rubber",
          "Side protection: side under run protection",
          "Rear protection: rear under run protection",
          "Heavy duty manhole diameter 500 mm sampai 600 mm",
          "Anti slip walking platform dan safety hand rail",
          "Access ladder rear mounted, inspection hatch, dan drain cleaning port"
        ]
      },
      {
        title: "Pengecatan dan Kompatibilitas Chassis",
        items: [
          "Surface preparation dengan sand blasting SA 2.5, opsional sesuai kebutuhan",
          "Epoxy zinc rich primer",
          "Intermediate epoxy coating",
          "Polyurethane finish coat",
          "Warna sesuai identitas perusahaan",
          "Kompatibel dengan chassis Hino FM Series, Hino Ranger, Mitsubishi Fuso Fighter, Isuzu GIGA, UD Trucks, Mercedes-Benz, Scania, Volvo, MAN Truck, dan chassis lain sesuai GVW"
        ]
      },
      {
        title: "Fitur Opsional dan Standar Manufaktur",
        items: [
          "Hydraulic rear door dan hydraulic tilting tank",
          "Stainless steel tank, oil level indicator, vacuum pressure gauge, dan digital vacuum monitoring",
          "Flow meter, PTO interlock system, fire extinguisher box, dan toolbox heavy duty",
          "LED working lamp, rear camera, reverse alarm, dan side marker lamp LED",
          "Custom company livery",
          "Fabrikasi menggunakan prosedur pengelasan sesuai WPS",
          "Material mengacu pada standar ASTM, JIS, atau SNI sesuai kebutuhan proyek",
          "Pemeriksaan dimensi dan kualitas dilakukan di setiap tahap produksi",
          "Uji kebocoran dilakukan sebelum unit diserahterimakan",
          "Dokumentasi teknis dan quality control tersedia sesuai spesifikasi proyek"
        ]
      },
      {
        title: "Keunggulan Produk dan Catatan Teknis",
        items: [
          "Heavy duty construction untuk aplikasi industri berat",
          "High vacuum performance dengan efisiensi pengisian dan pengosongan yang optimal",
          "Custom engineering design sesuai kebutuhan kapasitas, media angkut, dan chassis",
          "High structural strength untuk meningkatkan keandalan operasional",
          "Corrosion protection system guna memperpanjang umur pakai tangki",
          "Easy maintenance design dengan akses inspeksi yang mudah",
          "High safety standard melalui penerapan komponen keselamatan dan sistem proteksi tekanan",
          "Seluruh spesifikasi bersifat umum dan dapat disesuaikan berdasarkan kebutuhan operasional pelanggan, jenis chassis, serta standar teknis proyek"
        ]
      }
    ]
  },
  {
    id: "karoseri-tangki-solar-industri-5000-liter-aut-88",
    title: "Karoseri Tangki Solar Industri 5.000 Liter AUT 88",
    category: "Karoseri Tangki",
    location: "Tangki solar industri kapasitas 5.000 liter",
    image: "/images/karoseri-tangki-solar-industri-5000-liter-aut-88.jpg",
    alt: "Produk kami karoseri tangki solar industri 5.000 liter AUT 88",
    description:
      "Karoseri Tangki Solar Industri 5.000 Liter dari Anugerah Urip Tehnik 88 merupakan unit kendaraan khusus yang dirancang untuk distribusi, pengangkutan, dan penyaluran bahan bakar solar secara aman, efisien, dan andal. Tangki diproduksi menggunakan konstruksi heavy duty dengan material baja berkualitas tinggi serta proses fabrikasi presisi untuk memastikan kekuatan struktur, ketahanan terhadap korosi, dan umur pakai yang panjang. Unit dapat dilengkapi sistem pemompaan, flow meter, hose reel, dan perlengkapan keselamatan untuk mendukung proses distribusi bahan bakar secara cepat, akurat, dan aman.",
    specificationGroups: [
      {
        title: "Spesifikasi Teknis Umum",
        items: [
          "Jenis produk: karoseri tangki solar industri",
          "Kapasitas tangki: 5.000 liter",
          "Media angkut: solar industri HSD atau biosolar",
          "Fungsi: transportasi dan distribusi bahan bakar solar",
          "Konfigurasi tangki: single compartment, dapat dibuat multi compartment sesuai permintaan",
          "Material tangki: carbon steel ASTM A36 atau SS400",
          "Ketebalan shell: sekitar 4 mm sampai 6 mm",
          "Ketebalan head: sekitar 5 mm sampai 6 mm",
          "Konstruksi tangki: full welded heavy duty construction",
          "Metode pengelasan: MIG, FCAW, atau SMAW sesuai WPS",
          "Leak test: hydrostatic test sebelum pengiriman",
          "Finishing: epoxy primer dan polyurethane top coat"
        ]
      },
      {
        title: "Sistem Distribusi Bahan Bakar",
        items: [
          "Pompa: diesel transfer pump",
          "Kapasitas pompa: sekitar 200 sampai 600 liter per menit, opsional",
          "Penggerak: PTO, electric motor, atau engine driven, opsional",
          "Flow meter: mechanical atau digital, opsional",
          "Fuel hose: oil resistant hose",
          "Diameter hose: 1.5 inci sampai 2 inci",
          "Hose reel: manual atau automatic, opsional",
          "Nozzle: automatic fuel nozzle",
          "Filter solar: fuel filter separator"
        ]
      },
      {
        title: "Perlengkapan Tangki dan Konstruksi Karoseri",
        items: [
          "Heavy duty manhole, breather valve, bottom outlet valve, dan drain valve",
          "Fuel level indicator, sampling point, dan overflow protection",
          "Emergency shut-off valve tersedia sebagai opsi",
          "Sub frame: structural steel heavy duty",
          "Dudukan tangki: saddle support",
          "Fender: steel fender",
          "Mud guard: heavy duty rubber",
          "Side under run protection dan rear under run protection standar",
          "Tangga belakang anti slip ladder dan platform atas anti slip walkway"
        ]
      },
      {
        title: "Pengecatan dan Kompatibilitas Chassis",
        items: [
          "Surface cleaning",
          "Epoxy anti corrosion primer",
          "Intermediate coating",
          "Polyurethane finish coat",
          "Warna sesuai identitas perusahaan",
          "Kompatibel untuk Mitsubishi Fuso Canter, Hino Dutro, Isuzu ELF, Toyota Dyna, Hino Ranger, Mitsubishi Fighter, Isuzu GIGA, dan chassis lain sesuai GVW"
        ]
      },
      {
        title: "Fitur Opsional dan Standar Manufaktur",
        items: [
          "Fitur opsional: flow meter digital, fuel management system, automatic hose reel, digital fuel counter, GPS tracking, LED working lamp, toolbox, APAR, grounding reel, emergency stop system, stainless steel piping, water separator filter, dan anti-siphon valve",
          "Material baja sesuai standar ASTM, JIS, atau SNI",
          "Fabrikasi menggunakan prosedur pengelasan sesuai WPS",
          "Seluruh sambungan las diperiksa visual dan dilakukan hydrostatic leak test sebelum unit dikirim",
          "Konstruksi rangka dirancang untuk mendistribusikan beban secara merata dan meningkatkan stabilitas kendaraan",
          "Sistem pengecatan industri memberi perlindungan terhadap korosi dan kondisi lingkungan berat",
          "Dapat diproduksi sesuai spesifikasi teknis dan kebutuhan operasional pelanggan"
        ]
      },
      {
        title: "Keunggulan Produk dan Legalitas",
        items: [
          "Kapasitas 5.000 liter ideal untuk distribusi bahan bakar skala industri",
          "Konstruksi heavy duty yang kuat dan tahan lama",
          "Desain tangki mengutamakan keamanan dan kemudahan operasional",
          "Sistem distribusi bahan bakar dapat dikustomisasi sesuai kebutuhan proyek",
          "Kompatibel dengan berbagai pilihan chassis kendaraan niaga",
          "Perawatan mudah dengan akses inspeksi yang praktis",
          "Finishing berkualitas tinggi untuk perlindungan maksimal terhadap korosi",
          "Didukung tenaga fabrikasi berpengalaman dan proses quality control yang ketat",
          "Dapat dilengkapi TERA Metrologi dan SRUT sesuai kebutuhan dan ketentuan peraturan yang berlaku apabila spesifikasi unit memenuhi persyaratan teknis"
        ]
      }
    ]
  },
  {
    id: "karoseri-truk-tangki-stainless-steel-5000-liter-aut-88",
    title: "Karoseri Truk Tangki Stainless Steel 5.000 Liter AUT 88",
    category: "Karoseri Tangki",
    location: "Tangki stainless steel kapasitas 5.000 liter",
    image: "/images/karoseri-truk-tangki-stainless-steel-5000-liter-aut-88.png",
    alt: "Produk kami karoseri truk tangki stainless steel 5.000 liter AUT 88"
  }
];




