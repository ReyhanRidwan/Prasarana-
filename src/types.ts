/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ServiceItem {
  name: string;
  description: string;
}

export interface ServiceCategory {
  id: "konstruksi" | "mekanikal";
  title: string;
  subtitle: string;
  description: string;
  image: string;
  services: ServiceItem[];
}

export interface PortfolioItem {
  id: number;
  title: string;
  category: "konstruksi" | "renovasi" | "mekanikal" | "baja-atap" | "kolam";
  location: string;
  description: string;
  image: string;
  tags: string[];
}

export interface TestimonialItem {
  id: number;
  name: string;
  role: string;
  location: string;
  text: string;
  rating: number;
  projectType: string;
  avatarSeed: string;
}

export interface WorkflowStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

// ----------------------------------------------------
// Static Data
// ----------------------------------------------------

export const serviceCategories: ServiceCategory[] = [
  {
    id: "konstruksi",
    title: "Konstruksi & Renovasi",
    subtitle: "Solusi Bangun Dari Nol & Perbaikan Sempurna",
    description: "Layanan konstruksi sipil terlengkap didukung material premium, pengawasan ahli, serta jaminan struktur kokoh jangka panjang.",
    image: "https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1782108075/5efa53e6-c1e6-44fe-b441-3ee6d7555cd8.png",
    services: [
      { name: "Bongkar bangunan", description: "Bongkar gedung tua / rumah lama secara aman, bersih, dan cepat menggunakan teknik terencana." },
      { name: "Pasang baja ringan", description: "Konstruksi rangka atap baja ringan berskala SNI dengan perhitungan bebas lendut/roboh." },
      { name: "Pemasangan atap", description: "Instalasi genteng metal, keramik, spandek, alderon, bitumen dengan waterproofing anti bocor." },
      { name: "Pemasangan kusen", description: "Pemasangan kusen, pintu, jendela berbahan alumunium premium, upvc, atau kayu solid pilihan." },
      { name: "Pemasangan plafon", description: "Plafon Gypsum, PVC, GRC bermotif modern dengan drop ceiling teratur & pengerjaan tanpa retak rambut." },
      { name: "Pekerjaan pondasi", description: "Pembuatan pondasi cakar ayam, pondasi batu kali, tiang pancang mini-pile untuk struktur beban berat." },
      { name: "Pembuatan sekat ruangan", description: "Pemasangan drywall, partisi kayu, gypsum double face untuk kebutuhan ruangan efisien." },
      { name: "Pembuatan kolam renang", description: "Desain dan konstruksi kolam renang komersial & residensial komplet dengan sistem filter & sirkulasi." },
      { name: "Renovasi rumah", description: "Perubahan layout, perluasan lantai tingkat, penambahan kamar baru dengan sentuhan estetis terkini." },
      { name: "Renovasi ruko", description: "Sipil ruko & fasad modern untuk branding tempat usaha fungsional dengan flow optimal." },
      { name: "Renovasi bangunan", description: "Pemugaran komprehensif bangunan publik, mess karyawan, gudang, dan kos-kosan." }
    ]
  },
  {
    id: "mekanikal",
    title: "Mekanikal & Listrik",
    subtitle: "Instalasi Tenaga & Jaringan Listrik Profesional",
    description: "Penataan kabel, panel distribusi, proteksi hubung singkat, perbaikan, serta pemeliharaan menyeluruh oleh teknisi kelistrikan besertifikasi.",
    image: "/assets/images/mekanikal-listrik.webp",
    services: [
      { name: "Instalasi listrik baru", description: "Desain jalur listrik tersembunyi (in-bow) yang aman dari risiko terbakar dan konsleting." },
      { name: "Perbaikan instalasi listrik", description: "Rewiring (penggantian kabel usang) dan pembersihan instalasi demi efisiensi biaya listrik bulanan." },
      { name: "Pemasangan lampu", description: "Instalasi lampu downlight LED, chandelier, track light, floodlight luar ruangan bertata estetik." },
      { name: "Pemasangan panel listrik", description: "Braket dan terminasi panel MDP/SDP, sistem kelistrikan genset, automatic transfer switch (ATS)." },
      { name: "Maintenance listrik berkala", description: "Inspeksi tahanan isolasi kabel, grounding test, pencegahan panas berlebih pada MCB ruko & kos." },
      { name: "Instalasi mekanikal bangunan", description: "Wiring AC sentral, instalasi pompa air pendorong (booster), exhaust fan industri, plumbing pasokan air bersih." },
      { name: "Troubleshooting kelistrikan", description: "Pencarian titik kebocoran arus listrik, pemutus daya meloncat tak menentu, korsleting cepat tertangani." }
    ]
  }
];

