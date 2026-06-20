/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { faqItems } from "../types";
import { ChevronDown, HelpCircle, PhoneCall } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const halfLength = Math.ceil(faqItems.length / 2);
  const col1 = faqItems.slice(0, halfLength);
  const col2 = faqItems.slice(halfLength);

  const renderItem = (item: typeof faqItems[0], indexOffset: number) => {
    const isOpened = openIndex === indexOffset;
    return (
      <div
        key={indexOffset}
        className="bg-white rounded-xl border border-slate-200 overflow-hidden transition-all hover:border-slate-300"
      >
        <button
          onClick={() => toggleFAQ(indexOffset)}
          className="w-full text-left p-4 sm:p-5 flex items-start justify-between gap-4 font-semibold text-slate-800 hover:text-orange-600 transition-colors text-xs sm:text-sm font-display cursor-pointer"
        >
          <span className="leading-snug">{item.question}</span>
          <span className={`p-1 bg-slate-100 rounded-lg text-slate-500 transition-transform duration-300 shrink-0 ${isOpened ? "rotate-180 bg-orange-100 text-orange-600" : ""}`}>
            <ChevronDown className="w-4 h-4" />
          </span>
        </button>

        <AnimatePresence initial={false}>
          {isOpened && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
            >
              <div className="border-t border-slate-100 p-4 sm:p-5 text-xs sm:text-sm text-slate-600 leading-relaxed bg-slate-50/50">
                {item.answer}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <div id="faq" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Grid */}
        <div className="flex flex-col lg:flex-row gap-12 items-start mb-16">
          <div className="lg:w-1/3 space-y-4">
            <div className="inline-flex items-center gap-1 bg-orange-50 border border-orange-200 text-orange-600 px-3 py-1 rounded-full text-[10px] font-bold tracking-wide uppercase">
              <HelpCircle className="w-3.5 h-3.5" /> FAQ & PERTANYAAN UMUM
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-900 leading-tight">
              Hal-Hal yang Sering <span className="text-orange-500">Ditanyakan</span>
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Kami menjunjung tinggi keterbukaan informasi. Silakan pelajari sistem pelayanan, garansi, estimasi pengerjaan, dan biaya kami.
            </p>
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-3.5 mt-6">
              <p className="font-bold text-slate-800 text-xs sm:text-sm">Punya pertanyaan lain yang belum terjawab?</p>
              <p className="text-slate-500 text-xs leading-normal">Hubungi tim konsultan penilai proyek kami langsung melalui obrolan pesan kilat WhatsApp.</p>
              <a
                href="https://wa.me/6289652450663?text=Halo%20Prasarana%20Pembangunan%20Masyarakat%2C%20ada%20hal%20yang%20ingin%20saya%20tanyakan%20diluar%20FAQ..."
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow transition-colors cursor-pointer"
              >
                <PhoneCall className="w-3.5 h-3.5" /> Chat Konsultan (WA)
              </a>
            </div>
          </div>

          {/* Accordion List */}
          <div className="lg:w-2/3 w-full grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-4">
              {col1.map((item, index) => renderItem(item, index))}
            </div>
            <div className="space-y-4">
              {col2.map((item, index) => renderItem(item, index + halfLength))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
