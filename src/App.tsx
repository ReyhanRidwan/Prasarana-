/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  serviceCategories, 
  generateWhatsAppLink 
} from "./types";
import Estimator from "./components/Estimator";
import Portfolio from "./components/Portfolio";
import ProjectGallery from "./components/ProjectGallery";
import FAQ from "./components/FAQ";
import { 
  HardHat, 
  Phone, 
  CheckCircle2, 
  Award, 
  ShieldCheck, 
  ChevronRight, 
  Menu, 
  X, 
  MapPin, 
  Ruler, 
  Star, 
  Users, 
  Sparkles, 
  Zap, 
  MessageCircle, 
  ArrowRight, 
  Clock,
  Compass,
  DollarSign,
  FileText,
  Key,
  ShieldAlert,
  HelpCircle,
  ThumbsUp,
  Briefcase,
  Calculator
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<"konstruksi" | "mekanikal">("konstruksi");
  const [surveyModalOpen, setSurveyModalOpen] = useState(false);
  
  // Custom modal form states with Automated Screening System
  const [formNama, setFormNama] = useState("");
  const [formWhatsApp, setFormWhatsApp] = useState("");
  const [formLokasi, setFormLokasi] = useState("");
  const [formKategori, setFormKategori] = useState("Renovasi Rumah");
  const [formAnggaran, setFormAnggaran] = useState("");
  const [formLegalitas, setFormLegalitas] = useState("Sertifikat Hak Milik (SHM)");
  const [formPesan, setFormPesan] = useState("");

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formAnggaran || !formLokasi || !formLegalitas) {
      alert("Mohon lengkapi seluruh data screening (Anggaran, Lokasi, dan Legalitas Tanah) terlebih dahulu!");
      return;
    }

    const phoneNum = "6289652450663";
    const formattedText = `Halo Prasarana Pembangunan Masyarakat, saya ingin membuat janji temu & mengajukan *Survey Lokasi* (Lolos Screening Otomatis):

📌 *DATA KLIEN & PROYEK:*
- *Nama Klien:* ${formNama}
- *No. WhatsApp:* ${formWhatsApp}
- *Kategori Pekerjaan:* ${formKategori}

📋 *DATA KUALIFIKASI / SCREENING WAJIB:*
- *Alokasi Anggaran:* ${formAnggaran}
- *Lokasi Detail Proyek:* ${formLokasi}
- *Sertifikat / Legalitas Tanah:* ${formLegalitas}

💡 *Pesan / Catatan Lapangan:*
${formPesan || "-"}

Saya setuju dengan ketentuan screening ini dan siap dikonfirmasi jadwal survey lapangan. Terima kasih!`;
    
    window.open(`https://wa.me/${phoneNum}?text=${encodeURIComponent(formattedText)}`, "_blank");
    setSurveyModalOpen(false);
  };

  const statCards = [
    { title: "Tim Berpengalaman", val: "12+ Tahun", desc: "Tukang Tersertifikasi & Mandor Profesional", icon: Users, color: "from-blue-500/10 to-blue-500/20" },
    { title: "Harga Transparan", val: "RAB Matang", desc: "Spesifikasi Merek Jelas, Tanpa Biaya Tersembunyi", icon: DollarSign, color: "from-amber-500/10 to-amber-500/20" },
    { title: "Pengerjaan Rapi", val: "Presisi Tinggi", desc: "Pemeriksaan Kerapatan Semen, Plafon, & Cat", icon: HardHat, color: "from-orange-500/10 to-orange-500/20" },
    { title: "Layanan Bergaransi", val: "Garansi Struktur", desc: "Sertifikat Garansi Hingga 1 Tahun Penuh", icon: ShieldCheck, color: "from-emerald-500/10 to-emerald-500/20" }
  ];

  const workflowSteps = [
    { step: "01", title: "Hubungi CS", desc: "Diskusi awal rencana pengerjaan gratis via WA.", icon: Phone },
    { step: "02", title: "Survey Lokasi", desc: "Pengukuran rincian lapangan riil & presisi.", icon: Ruler },
    { step: "03", title: "Penawaran RAB", desc: "Dokumen proposal biaya dengan transparansi penuh.", icon: FileText },
    { step: "04", title: "Pengerjaan", desc: "Pengerjaan di bawah mandor sipil khusus.", icon: HardHat },
    { step: "05", title: "Quality Check", desc: "Pengujian kekuatan konstruksi & kerapian menyeluruh.", icon: ShieldCheck },
    { step: "06", title: "Serah Terima", desc: "Serah terima kunci, hasil bersih, & sertifikat garansi.", icon: Key }
  ];

  const keunggulanItems = [
    { title: "Survey Gratis Se-Jabodetabek", desc: "Tanpa biaya sepeser pun untuk mengukur lokasi Anda. Kami jadwalkan langsung sesuai ketersediaan waktu Anda.", icon: MapPin },
    { title: "Konsultasi Estimasi Gratis", desc: "Ingin curhat masalah retak rambut, konstruksi atap melengkung, atau sekat interior? Hubungi kami langsung tanpa komitmen.", icon: Compass },
    { title: "Tukang Berpengalaman Swadaya", desc: "Setiap segmen pengerjaan (baja ringan, plester semen, kelistrikan) ditangani tukang spesialis bersertifikasi resmi, bukan serabutan.", icon: Award },
    { title: "Harga Sangat Kompetitif", desc: "Pembelian bahan baku grosir berskala besar membuat kami mampu menawarkan material berkualitas tinggi dengan harga hemat bersahabat.", icon: DollarSign },
    { title: "Material Berkualitas SNI asli", desc: "Jaminan keaslian material. Besi beton full, kabel listrik SNI LMK (Kabelindo/Eterna), baja ringan merek terekspos.", icon: ShieldCheck },
    { title: "Surat Garansi Resmi Tertulis", desc: "Bebas khawatir perihal bocor atap pasca hujan atau keretakan plesteran baru. Kami menjamin pemeliharaan gratis bergaransi.", icon: ShieldAlert }
  ];

  const coreLayanan = serviceCategories.find(c => c.id === activeCategory)!;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased selection:bg-orange-500 selection:text-white">
      
      {/* ---------------------------------------------------- */}
      {/* FLOATING WHATSAPP CTA BADGE */}
      {/* ---------------------------------------------------- */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2 group">
        <div className="bg-slate-900 border border-slate-700/80 text-white text-xs font-semibold py-2 px-3 rounded-xl shadow-xl transition-all opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 duration-300 max-w-xs text-right leading-relaxed hidden sm:block">
          🔴 <span className="text-emerald-400 font-bold">Online</span> — Konsultasi Gratis Sekarang!
        </div>
        <a
          href={generateWhatsAppLink("tanya")}
          target="_blank"
          rel="noreferrer"
          className="bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white p-4 rounded-full shadow-2xl transition-all hover:scale-110 flex items-center justify-center relative glow-orange group animate-bounce duration-1000"
          id="btn-whatsapp-floating"
        >
          <MessageCircle className="w-7 h-7" />
          <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-[10px] font-bold text-white h-5 w-5 rounded-full flex items-center justify-center border-2 border-slate-50">
            1
          </span>
        </a>
      </div>

      {/* ---------------------------------------------------- */}
      {/* NAVIGATION BAR */}
      {/* ---------------------------------------------------- */}
      <header className="sticky top-0 z-40 w-full header-blur border-b border-slate-800/80 transition-all text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo Group */}
            <a href="#" className="flex items-center gap-3 group">
              <div className="bg-slate-900 border border-slate-800 p-1 rounded-xl transition-all overflow-hidden flex items-center justify-center w-12 h-12 shrink-0">
                <img 
                  src="https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1782108009/prasarana_pembangunan_d32sta.webp" 
                  alt="Logo Prasarana Pembangunan" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain transform group-hover:scale-105 transition-transform"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black tracking-tight leading-none text-base sm:text-lg">
                  PRASARANA
                </span>
                <span className="font-sans font-medium text-[10px] sm:text-xs text-orange-400 leading-normal tracking-wider">
                  PEMBANGUNAN MASYARAKAT
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-300">
              <a href="#tentang-kami" className="hover:text-orange-400 transition-colors">Tentang Kami</a>
              <a href="#layanan" className="hover:text-orange-400 transition-colors">Layanan Kami</a>
              <a href="#portfolio" className="hover:text-orange-400 transition-colors">Portofolio</a>
              <a href="#kalkulator-rab" className="hover:text-orange-400 transition-colors">Kalkulator RAB</a>
              <a href="#faq" className="hover:text-orange-400 transition-colors">FAQ</a>
            </nav>

            {/* Header Actions */}
            <div className="hidden md:flex items-center gap-3">
              <button
                onClick={() => setSurveyModalOpen(true)}
                className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs py-2.5 px-4 rounded-xl border border-slate-700 transition-all cursor-pointer"
              >
                Minta Survey Lokasi
              </button>
              <a
                href={generateWhatsAppLink("tanya")}
                target="_blank"
                rel="noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow-lg transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Phone className="w-3.5 h-3.5" /> Jasa +62 896-5245-0663
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-300 hover:text-white focus:outline-none transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Flyout Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden border-t border-slate-800 bg-slate-950 text-slate-200 overflow-hidden"
            >
              <div className="px-5 py-6 space-y-4">
                <a 
                  href="#tentang-kami" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block font-semibold hover:text-orange-400 transition-colors"
                >
                  Tentang Kami
                </a>
                <a 
                  href="#layanan" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block font-semibold hover:text-orange-400 transition-colors"
                >
                  Layanan Kami
                </a>
                <a 
                  href="#portfolio" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block font-semibold hover:text-orange-400 transition-colors"
                >
                  Portofolio
                </a>
                <a 
                  href="#kalkulator-rab" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block font-semibold hover:text-orange-400 transition-colors"
                >
                  Kalkulator RAB
                </a>
                <a 
                  href="#faq" 
                  onClick={() => setMobileMenuOpen(false)}
                  className="block font-semibold hover:text-orange-400 transition-colors"
                >
                  FAQ
                </a>
                
                <div className="pt-4 border-t border-slate-800 flex flex-col gap-3">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setSurveyModalOpen(true);
                    }}
                    className="w-full bg-slate-900 border border-slate-700 hover:bg-slate-800 text-white font-bold text-center py-3 rounded-xl transition-all"
                  >
                    Minta Survey Lokasi
                  </button>
                  <a
                    href={generateWhatsAppLink("tanya")}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-center py-3 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4" /> Hubungi WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ---------------------------------------------------- */}
      {/* FORCE ALIGNED HERO SECTION */}
      {/* ---------------------------------------------------- */}
      <section className="relative text-white overflow-hidden bg-slate-950 pt-16 pb-24 md:pt-24 md:pb-36">
        {/* Background Image with Deep Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/images/hero-konstruksi.webp"
            alt="Jasa Konstruksi, Renovasi & Mekanikal Listrik"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-30 select-none pointer-events-none scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/85 to-slate-950/40" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Context Text */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-1.5 bg-orange-500/10 border border-orange-500/30 text-orange-400 px-4 py-1.5 rounded-full text-xs font-bold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5 text-orange-500 animate-pulse" /> KONTRAKTOR JABODETABEK RESMI & TERTULIS
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight text-white leading-[1.05]">
              Jasa Konstruksi, Renovasi & <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-500">Mekanikal Listrik</span> Profesional
            </h1>

            <p className="text-slate-300 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Melayani pembangunan, renovasi, instalasi listrik, baja ringan, atap, plafon, kolam renang dan berbagai kebutuhan konstruksi dengan hasil rapi dan berkualitas.
            </p>

            {/* Action CTA pair */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href={generateWhatsAppLink("tanya")}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-extrabold text-sm sm:text-base py-4 px-8 rounded-xl shadow-lg shadow-emerald-950/20 flex items-center justify-center gap-2 group transition-all transform hover:-translate-y-0.5"
              >
                <MessageCircle className="w-5 h-5 text-white" />
                Konsultasi Gratis via WhatsApp
              </a>
              <button
                onClick={() => setSurveyModalOpen(true)}
                className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-orange-400 hover:text-orange-300 font-bold text-sm sm:text-base py-4 px-8 rounded-xl border border-slate-700 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5"
              >
                Minta Survey Lokasi (FREE)
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Sub Guarantee text */}
            <p className="text-[11px] text-slate-400">
              * Bebas Biaya Survey Lapangan • Bebas Biaya Gambar 2D & RAB • Kontrak Perjanjian Sah Mulai Kerja
            </p>
          </div>

          {/* Quick Stats Sidebar Feature */}
          <div className="lg:col-span-5 bg-slate-900/60 backdrop-blur-md rounded-2xl border border-slate-800 p-6 sm:p-8 space-y-6">
            <h3 className="font-display font-black text-white text-lg sm:text-xl pb-3 border-b border-slate-800">
              Target Layanan Kami
            </h3>
            
            <div className="space-y-4 text-xs sm:text-sm">
              {[
                { title: "Pemilik Rumah", desc: "Bangun hunian minimalis, penambahan kamar baru, pembobokan, pengecatan dinding." },
                { title: "Pemilik Ruko / Kantor", desc: "Pembuatan fasad luar ruko, sekat partisi panel, hingga instalasi jalur listrik bisnis." },
                { title: "Pemilik Kos-Kosan", desc: "Konstruksi unit kos baru bertingkat dengan sekat anti-bising & pipa pembuangan lancar." },
                { title: "Developer & Perumahan", desc: "Kontrak pemborongan atap baja ringan berskala cluster & pembuatan pondasi sipil." }
              ].map((target, idx) => (
                <div key={idx} className="flex gap-3 py-3 border-b last:border-0 border-slate-800/50">
                  <div className="text-orange-500 font-mono font-bold text-sm">{idx + 1}.</div>
                  <div>
                    <h4 className="font-bold text-white mb-0.5">{target.title}</h4>
                    <p className="text-slate-400 leading-relaxed text-xs">{target.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* CORE FOUR STATISTICS GRID */}
      {/* ---------------------------------------------------- */}
      <section className="relative z-20 -mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {statCards.map((sc, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-5 border border-slate-200 shadow-md flex items-start gap-4 hover:border-orange-500/50 hover:-translate-y-1 transition-all group"
            >
              <div className="bg-orange-50 p-3 rounded-xl text-orange-600 shrink-0 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                <sc.icon className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-xs text-orange-600 font-bold block mb-0.5">{sc.val}</span>
                <h4 className="font-display font-extrabold text-slate-900 text-sm leading-snug">{sc.title}</h4>
                <p className="text-slate-500 text-[11px] mt-1 leading-relaxed">{sc.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* SECTION TENTANG KAMI */}
      {/* ---------------------------------------------------- */}
      <section id="tentang-kami" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Image Block Left with Orange Overlay */}
          <div className="lg:col-span-5 relative group">
            <div className="absolute inset-0 bg-orange-600 rounded-2xl transform rotate-3 scale-95 group-hover:rotate-1 group-hover:scale-98 transition-transform duration-300 z-0" />
            <div className="relative z-10 rounded-2xl overflow-hidden border border-slate-300 shadow-xl bg-slate-900 aspect-[4/3] w-full">
              <img
                src="/assets/images/tim-kontraktor.webp"
                alt="Tim Teknisi dan Kontraktor Prasarana Pembangunan Masyarakat"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform group-hover:scale-102 duration-500"
              />
            </div>
            
            {/* Absolute badge detail */}
            <div className="absolute -bottom-5 -right-5 z-20 bg-slate-900 text-white rounded-xl p-4 border border-slate-700 shadow-xl hidden sm:block">
              <p className="font-mono text-3xl font-black text-orange-400">100%</p>
              <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Garansi Keuntungan Struktur</p>
            </div>
          </div>

          {/* Context Block Right */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 bg-orange-50 border border-orange-200 text-orange-600 px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase">
              <Award className="w-3.5 h-3.5" /> JAMINAN KUALITAS & INTEGRITAS
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-900 leading-tight">
              Membangun Prasarana Terbaik dengan <span className="text-orange-500">Kombinasi Ketepatan Teknis</span> & Harga Transparan
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              **Prasarana Pembangunan Masyarakat** hadir sebagai solusi terpercaya di Jabodetabek untuk menjawab kekhawatiran Anda terhadap kualitas konstruksi yang asal-asalan, pembengkakan biaya tak menentu, atau kebocoran struktur berulang.
            </p>

            <p className="text-slate-600 text-sm leading-relaxed">
              Kami memadukan kekuatan tim teknik yang berpengalaman, mandor sipil yang disiplin, serta teknisi bersertifikasi kelistrikan untuk mewujudkan konstruksi yang tangguh dan estetik serta instalasi listrik yang dijamin aman untuk hunian Anda. Pembangunan dari nol, renovasi sebagian ruko, hingga instalasi baja ringan dan panel daya dikerjakan secara runut dan rapi sampai serah terima kunci.
            </p>

            {/* Core Pillars List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {[
                { title: "Material Berkualitas Atas", desc: "Kami hanya membelanjakan bahan SNI bermerek resmi yang kekuatannya teruji struktural." },
                { title: "Kepatuhan Waktu Proyek", desc: "Line timeline pengerjaan disusun presisi, dengan pelaporan progress mingguan." },
                { title: "Ketelitian Kerapian Kerja", desc: "Sudut sambungan plafon, plesteran, instalasi out-gate rapi tanpa retakan rambut." },
                { title: "Kepuasan Klien 100% Bergaransi", desc: "Pelayanan komplain ramah dengan surat garansi fisik tertulis sehabis proyek pasca serah terima." }
              ].map((pillar, j) => (
                <div key={j} className="flex gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-slate-900 text-xs sm:text-sm">{pillar.title}</h4>
                    <p className="text-slate-500 text-[11px] leading-relaxed mt-0.5">{pillar.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <a
                href={generateWhatsAppLink("tanya")}
                target="_blank"
                rel="noreferrer"
                className="bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-sm py-3.5 px-6 rounded-xl transition-all flex items-center justify-center gap-2 group shadow-md"
              >
                Pelajari Profil Selengkapnya
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
              <button
                onClick={() => setSurveyModalOpen(true)}
                className="text-orange-600 hover:text-orange-700 font-extrabold text-sm flex items-center justify-center gap-1 hover:underline cursor-pointer"
              >
                Atur Pertemuan Diskusi/Survey &rarr;
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* LAYANAN KAMI - DYNAMIC DETAILED CARDS & IMAGES */}
      {/* ---------------------------------------------------- */}
      <section id="layanan" className="py-24 bg-slate-900 text-white border-y border-slate-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Header section inside dark theme */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1 bg-orange-500/10 border border-orange-500/30 text-orange-400 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase mb-4">
              <Zap className="w-3.5 h-3.5" /> REKAPAN DETAIL LAYANAN UTAMA
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-white leading-tight">
              Layanan Spesialisasi Konstruksi, Renovasi & <span className="text-orange-500">Mekanikal Listrik</span>
            </h2>
            <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
              Kami membagi keahlian profesional kami ke dalam dua pilar utama. Klik tab di bawah ini untuk melihat detail masing-masing pekerjaan sipil & perbaikan daya kami.
            </p>
          </div>

          {/* Categories Filter Toggles */}
          <div className="flex items-center justify-center gap-3 max-w-xl mx-auto mb-12">
            {[
              { id: "konstruksi", label: "Konstruksi & Renovasi Sipil" },
              { id: "mekanikal", label: "Mekanikal & Kelistrikan" }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`w-1/2 text-center py-3.5 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all border cursor-pointer ${
                  activeCategory === cat.id
                    ? "bg-orange-500 border-orange-500 text-slate-950 shadow-lg shadow-orange-500/10 font-bold"
                    : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Active Category Display Block */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Column Left: High-Quality Generated Image Showcase */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl overflow-hidden border border-slate-800 aspect-[4/3] bg-slate-950">
                <img
                  src={coreLayanan.image}
                  alt={coreLayanan.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-102"
                />
              </div>
              <div className="bg-slate-950 border border-slate-800/80 rounded-2xl p-6">
                <h4 className="font-display font-extrabold text-orange-400 text-base mb-1">{coreLayanan.subtitle}</h4>
                <p className="text-slate-400 text-xs leading-relaxed">{coreLayanan.description}</p>
                
                <div className="mt-6 pt-5 border-t border-slate-800 flex items-center gap-4">
                  <a
                    href={generateWhatsAppLink("layanan", `Kategori Jasa ${coreLayanan.title}`)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 text-center bg-orange-500 hover:bg-orange-400 text-slate-950 font-extrabold py-3 px-4 rounded-xl text-xs transition-colors"
                  >
                    Tanya Layanan Ini via WA &rarr;
                  </a>
                </div>
              </div>
            </div>

            {/* Column Right: List of Services as Subcards */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {coreLayanan.services.map((srv, idx) => (
                <div
                  key={idx}
                  className="bg-slate-950/80 border border-slate-800/80 rounded-xl p-5 hover:border-orange-500/40 transition-all duration-300 space-y-2 group"
                >
                  <div className="flex items-center gap-2">
                    <div className="p-1 bg-orange-500/10 text-orange-500 rounded font-mono font-bold text-xs">
                      {String(idx + 1).padStart(2, "0")}
                    </div>
                    <h5 className="font-display font-black text-white text-xs sm:text-sm group-hover:text-orange-400 transition-colors leading-tight">
                      {srv.name}
                    </h5>
                  </div>
                  <p className="text-[11px] sm:text-xs text-slate-400 leading-relaxed font-normal">
                    {srv.description}
                  </p>
                  <div className="pt-2 flex items-center">
                    <a
                      href={generateWhatsAppLink("layanan", srv.name)}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[10px] text-orange-400/80 hover:text-orange-400 font-bold inline-flex items-center gap-0.5 group-hover:underline cursor-pointer"
                    >
                      Dapatkan Harga Jasa <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </a>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* EXPANDED INTERACTIVE PORTFOLIO COMPONENT */}
      {/* ---------------------------------------------------- */}
      <Portfolio />

      {/* ---------------------------------------------------- */}
      {/* PROJECT GALLERY SHOWCASE ACCORDING TO USER IMAGES */}
      {/* ---------------------------------------------------- */}
      <ProjectGallery />

      {/* ---------------------------------------------------- */}
      {/* KEUNGGULAN UTAMA SECTION */}
      {/* ---------------------------------------------------- */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header Section */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1 bg-orange-50 border border-orange-200 text-orange-600 px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase mb-3">
              <ThumbsUp className="w-3.5 h-3.5" /> REPUTASI TERPANTAU & TERTULIS
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-900 leading-tight">
              6 Keunggulan Utama Mempercayakan <span className="text-orange-500">Proyek Anda Kepada Kami</span>
            </h2>
            <p className="mt-3 text-slate-600 text-sm leading-relaxed">
              Kami menetapkan standar kerja yang tinggi sebagai pembeda dari penyedia jasa konvensional di luar sana.
            </p>
          </div>

          {/* Grid Container */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {keunggulanItems.map((ke, idx) => {
              const IconComp = ke.icon;
              return (
                <div
                  key={idx}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-6 hover:border-orange-500/50 hover:bg-white transition-all duration-300 group hover:shadow-lg hover:shadow-orange-500/5 cursor-pointer glow-orange"
                >
                  <div className="bg-orange-50 text-orange-600 p-3 rounded-xl w-fit group-hover:bg-slate-900 group-hover:text-amber-400 transition-colors">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h4 className="font-display font-black text-slate-900 text-sm mt-5 mb-2 leading-snug group-hover:text-orange-600 transition-colors">
                    {ke.title}
                  </h4>
                  <p className="text-slate-500 text-xs leading-relaxed leading-relaxed font-normal">
                    {ke.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Prompt banner under cards */}
          <div className="mt-12 bg-slate-900 rounded-2xl p-6 border border-slate-800 text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center md:text-left">
              <p className="font-display font-bold text-sm sm:text-base text-white">Hubungi Tim Estimator Kami Hari ini!</p>
              <p className="text-slate-400 text-xs">Mulai konsultasi blueprint, pengerjaan konstruksi, dan penawaran budget.</p>
            </div>
            <div className="flex gap-3 w-full md:w-auto shrink-0">
              <a
                href={generateWhatsAppLink("survey")}
                target="_blank"
                rel="noreferrer"
                className="flex-1 md:flex-none text-center bg-orange-500 hover:bg-orange-400 text-slate-950 font-extrabold text-xs py-3.5 px-6 rounded-xl transition-all"
              >
                Minta Survey Lapangan Gratis
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* 6-STEP VISUAL TIMELINE OF WORKFLOW */}
      {/* ---------------------------------------------------- */}
      <section className="py-24 bg-slate-50/70 border-t border-slate-100 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header Section */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1.5 bg-orange-50 border border-orange-200 text-orange-600 px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase mb-3">
              <Clock className="w-3.5 h-3.5" /> PROSEDUR ALUR PEKERJAAN
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-900 leading-tight">
              6 Alur Proses Kerja <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-orange-600">Terstruktur & Rapi</span>
            </h2>
            <p className="mt-3 text-slate-600 text-sm leading-relaxed">
              Setiap proyek dikerjakan sesuai alur kerja baku yang profesional untuk menghindari perselisihan teknis dan memastikan kepuasan klien.
            </p>
          </div>

          {/* Timeline Grid layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 relative">
            {workflowSteps.map((ws, i) => {
              const StepIcon = ws.icon;
              return (
                <div
                  key={i}
                  className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4 hover:border-orange-500/50 hover:shadow-md transition-all group flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    {/* Header badge step */}
                    <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                      <span className="font-mono text-xl sm:text-2xl font-black text-slate-300 group-hover:text-orange-500 transition-colors leading-none">
                        {ws.step}
                      </span>
                      <div className="p-1.5 bg-slate-50 rounded text-slate-400 group-hover:bg-orange-50 group-hover:text-orange-600 transition-colors">
                        <StepIcon className="w-4 h-4" />
                      </div>
                    </div>

                    <h4 className="font-display font-black text-slate-900 text-xs sm:text-sm leading-snug">
                      {ws.title}
                    </h4>
                    
                    <p className="text-slate-500 text-[11px] leading-relaxed">
                      {ws.desc}
                    </p>
                  </div>
                  
                  {/* Visual bullet */}
                  <div className="pt-2">
                    <span className="text-[9px] font-bold text-orange-500 uppercase tracking-wider block bg-orange-50 py-0.5 px-1.5 rounded w-fit">
                      Tingkat {ws.step}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* INTERACTIVE CALC ESTIMATOR PANEL */}
      {/* ---------------------------------------------------- */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="kalkulator-rab-penilai">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-4 space-y-5">
            <div className="inline-flex items-center gap-1.5 bg-orange-50 border border-orange-200 text-orange-600 px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase">
              <Calculator className="w-3.5 h-3.5" /> KALKULATOR PENILAI MANDIRI
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-900 leading-tight">
              Hitung Perkiraan <span className="text-orange-500">Kebutuhan Proyek</span> Anda Sekarang
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Transparansi harga adalah janji komitmen kami. Gunakan alat hitung mandiri di samping untuk melakukan simulasi kisaran anggaran biaya dan jumlah hari kerja.
            </p>
            <div className="border-l-4 border-orange-500 pl-4 space-y-2 mt-4">
              <p className="text-xs text-slate-500 font-bold">Mengapa mencoba simulasi kami?</p>
              <p className="text-[11px] text-slate-400 leading-relaxed font-normal">
                ✔ Menyaring batas budget awal • ✔ Menghilangkan keraguan harga jebakan • ✔ Dapatkan detail data untuk didiskusikan dengan estimator riil kami pasca survey gratis.
              </p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <Estimator />
          </div>

        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* SECTION TESTIMONI (MINIMAL 6 REALISTIC TESTIMONIALS) */}
      {/* ---------------------------------------------------- */}
      <section className="py-24 bg-slate-900 text-white border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header Section */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-1 bg-orange-500/10 border border-orange-500/30 text-orange-400 px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase mb-3">
              <Users className="w-3.5 h-3.5" /> TESTIMONI UTAMA KLIEN KAMI
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-white leading-tight">
              Apa Kata Klien Mengenai <span className="text-orange-500">Kualitas Kerja Kami?</span>
            </h2>
            <p className="mt-3 text-slate-400 text-sm leading-relaxed">
              Berikut testimoni tulus dari para pemilik properti di Jabodetabek yang telah mempercayakan pengerjaan sipil & kelistrikannya kepada tim Prasarana Pembangunan Masyarakat.
            </p>
          </div>

          {/* Testimonial grid layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Budi Santoso", role: "Pemilik Rumah", loc: "Sunter, Jakarta Utara", text: `Merenovasi rumah tua 2 lantai dengan tim Prasarana Pembangunan Masyarakat sangat memuaskan. Estimasi RAB transparan kekerabatan, pengerjaan rapi sekali pada detail plesteran cat, tukangnya juga sopan sekali.`, tags: "Renovasi Rumah" },
              { name: "Ibu Indah Permata", role: "Ibu Kost", loc: "Margonda, Depok", text: `Pengerjaan sekat gypsum double face, penambahan 6 kamar mandi dalam kost, dan instalasi listrik baru semuanya selesai tepat waktu sebelum semesteran mulai. Sangat merepresentasikan kualitas tinggi.`, tags: "Kost-Kosan 3 Lantai" },
              { name: "Bapak Haryono", role: "Pemilik Toko Tokek", loc: "Ciputat, Tangsel", text: `Luar biasa penanganan korsleting listrik ruko yang sering jepret itu. Teknisi listrik datang bawa alat ground-test lengkap, dicari titik bocor dayanya sampai tuntas, dan diganti kabel aman. Terpercaya!`, tags: "Troubleshooting Panel" },
              { name: "Ibu Maya Rosida", role: "Pengelola Butik", loc: "Kemang, Jakarta Selatan", text: `Pemasangan plafon PVC motif serat kayu dan kusen jendela aluminium dipasang sangat presisi. Sudut sambungan siku rapi sekali tanpa retakan rambut. Butik saya langsung tampak anggun dan premium.`, tags: "Plafon & Kusen" },
              { name: "dr. Rian Pramudya", role: "Dokter Gigi", loc: "Menteng, Jakarta Pusat", text: `Konstruksi kolam renang outdoor di halaman belakang dikerjakan luar biasa bagus. Finishing mosaic tile hijau sukabumi mewah, sistem overflow bekerja lancar. Garansi kebocoran fisik diberikan 5 tahun resmi.`, tags: "Kolam Renang Privat" },
              { name: "Bapak Hendra Wijaya", role: "Kontraktor Cluster", loc: "Sentul City, Bogor", text: `Sudah bermitra dalam 3 proyek pemasangan rangka atap baja ringan berkecepatan tinggi. Anggarannya akurat, presisi dilaporkan waterpass laser di lapangan, tidak ada retak ataupun pergerakan struktur. Bebas bocor!`, tags: "Rangka Atap Baja Ringan" }
            ].map((ts, i) => (
              <div
                key={i}
                className="bg-slate-950 border border-slate-800/80 rounded-xl p-6 flex flex-col justify-between hover:border-orange-500/40 transition-colors"
                id={`testimonial-card-${i}`}
              >
                <div className="space-y-4">
                  {/* Stars block */}
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-orange-500 text-orange-500" />
                    ))}
                  </div>

                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed italic">
                    "{ts.text}"
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <div>
                    <h5 className="font-display font-black text-white text-xs sm:text-sm">{ts.name}</h5>
                    <p className="text-[10px] text-slate-400 font-medium">{ts.role} • {ts.loc}</p>
                  </div>
                  <span className="text-[9px] font-extrabold text-orange-400 uppercase tracking-widest bg-orange-500/10 px-2 py-0.5 rounded">
                    {ts.tags}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* DETAILED FAQ SECTION WITH 10 ITEMS */}
      {/* ---------------------------------------------------- */}
      <FAQ />

      {/* ---------------------------------------------------- */}
      {/* FINAL CALL-TO-ACTION FOR HIGHEST CONVERSION */}
      {/* ---------------------------------------------------- */}
      <section className="relative text-white overflow-hidden bg-slate-950 py-20 px-4">
        {/* Background Image with Deep Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/images/hero-konstruksi.webp"
            alt="Ready to Build or Renovate"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-15 pointer-events-none select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950 to-slate-950/20" />
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-6">
          <div className="inline-flex items-center gap-1.5 bg-orange-500/15 border border-orange-500/30 text-orange-400 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase">
            <Sparkles className="w-4 h-4 text-orange-500" /> SIAP MEMBANGUN IMPIAN ANDA?
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-white leading-tight">
            Siap Membangun atau Merenovasi Bangunan Anda?
          </h2>

          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Ambil langkah pertama untuk menghemat biaya konstruksi, merancang rangka atap baja ringan, membenahi kelistrikan ruko, atau merenovasi rumah idaman dengan aman.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 max-w-md mx-auto">
            <a
              href={generateWhatsAppLink("tanya")}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm py-4 px-8 rounded-xl flex items-center justify-center gap-2 group shadow-xl shadow-slate-950/45 cursor-pointer"
            >
              <MessageCircle className="w-5 h-5 text-white animate-pulse" />
              Hubungi Kami Sekarang (CS)
            </a>
            <button
              onClick={() => setSurveyModalOpen(true)}
              className="w-full sm:w-auto bg-white hover:bg-slate-100 text-slate-950 font-extrabold text-sm py-4 px-8 rounded-xl transition-all cursor-pointer shadow-md"
            >
              Jadwalkan Survey & RAB
            </button>
          </div>

          <p className="text-[10px] text-slate-400">
            * Layanan Konsultasi Fast-Response 24 Jam • Penjelajahan RAB Rinci Bebas Komitmen Terbuka
          </p>
        </div>
      </section>

      {/* ---------------------------------------------------- */}
      {/* FINAL AREA FOOTER & BRAND DATA */}
      {/* ---------------------------------------------------- */}
      <footer className="bg-slate-950 text-slate-400 border-t border-slate-900 pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-12 border-b border-slate-900">
          
          {/* Logo Brand Statement Col */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#" className="flex items-center gap-3 group">
              <div className="bg-slate-900 border border-slate-800 p-1 rounded-xl w-10 h-10 overflow-hidden flex items-center justify-center shrink-0">
                <img 
                  src="https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1782108009/prasarana_pembangunan_d32sta.webp" 
                  alt="Logo Prasarana Pembangunan" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain transform group-hover:scale-105 transition-transform"
                />
              </div>
              <div className="flex flex-col text-white">
                <span className="font-display font-black tracking-tight leading-none text-sm">
                  PRASARANA
                </span>
                <span className="font-sans font-medium text-[9px] text-orange-400 leading-normal tracking-wider">
                  PEMBANGUNAN MASYARAKAT
                </span>
              </div>
            </a>
            
            <p className="text-xs text-slate-400 leading-relaxed font-normal">
              Penyedia layanan kontraktor sipil khusus pembangunan rumah tinggal, renovasi gedung ruko, pemasangan rangka atap baja ringan bergaransi tertulis, dan mekanikal kelistrikan profesional se-Jabodetabek.
            </p>

            <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-4 space-y-2 text-xs">
              <p className="font-bold text-white">🟢 Layanan CS WhatsApp:</p>
              <a href="tel:+6289652450663" className="block text-orange-400 hover:text-orange-300 font-mono font-bold hover:underline">
                +62 896-5245-0663
              </a>
              <p className="text-slate-500 text-[10px] leading-relaxed">Senin s.d Minggu: 24 Jam Nonstop Melayani Survey & Pertanyaan Klien.</p>
            </div>
          </div>

          {/* Quick Links Column */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-display font-black text-white text-xs sm:text-sm uppercase tracking-wider">Layanan Konstruksi</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><a href={`https://wa.me/6289652450663?text=Halo%20Prasarana%2C%20saya%20tertarik%20jasa%20*Bongkar%20Bangunan*`} target="_blank" rel="noreferrer" className="hover:text-orange-400 transition-colors">Bongkar Bangunan</a></li>
              <li><a href={`https://wa.me/6289652450663?text=Halo%20Prasarana%2C%20saya%20tertarik%20jasa%20*Baja%20Ringan*`} target="_blank" rel="noreferrer" className="hover:text-orange-400 transition-colors">Pasang Baja Ringan</a></li>
              <li><a href={`https://wa.me/6289652450663?text=Halo%20Prasarana%2C%20saya%20tertarik%20jasa%20*Pemasangan%20Atap*`} target="_blank" rel="noreferrer" className="hover:text-orange-400 transition-colors">Pemasangan Atap</a></li>
              <li><a href={`https://wa.me/6289652450663?text=Halo%20Prasarana%2C%20saya%20tertarik%20jasa%20*Pemasangan%20Kusen*`} target="_blank" rel="noreferrer" className="hover:text-orange-400 transition-colors">Pasang Kusen & Pintu</a></li>
              <li><a href={`https://wa.me/6289652450663?text=Halo%20Prasarana%2C%20saya%20tertarik%20jasa%20*Pemasangan%20Plafon*`} target="_blank" rel="noreferrer" className="hover:text-orange-400 transition-colors">Pemasangan Plafon</a></li>
              <li><a href={`https://wa.me/6289652450663?text=Halo%20Prasarana%2C%20saya%20tertarik%20jasa%20*Pembuatan%20Pondasi*`} target="_blank" rel="noreferrer" className="hover:text-orange-400 transition-colors">Pekerjaan Pondasi</a></li>
              <li><a href={`https://wa.me/6289652450663?text=Halo%20Prasarana%2C%20saya%20tertarik%20jasa%20*Renovasi%20Rumah*`} target="_blank" rel="noreferrer" className="hover:text-orange-400 transition-colors">Renovasi Rumah & Kost</a></li>
            </ul>
          </div>

          {/* Quick Links Column 2 */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-display font-black text-white text-xs sm:text-sm uppercase tracking-wider">Layanan Kelistrikan</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><a href={`https://wa.me/6289652450663?text=Halo%20Prasarana%2C%20saya%20tertarik%20jasa%20*Instalasi%20Listrik*`} target="_blank" rel="noreferrer" className="hover:text-orange-400 transition-colors">Instalasi Listrik Baru</a></li>
              <li><a href={`https://wa.me/6289652450663?text=Halo%20Prasarana%2C%20saya%20tertarik%20jasa%20*Perbaikan%20Kabel*`} target="_blank" rel="noreferrer" className="hover:text-orange-400 transition-colors">Perbaikan Kabel Listrik</a></li>
              <li><a href={`https://wa.me/6289652450663?text=Halo%20Prasarana%2C%20saya%20tertarik%20jasa%20*Pasang%20Lampu*`} target="_blank" rel="noreferrer" className="hover:text-orange-400 transition-colors">Pemasangan Lampu</a></li>
              <li><a href={`https://wa.me/6289652450663?text=Halo%20Prasarana%2C%20saya%20tertarik%20jasa%20*Pemasangan%20Panel*`} target="_blank" rel="noreferrer" className="hover:text-orange-400 transition-colors">Instalasi Panel Listrik</a></li>
              <li><a href={`https://wa.me/6289652450663?text=Halo%20Prasarana%2C%20saya%20tertarik%20jasa%20*Troubleshooting*`} target="_blank" rel="noreferrer" className="hover:text-orange-400 transition-colors">Korsleting & Troubleshoot</a></li>
              <li><a href={`https://wa.me/6289652450663?text=Halo%20Prasarana%2C%20saya%20tertarik%20jasa%20*Mekanikal%20Gedung*`} target="_blank" rel="noreferrer" className="hover:text-orange-400 transition-colors">Mekanikal & Plumbing</a></li>
            </ul>
          </div>

          {/* Coverage Areas Block */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-display font-black text-white text-xs sm:text-sm uppercase tracking-wider">Area Cakupan Layanan</h4>
            <div className="bg-slate-900 border border-slate-850 p-4 rounded-xl space-y-2 text-xs">
              <span className="font-bold text-orange-400 block mb-0.5">📍 Seluruh Wilayah Jabodetabek:</span>
              <p className="text-slate-300 leading-normal">
                **Jakarta** (Utara, Selatan, Barat, Timur, Pusat) • **Bogor** (Kabupaten / Kota, Babakan Madang, Sentul) • **Depok** • **Tangerang** (Kabupaten / Kota, Tangsel) • **Bekasi** (Kabupaten, Kota, Tambun, Cikarang).
              </p>
              <span className="text-[10px] text-slate-500 font-medium block pt-1 leading-normal">
                * Area di luar Jabodetabek dapat didiskusikan via WA tergantung pada skala nominal RAB minimum proyek.
              </span>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-4">
          <p>
            &copy; {new Date().getFullYear()} **Prasarana Pembangunan Masyarakat**. Seluruh Hak Cipta Dilindungi Undang-Undang.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-300 transition-colors">Ketentuan Layanan</a>
            <span>•</span>
            <a href="#" className="hover:text-slate-300 transition-colors">Privasi Jaminan Survey</a>
          </div>
        </div>
      </footer>

      {/* ---------------------------------------------------- */}
      {/* DIALOG SURVEY LOCATION ENTRANCE PORTAL */}
      {/* ---------------------------------------------------- */}
      <AnimatePresence>
        {surveyModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop cover */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSurveyModalOpen(false)}
              className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
            />

            {/* Content main block */}
            <motion.div
              initial={{ scale: 0.95, y: 15, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 15, opacity: 0 }}
              className="relative bg-white w-full max-w-lg rounded-2xl shadow-2xl border border-slate-100 z-50 flex flex-col max-h-[90vh]"
            >
              <button
                onClick={() => setSurveyModalOpen(false)}
                className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer z-50"
              >
                <X className="w-5 h-5" />
              </button>

              <form onSubmit={handleModalSubmit} className="flex flex-col max-h-[90vh] overflow-hidden">
                {/* Scrollable Container for Fields */}
                <div className="p-6 sm:p-8 space-y-5 overflow-y-auto flex-1 max-h-[calc(90vh-80px)]">
                  <div className="space-y-1">
                    <div className="inline-flex gap-1.5 items-center font-bold text-orange-600 bg-orange-50 px-2.5 py-1 rounded text-[10px] uppercase border border-orange-100">
                      <ShieldAlert className="w-3.5 h-3.5" /> SISTEM SCREENING OTOMATIS AKTIF
                    </div>
                    <h3 className="text-xl font-display font-black text-slate-900 pt-1">
                      Kualifikasi Janji Temu & Survey
                    </h3>
                    <p className="text-slate-500 text-xs leading-normal">
                      Sebelum membuat janji temu atau menjadwalkan kunjungan surveyor via WhatsApp, Anda <span className="font-bold text-red-600">diwajibkan</span> lolos screening kelayakan data proyek di bawah ini:
                    </p>
                  </div>

                  <div className="space-y-4">
                    {/* Row 1: Nama */}
                    <div>
                      <label className="block text-[11px] font-bold uppercase text-slate-705 mb-1.5 flex items-center justify-between">
                        <span>Nama Lengkap Klien <span className="text-red-500">*</span></span>
                        <span className="text-[9px] text-slate-400 capitalize font-normal">Sesuai KTP / Identitas</span>
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="Contoh: Budi Santoso"
                        value={formNama}
                        onChange={(e) => setFormNama(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-250 py-2.5 px-3 rounded-lg text-slate-800 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                      />
                    </div>

                    {/* Row 2: WhatsApp & Kategori */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[11px] font-bold uppercase text-slate-705 mb-1.5 flex items-center gap-1">
                          <span>WhatsApp / HP <span className="text-red-500">*</span></span>
                        </label>
                        <input
                          required
                          type="tel"
                          placeholder="Contoh: 081234567890"
                          value={formWhatsApp}
                          onChange={(e) => setFormWhatsApp(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-250 py-2.5 px-3 rounded-lg text-slate-800 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase text-slate-705 mb-1.5">
                          Kategori Pekerjaan <span className="text-red-500">*</span>
                        </label>
                        <select
                          value={formKategori}
                          onChange={(e) => setFormKategori(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-250 py-2.5 px-3 rounded-lg text-slate-800 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 cursor-pointer"
                        >
                          <option>Renovasi Rumah</option>
                          <option>Bangun Rumah Modern Dari Nol</option>
                          <option>Pasang Atap / Baja Ringan</option>
                          <option>Pemasangan Plafon Gypsum/PVC</option>
                          <option>Instalasi / Panel Listrik</option>
                          <option>Pembuatan Kolam Renang</option>
                          <option>Renovasi Ruko / Fasad</option>
                          <option>Lainnya (Hubungi Langsung)</option>
                        </select>
                      </div>
                    </div>

                    {/* SCREENING FIELD 1: ANGGARAN (Required) */}
                    <div>
                      <label className="block text-[11px] font-bold uppercase text-slate-705 mb-1.5 flex items-center justify-between">
                        <span className="flex items-center gap-1 text-orange-600 font-black">
                          <DollarSign className="w-3.5 h-3.5 text-orange-500" /> 1. ALOKASI ANGGARAN PROYEK (WAJIB) <span className="text-red-500">*</span>
                        </span>
                        <span className="text-[9px] text-orange-500 font-bold bg-orange-50 px-1.5 py-0.5 rounded uppercase">Tahap Kualifikasi</span>
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2">
                        {[
                          "Di bawah Rp 50 Juta",
                          "Rp 50 Juta - Rp 150 Juta",
                          "Rp 150 Juta - Rp 500 Juta",
                          "Di atas Rp 500 Juta"
                        ].map((range) => (
                          <button
                            key={range}
                            type="button"
                            onClick={() => setFormAnggaran(range)}
                            className={`py-2 px-3 rounded-lg border text-left text-[11px] font-semibold transition-all cursor-pointer ${
                              formAnggaran === range
                                ? "border-orange-500 bg-orange-500/10 text-orange-700 font-bold"
                                : "border-slate-200 bg-white hover:bg-slate-50 text-slate-700"
                            }`}
                          >
                            {range}
                          </button>
                        ))}
                      </div>
                      <input
                        required
                        type="text"
                        placeholder="Atau ketik kustom, contoh: Rp 75 Juta (Siap survey)"
                        value={formAnggaran}
                        onChange={(e) => setFormAnggaran(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-250 py-2.5 px-3 rounded-lg text-slate-800 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                      />
                    </div>

                    {/* SCREENING FIELD 2: LOKASI DETAIL (Required) */}
                    <div>
                      <label className="block text-[11px] font-bold uppercase text-slate-705 mb-1.5 flex items-center justify-between">
                        <span className="flex items-center gap-1 text-orange-600 font-black">
                          <MapPin className="w-3.5 h-3.5 text-orange-500" /> 2. LOKASI DETAIL PROYEK (WAJIB) <span className="text-red-500">*</span>
                        </span>
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="Masukkan nama perumahan, kelurahan, kota. Contoh: Jl. Margonda No.12, Depok"
                        value={formLokasi}
                        onChange={(e) => setFormLokasi(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-250 py-2.5 px-3 rounded-lg text-slate-800 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                      />
                    </div>

                    {/* SCREENING FIELD 3: LEGALITAS TANAH (Required) */}
                    <div>
                      <label className="block text-[11px] font-bold uppercase text-slate-705 mb-1.5 flex items-center justify-between">
                        <span className="flex items-center gap-1 text-orange-600 font-black">
                          <FileText className="w-3.5 h-3.5 text-orange-500" /> 3. STATUS LEGALITAS TANAH (WAJIB) <span className="text-red-500">*</span>
                        </span>
                      </label>
                      <select
                        value={formLegalitas}
                        onChange={(e) => setFormLegalitas(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-250 py-2.5 px-3 rounded-lg text-slate-800 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 cursor-pointer"
                      >
                        <option value="Sertifikat Hak Milik (SHM)">Sertifikat Hak Milik (SHM) - Kepemilikan Pribadi Sah</option>
                        <option value="Sertifikat Hak Guna Bangunan (SHGB)">Sertifikat Hak Guna Bangunan (SHGB)</option>
                        <option value="Akta Jual Beli (AJB)">Akta Jual Beli (AJB) - Sedang Proses Balik Nama</option>
                        <option value="Girik / Letter C / Tanah Adat">Girik / Letter C / Tanah Adat Resmi</option>
                        <option value="Sewa Menyewa (Izin Pemilik Lengkap)">Kontrak Sewa (Sudah Ada Izin Pihak Pemilik)</option>
                        <option value="Lainnya / Sedang Pengurusan Hukum">Lainnya / Sedang Proses Pengurusan Hukum Sertifikasi</option>
                      </select>
                      <p className="text-[10px] text-slate-400 mt-1">
                        * Prasarana Pembangunan hanya memproses lahan yang sah dan bebas dari sengketa sengkut demi kelancaran IMB/PBG.
                      </p>
                    </div>

                    {/* Row 4: Catatan Lapangan */}
                    <div>
                      <label className="block text-[11px] font-bold uppercase text-slate-700 mb-1.5">Deskripsi Singkat / Keterangan Tambahan:</label>
                      <textarea
                        rows={2}
                        placeholder="Contoh: Bongkar dinding pembatas lama, buat dak jemuran di atas, pemasangan granit lantai utama..."
                        value={formPesan}
                        onChange={(e) => setFormPesan(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-250 py-2.5 px-3 rounded-lg text-slate-800 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500"
                      />
                    </div>
                  </div>

                  {/* Info Box */}
                  <div className="bg-slate-50 rounded-xl p-3 border border-slate-200">
                    <p className="text-[10.5px] text-center text-slate-500 font-medium leading-relaxed leading-snug">
                      Dengan klik tombol di bawah, data di atas akan divalidasi oleh asisten robotik kami sebelum diteruskan langsung ke WhatsApp tim estimator untuk verifikasi lapangan.
                    </p>
                  </div>
                </div>

                {/* Fixed/Sticky Action Footer Buttons */}
                <div className="pt-3 pb-4 px-6 sm:px-8 border-t border-slate-150 bg-slate-50 flex gap-3 mt-auto shrink-0">
                  <button
                    type="button"
                    onClick={() => setSurveyModalOpen(false)}
                    className="w-1/3 border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 font-bold py-3 px-4 rounded-xl text-xs transition-colors cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="w-2/3 bg-emerald-600 hover:bg-emerald-500 active:bg-emerald-700 text-white font-extrabold py-3 px-4 rounded-xl text-xs shadow-md transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" /> Kirim Pengajuan via WA
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