export const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "Renovasi Rumah Modern Minimalis",
    category: "renovasi",
    location: "Sunter, Jakarta Utara",
    description: "Renovasi total bangunan 2 lantai dengan konsep modern tropis, pembuatan facade kayu komposit dan perluasan area dapur kotor.",
    image: "/assets/images/jasa-renovasi.webp",
    tags: ["Rumah Mewah", "Tropis", "2 Lantai"]
  },
  {
    id: 2,
    title: "Pemasangan Baja Ringan & Atap Bitumen",
    category: "baja-atap",
    location: "Sentul City, Bogor",
    description: "Pemasangan struktur baja ringan bentang lebar anti karat bergaransi 15 tahun dilapisi atap aspal (bitumen) premium.",
    image: "/assets/images/jasa-baja-ringan.webp",
    tags: ["Baja Ringan", "Atap Bitumen", "Bebas Bocor"]
  },
  {
    id: 3,
    title: "Instalasi Listrik Gedung 3 Lantai",
    category: "mekanikal",
    location: "Gading Serpong, Tangerang",
    description: "Instalasi jalur listrik baru in-bow, perakitan panel distribusi utama, pemasangan lampu downlight estetik, dan sistem grounding.",
    image: "/assets/images/mekanikal-listrik.webp",
    tags: ["Panel MDP", "Kabel NYM", "Smart Lighting"]
  },
  {
    id: 4,
    title: "Pembangunan Kolam Renang Privat Luxury",
    category: "kolam",
    location: "Kemang, Jakarta Selatan",
    description: "Konstruksi kolam renang ukuran 8x4m lengkap dengan sistem overflow, batu alam sukabumi hijau, dan ruang pompa semi-basement.",
    image: "/assets/images/portofolio-kolam-renang.webp",
    tags: ["Pool Overflow", "Sukabumi Stone", "Led Underwater"]
  },
  {
    id: 5,
    title: "Pemasangan Struktur Rangka Atap Ruko",
    category: "konstruksi",
    location: "Harapan Indah, Bekasi",
    description: "Konstruksi atap spandek lapis peredam suara baja ringan berkekuatan tinggi di atas struktur ruko komersial.",
    image: "/assets/images/portofolio-baja-ringan.webp",
    tags: ["Ruko 3 Lantai", "Rangka SNI", "Spandek Sanded"]
  },
  {
    id: 6,
    title: "Pondasi Cakar Ayam & Konstruksi Beton Sipil Rumah Kost",
    category: "konstruksi",
    location: "Margonda, Depok",
    description: "Pengecoran pondasi Footplate (cakar ayam) dan perakitan besi struktural kokoh kedalaman 1.8 meter untuk rencana bangunan kost 3 tingkat.",
    image: "https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1782108102/198e5dd9-dd66-4e86-9ee2-da51d193c321.png",
    tags: ["Sipil & Pondasi", "Struktur Kokoh", "Beton K250"]
  },
  {
    id: 7,
    title: "Reterminasi Panel Kelistrikan Pabrik Pengolahan",
    category: "mekanikal",
    location: "Cikarang Industrial Estate",
    description: "Perapihan instalasi kabel daya motor 3-phase, penggantian MCB gosong, re-routing jalur kontrol, dan pengujian tahanan isolasi.",
    image: "/assets/images/portofolio-instalasi-listrik.webp",
    tags: ["Listrik 3 Phase", "Panel Ats", "Safety First"]
  },
  {
    id: 8,
    title: "Serah Terima Proyek Pembangunan Rumah Cluster",
    category: "konstruksi",
    location: "Bintaro Jaya, Tangerang Selatan",
    description: "Konstruksi rumah tinggal bergaya skandinavia dari pengerjaan pondasi hingga penyerahan kunci (turnkey project) dalam 6 bulan.",
    image: "/assets/images/tim-kontraktor.webp",
    tags: ["Selesai 100%", "Desain Mewah", "Garansi Serah Terima"]
  }
];

