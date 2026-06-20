/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { portfolioItems, PortfolioItem, generateWhatsAppLink } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, ArrowUpRight, FolderOpen, MessageSquareCode } from "lucide-react";

export default function Portfolio() {
  const [activeTab, setActiveTab] = useState<"all" | "konstruksi" | "renovasi" | "baja-atap" | "kolam" | "mekanikal">("all");

  const filteredItems = activeTab === "all"
    ? portfolioItems
    : portfolioItems.filter(item => item.category === activeTab);

  const filterTabs = [
    { id: "all", label: "Semua Proyek" },
    { id: "konstruksi", label: "Sipil & Pondasi" },
    { id: "renovasi", label: "Renovasi Rumah" },
    { id: "baja-atap", label: "Atap & Baja Ringan" },
    { id: "kolam", label: "Kolam Renang" },
    { id: "mekanikal", label: "Mekanikal & Listrik" }
  ];

  const handleProjectInquiry = (item: PortfolioItem) => {
    const text = `Halo Prasarana Pembangunan Masyarakat, saya melihat proyek portfolio Anda: *${item.title}* di *${item.location}*. Saya ingin menanyakan layanan konstruksi serupa untuk kebutuhan saya.`;
    window.open(`https://wa.me/6289652450663?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <div id="portfolio" className="py-20 bg-slate-50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 bg-orange-50 border border-orange-200 text-orange-600 px-3.5 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase mb-4">
            <FolderOpen className="w-3.5 h-3.5" /> REKAPAN PORTOFOLIO SELESAI
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-900 leading-tight">
            Bukti Nyata Hasil Pekerjaan <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-900 to-orange-600">Terbaik Kami</span>
          </h2>
          <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
            Dari renovasi interior mewah, perakitan atap baja ringan berkecepatan tinggi, hingga penataan panel listrik komersial yang rumit. Semuanya terjamin rapi dan berstandar teknis tinggi.
          </p>
        </div>

        {/* Filters Tab */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 overflow-x-auto pb-2 scrollbar-none">
          {filterTabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? "bg-slate-900 text-white shadow-md shadow-slate-900/15 ring-2 ring-slate-900/5"
                  : "bg-white text-slate-600 hover:text-slate-950 border border-slate-200 hover:border-slate-300"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Portfolio Container */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-xl overflow-hidden border border-slate-200 hover:border-orange-500/50 hover:shadow-lg transition-all flex flex-col justify-between group h-full cursor-pointer"
                onClick={() => handleProjectInquiry(item)}
              >
                {/* Image Wrap */}
                <div className="relative overflow-hidden aspect-[4/3] bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md text-[10px] text-white px-2.5 py-1 rounded-full font-semibold flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-orange-400" />
                    {item.location}
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1 mb-2.5">
                      {item.tags.map((tag, i) => (
                        <span key={i} className="text-[10px] font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <h4 className="font-display font-extrabold text-slate-900 text-sm group-hover:text-orange-600 transition-colors leading-snug line-clamp-2">
                      {item.title}
                    </h4>

                    <p className="text-slate-500 text-xs mt-2 line-clamp-3 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Footer Action */}
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-800">
                    <span className="text-orange-600 flex items-center gap-1 text-[10px] group-hover:underline">
                      <MessageSquareCode className="w-3.5 h-3.5" /> Konsultasi Proyek Ini
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Bottom CTA for custom works */}
        <div className="mt-12 text-center">
          <p className="text-slate-500 text-xs sm:text-sm">
            Ingin melakukan pekerjaan serinci atau sebesar contoh proyek di atas? 
            <button
              onClick={() => window.open(generateWhatsAppLink("survey"), "_blank")}
              className="text-orange-600 hover:text-orange-700 font-bold ml-1.5 inline-flex items-center gap-0.5 cursor-pointer underline"
            >
              Minta Survey Lapangan Gratis Sekarang &rarr;
            </button>
          </p>
        </div>

      </div>
    </div>
  );
}
