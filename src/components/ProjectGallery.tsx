/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Image as ImageIcon, 
  MapPin, 
  ZoomIn, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Calendar,
  Layers,
  MessageCircle
} from "lucide-react";
import { generateWhatsAppLink } from "../types";

interface GalleryItem {
  id: number;
  title: string;
  category: "Pondasi" | "Atap" | "Beton" | "Interior" | "Struktur";
  location: string;
  description: string;
  image: string;
  date: string;
}

export default function ProjectGallery() {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const galleryItems: GalleryItem[] = [
    {
      id: 1,
      title: "Konstruksi Pondasi Cakar Ayam Struktural",
      category: "Pondasi",
      location: "Margonda, Depok",
      description: "Penggalian dan perakitan anyaman besi ulir standar SNI sedalam 1.8 meter untuk menopang beban gedung kos-kosan 3 tingkat.",
      image: "https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1782108102/198e5dd9-dd66-4e86-9ee2-da51d193c321.png",
      date: "Juni 2026"
    },
    {
      id: 2,
      title: "Pengecoran Struktur Dak Beton & Kolom Utama",
      category: "Beton",
      location: "Kelapa Gading, Jakarta Utara",
      description: "Pekerjaan bekisting kayu, perakitan besi ganda, dan pengecoran cor dak beton K-250 merata untuk kekuatan struktur jangka panjang.",
      image: "https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1782108075/5efa53e6-c1e6-44fe-b441-3ee6d7555cd8.png",
      date: "Mei 2026"
    },
    {
      id: 3,
      title: "Perakitan Dak Logam Bondek & Pembesian Ganda",
      category: "Struktur",
      location: "Ciputat, Tangerang Selatan",
      description: "Pemasangan lembaran pelat baja bondek bergelombang dan rajutan anyaman besi beton sebagai struktur utama lantai bertingkat.",
      image: "https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1782108121/8cd7c7ce-a577-4b4a-83a5-96c265d6d02c.png",
      date: "April 2026"
    },
    {
      id: 4,
      title: "Pemasangan Rangka Atap Baja Ringan",
      category: "Atap",
      location: "Babakan Madang, Bogor",
      description: "Rangka atap baja ringan bentang lebar anti karat tersambung kuat, terukur presisi menggunakan kelurusan laser leveler waterpass.",
      image: "https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1782108053/f9ccd3c5-569c-49bf-abf2-bd5afe76dd3a.png",
      date: "Maret 2026"
    },
    {
      id: 5,
      title: "Proses Finishing Toilet & Keramik Rumah Tinggal",
      category: "Interior",
      location: "Sunter, Jakarta Utara",
      description: "Pemasangan ubin dinding keramik presisi, pengerjaan nat anti-rembes, serta instalasi pemipaan fiting kloset/shower modern.",
      image: "https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1782108036/067c8255-a616-4223-8244-9e578b061e5e.png",
      date: "Februari 2026"
    }
  ];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex - 1 + galleryItems.length) % galleryItems.length);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex + 1) % galleryItems.length);
    }
  };

  const handleGalleryInquiry = (item: GalleryItem) => {
    const text = `Halo Prasarana Pembangunan Masyarakat, saya melihat foto dokumentasi proyek di galeri Anda: *${item.title}* (${item.location}). Saya ingin mendiskusikan rencana pengerjaan serupa untuk proyek saya.`;
    window.open(`https://wa.me/6289652450663?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <section id="galeri-proyek" className="py-24 bg-slate-900 border-t border-b border-slate-800 relative text-white overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 bg-orange-500/10 border border-orange-500/30 text-orange-400 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase mb-4">
            <ImageIcon className="w-3.5 h-3.5" /> FOTO DOKUMENTASI REAL LAPANGAN
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-white leading-tight">
            Galeri Proyek <span className="text-orange-500">Prasarana Pembangunan</span>
          </h2>
          <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
            Kumpulan foto asli langsung dari lokasi pengerjaan proyek kami se-Jabodetabek. Setiap sudut dikerjakan oleh tukang spesialis bersertifikasi dengan penataan yang rapi, kuat, dan presisi tinggi.
          </p>
        </div>

        {/* Gallery Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className={`bg-slate-950/80 border border-slate-800 rounded-2xl overflow-hidden group hover:border-orange-500/40 transition-all flex flex-col h-full shadow-lg ${
                index === 0 ? "lg:col-span-2 lg:row-span-1" : ""
              }`}
            >
              {/* Image Container */}
              <div 
                className="relative overflow-hidden cursor-zoom-in aspect-[16/10] bg-slate-900 group"
                onClick={() => setSelectedImageIndex(index)}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-104"
                />
                
                {/* Visual Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
                
                {/* Zoom Badge */}
                <div className="absolute bottom-4 right-4 bg-slate-950/80 backdrop-blur-sm text-[10px] text-white px-3 py-1.5 rounded-full font-bold opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center gap-1">
                  <ZoomIn className="w-3.5 h-3.5 text-orange-400" />
                  Perbesar Gambar
                </div>

                {/* Left Badge */}
                <div className="absolute top-4 left-4 bg-orange-500 text-slate-950 text-[9px] font-black tracking-widest px-2.5 py-1 rounded-md uppercase">
                  {item.category}
                </div>
              </div>

              {/* Contents and Texts */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-4 text-[11px] text-slate-400 mb-2">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-orange-400" />
                      {item.location}
                    </span>
                    <span className="flex items-center gap-1 font-mono">
                      <Calendar className="w-3 h-3 text-orange-400" />
                      {item.date}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-white text-base sm:text-lg tracking-tight group-hover:text-orange-400 transition-colors leading-snug">
                    {item.title}
                  </h3>

                  <p className="text-slate-400 text-xs mt-2.5 leading-relaxed font-normal">
                    {item.description}
                  </p>
                </div>

                {/* Consultation actions */}
                <div className="mt-6 pt-4 border-t border-slate-900 flex items-center justify-between">
                  <button
                    onClick={() => handleGalleryInquiry(item)}
                    className="text-xs font-black text-orange-400 hover:text-orange-300 transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Tanyakan Metode Kerja ini
                  </button>
                  <button
                    onClick={() => setSelectedImageIndex(index)}
                    className="text-slate-500 hover:text-white transition-colors p-1.5 rounded-lg border border-slate-950 hover:border-slate-800 bg-slate-950 cursor-pointer"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Fullscreen Lightbox Modal */}
        <AnimatePresence>
          {selectedImageIndex !== null && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Dark blur-overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedImageIndex(null)}
                className="absolute inset-0 bg-slate-950/95 backdrop-blur-md"
              />

              {/* Image Frame */}
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="relative bg-slate-950 border border-slate-900 max-w-5xl w-full rounded-2xl overflow-hidden shadow-2xl relative z-10 flex flex-col md:flex-row h-[80vh]"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedImageIndex(null)}
                  className="absolute top-4 right-4 z-20 p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-900 transition-colors cursor-pointer border border-slate-900 bg-slate-950/70"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Image Section (Left) */}
                <div className="relative flex-1 bg-slate-950 flex items-center justify-center group/lightbox h-1/2 md:h-full overflow-hidden">
                  <img
                    src={galleryItems[selectedImageIndex].image}
                    alt={galleryItems[selectedImageIndex].title}
                    className="w-full h-full object-contain"
                  />

                  {/* Nav controls */}
                  <button
                    onClick={handlePrev}
                    className="absolute left-4 p-2.5 rounded-full bg-slate-950/80 hover:bg-orange-500 text-white hover:text-slate-950 transition-all border border-slate-800 cursor-pointer shadow-lg hover:scale-105"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleNext}
                    className="absolute right-4 p-2.5 rounded-full bg-slate-950/80 hover:bg-orange-500 text-white hover:text-slate-950 transition-all border border-slate-800 cursor-pointer shadow-lg hover:scale-105"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>

                {/* Description details (Right) */}
                <div className="w-full md:w-80 bg-slate-950 border-t md:border-t-0 md:border-l border-slate-900 p-6 sm:p-8 flex flex-col justify-between h-1/2 md:h-full overflow-y-auto">
                  <div className="space-y-4">
                    <span className="inline-flex gap-1 items-center font-black text-orange-400 bg-orange-500/10 border border-orange-500/30 px-2.5 py-0.5 rounded text-[10px] uppercase">
                      <Layers className="w-3.5 h-3.5" /> Kategori: {galleryItems[selectedImageIndex].category}
                    </span>

                    <h3 className="text-lg font-display font-black text-white leading-tight">
                      {galleryItems[selectedImageIndex].title}
                    </h3>

                    <div className="flex flex-col gap-2 font-semibold text-[11px] text-slate-400 pt-1 pb-1">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-orange-400" />
                        <span>Lokasi: {galleryItems[selectedImageIndex].location}</span>
                      </div>
                      <div className="flex items-center gap-1.5 font-mono">
                        <Calendar className="w-3.5 h-3.5 text-orange-400" />
                        <span>Penjajakan: {galleryItems[selectedImageIndex].date}</span>
                      </div>
                    </div>

                    <p className="text-slate-400 text-xs leading-relaxed">
                      {galleryItems[selectedImageIndex].description}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-slate-900 flex flex-col gap-3">
                    <button
                      onClick={() => handleGalleryInquiry(galleryItems[selectedImageIndex!])}
                      className="w-full bg-orange-500 hover:bg-orange-400 text-slate-950 font-extrabold text-center py-3 rounded-xl transition-all flex items-center justify-center gap-2 text-xs shadow-md"
                    >
                      <MessageCircle className="w-4 h-4" /> Hubungi WA Layanan Ini
                    </button>
                    <button
                      onClick={() => setSelectedImageIndex(null)}
                      className="w-full bg-slate-900 hover:bg-slate-800 text-slate-300 font-bold text-center py-3 rounded-xl transition-colors text-xs border border-slate-800"
                    >
                      Tutup Pratinjau
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