export const testimonials: TestimonialItem[] = [
  {
    id: 1,
    name: "Budi Santoso",
    role: "Pemilik Rumah Tinggal",
    location: "Menteng, Jakarta Pusat",
    text: "Merenovasi rumah tua peninggalan orang tua dengan tim Prasarana Pembangunan Masyarakat sangat memuaskan. Estimasi RAB transparan dari awal, pengerjaan rapi sekali pada detail plesteran dinding dan cat, tukangnya juga sopan sekali.",
    rating: 5,
    projectType: "Renovasi Rumah 2 Lantai",
    avatarSeed: "budi"
  },
  {
    id: 2,
    name: "Ibu Indah Permata",
    role: "Pemilik Rumah Kos",
    location: "Margonda, Depok",
    text: "Pengerjaan sekat ruangan gypsum double face, penambahan 6 kamar mandi dalam kost, dan pasang instalasi listrik baru semuanya selesai tepat waktu sebelum semesteran kampus mulai. Langsung bisa dihuni mahasiswa. Sangat direkomendasikan!",
    rating: 5,
    projectType: "Renovasi Bangunan Kost",
    avatarSeed: "indah"
  },
  {
    id: 3,
    name: "Haryono",
    role: "Pemilik Ruko Sembako",
    location: "Pasar Baru, Tangerang",
    text: "Luar biasa cepat penanganan masalah instalasi panel listrik ruko saya yang sering jepret. Teknisi kelistrikan datang bawa alat lengkap, dicari titik korsletingnya sampai tuntas, dan diganti kabel jalur utama. Harganya sangat rasional.",
    rating: 5,
    projectType: "Troubleshooting Panel Listrik",
    avatarSeed: "haryono"
  },
  {
    id: 4,
    name: "Hendra Wijaya",
    role: "Developer Cluster Perumahan",
    location: "Ciputat, Tangerang Selatan",
    text: "Sudah bermitra dalam 3 proyek pemasangan rangka atap baja ringan dan genteng beton. Gambar teknis akurat, presisi di lapangan sangat tinggi, kemiringan atap dicheck dengan waterpass laser. Hasil selalu anti-bocor.",
    rating: 5,
    projectType: "Borongan Atap & Baja Ringan",
    avatarSeed: "hendra"
  },
  {
    id: 5,
    name: "dr. Rian Pramudya",
    role: "Pemilik Hunian Pribadi",
    location: "Kelapa Gading, Jakarta Utara",
    text: "Konstruksi kolam renang outdoor di halaman belakang rumah dirancang dengan sangat profesional. Finishing dengan batu alam sukabumi hijau membuat air tampak jernih biru mewah. Garansi kebocoran struktur juga diberikan selama 5 tahun.",
    rating: 5,
    projectType: "Pembuatan Kolam Renang",
    avatarSeed: "rian"
  },
  {
    id: 6,
    name: "Ibu Maya Rosida",
    role: "Pemilik Butik Fashion",
    location: "Kemang, Jakarta Selatan",
    text: "Pemasangan plafon PVC bermotif kayu dan pemasangan kusen jendela aluminium dikerjakan sangat presisi. Sudut-sudut ruangan rapi, sambungan tidak terlihat kasat mata. Toko saya sekarang terlihat jauh lebih elegan dan premium.",
    rating: 5,
    projectType: "Pasang Plafon & Kusen Alumunium",
    avatarSeed: "maya"
  }
];

export const workflowSteps: WorkflowStep[] = [
  {
    step: "01",
    title: "Hubungi & Konsultasi",
    subtitle: "Konsultasi Gratis via WhatsApp",
    description: "Sampaikan rencana proyek Anda (bangun baru, renovasi, atap baja ringan, atau listrik). Tim CS ramah kami siap berdiskusi 24/7.",
    details: ["Fast response via Chat", "Identifikasi kebutuhan awal", "Estimasi kasar kisaran biaya"]
  },
  {
    step: "02",
    title: "Survey Lokasi Gratis",
    subtitle: "Analisis Lapangan Riil & Presisi",
    description: "Tim estimator kami akan datang langsung ke lokasi Anda untuk mengukur secara presisi, mengecek kekuatan struktur, dan foto dokumentasi.",
    details: ["Gratis biaya survey se-Jabodetabek", "Rekomendasi teknis material", "Konsultasi tatap muka"]
  },
  {
    step: "03",
    title: "Pembuatan RAB Transparan",
    subtitle: "Proposal Harga Rinci Sesuai Budget",
    description: "Kami buatkan Rencana Anggaran Biaya (RAB) tertulis secara transparan. Rincian ongkos jasa, volume material, spesifikasi merek, dan timeline kerja.",
    details: ["Tanpa biaya tersembunyi", "Spesifikasi merek tertulis", "Negosiasi fleksibel sesuai budget"]
  },
  {
    step: "04",
    title: "Penandatanganan SPK & Pengerjaan",
    subtitle: "Eksekusi Proyek oleh Tukang Handal",
    description: "Surat Perjanjian Kerja (SPK) disepakati, pengerjaan dimulai dipandu oleh Mandor/Project Manager berpengalaman agar tepat waktu.",
    details: ["Surat kesepakatan resmi terjamin", "Tenaga kerja khusus (spesialis)", "Laporan progress harian via WA"]
  },
  {
    step: "05",
    title: "Quality Check Bertahap",
    subtitle: "Pemeriksaan Kualitas Tanpa Celah",
    description: "Tim QC melakukan pengetesan berkala (test tekan pipa, test air anti-bocor atap, test kelayakan kelistrikan / grounding) di setiap progress.",
    details: ["Standardisasi kekuatan beton", "Inspeksi kerapian permukaan", "Uji fungsionalitas mcb & fitting"]
  },
  {
    step: "06",
    title: "Serah Terima & Garansi",
    subtitle: "Proyek Selesai & Jaminan Struktur",
    description: "Serah terima kunci / hasil pengerjaan. Kami menyertakan jaminan masa pemeliharaan (garansi kerusakan fisik) demi ketenangan pikiran Anda.",
    details: ["Pembersihan sisa material (bersih total)", "Sertifikat masa garansi tertulis", "Hubungan jangka panjang terpercaya"]
  }
];

export const faqItems: FAQItem[] = [
  {
    question: "Berapa biaya renovasi atau pembangunan rumah per meter persegi?",
    answer: "Biaya berkisar antara Rp 3,5 Juta - Rp 6 Juta per meter persegi, sangat bergantung pada jenis material finishing (contoh kelas standard, medium, mewah), kondisi lahan, dan tingkat kompleksitas arsitektur bangunan."
  },
  {
    question: "Apakah dikenakan biaya untuk Survey Lokasi dan Pembuatan RAB?",
    answer: "Sama sekali GRATIS untuk area Jabodetabek. Tim kami akan datang mengukur lokasi dan menyusun dokumen estimasi RAB secara rinci tanpa ada komitmen ataupun biaya di awal."
  },
  {
    question: "Apakah pengerjaan jasa kontraktor Anda dilengkapi Garansi?",
    answer: "Ya, kami memberikan Garansi Pemeliharaan tertulis selama 1 s.d. 3 bulan untuk pekerjaan minor (renovasi plafon, cat, sekat), dan Garansi Struktur hingga 1 tahun untuk pembangunan rumah baru / konstruksi dak beton."
  },
  {
    question: "Bagaimana sistem pembayaran termin pengerjaan proyek?",
    answer: "Sistem pembayaran dilakukan secara termin bertahap sesuai progress pengerjaan riil di lapangan (biasanya DP 30%, termin kedua, ketiga, hingga pelunasan setelah serah terima 100% selesai)."
  },
  {
    question: "Berapa biaya estimasi pemasangan baja ringan per meter persegi?",
    answer: "Pemasangan baja ringan bervariasi mulai dari Rp 130.000 s.d Rp 220.000 per meter persegi tergantung pada ketebalan baja ringan (C80/0.75 atau 1.00mm) dan jenis atap penutup yang dipilih (genteng metal, spandek, dll)."
  },
  {
    question: "Apakah tim Anda melayani jasa perbaikan instalasi listrik ruko skala kecil?",
    answer: "Tentu saja. Kami melayani perbaikan listrik skala kecil pengerjaan harian (seperti penggantian MCB, cari korsleting kabel ruko, pasang lampu gantung) hingga instalasi gedung skala besar 3-phase."
  },
  {
    question: "Berapa lama waktu pengerjaan untuk renovasi atap rumah?",
    answer: "Pekerjaan bongkar atap lama dan pasang rangka baja ringan baru hingga penutup atap untuk rumah tipe standar (luasan 100m2) biasanya selesai dalam 7 s.d. 12 hari kerja cuaca normal."
  },
  {
    question: "Bagaimana jika ada perubahan material / desain di tengah pengerjaan?",
    answer: "Perubahan akan kami formulasikan ke dalam CCO (Change Contract Order) dalam bentuk addendum tertulis yang disepakati bersama secara transparan, sehingga tidak ada tagihan mendadak di akhir proyek."
  },
  {
    question: "Apakah Anda juga menyediakan jasa pembuatan kolam renang dari nol?",
    answer: "Ya, kami melayani jasa penggalian, penulangan beton ganda pembesian, waterproofing khusus, instalasi pipa inlet/outlet, pemasangan mosaic tile, hingga set up pompa sirkulasi kolam renang."
  },
  {
    question: "Apakah tim tukang konstruksi Anda amanah dan berpengalaman?",
    answer: "Tentu. Setiap tukang kami adalah spesialis terlatih (bukan tukang serabutan) yang diawasi langsung oleh mandor konstruksi bersertifikasi untuk memastikan kualitas struktural terjaga dengan baik."
  }
];

export const generateWhatsAppLink = (messageType: "tanya" | "survey" | "layanan", value?: string) => {
  const phone = "6289652450663";
  let text = "";
  
  if (messageType === "survey") {
    text = "Halo Prasarana Pembangunan Masyarakat, saya ingin menjadwalkan Survey Lokasi Gratis untuk kebutuhan konstruksi / renovasi bangunan saya.";
  } else if (messageType === "layanan" && value) {
    text = `Halo Prasarana Pembangunan Masyarakat, saya tertarik dengan Layanan: *${value}*. Mohon informasi estimasi biaya dan konsultasi tekniknya.`;
  } else {
    text = "Halo Prasarana Pembangunan Masyarakat, saya butuh layanan konstruksi/renovasi/listrik. Mohon info pricelist dan konsultasi gratis.";
  }
  
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
};
