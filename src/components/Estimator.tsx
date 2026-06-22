/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { Calculator, Hammer, ShieldCheck, HelpCircle, ArrowRight, MapPin, FileText, ShieldAlert, MessageCircle, DollarSign } from "lucide-react";

interface ProjectType {
  id: string;
  name: string;
  basePriceMin: number; // per m2 or per unit
  basePriceMax: number;
  unit: string;
  durationPerUnit: number; // in days per 10m2 or similar
}

const projectOptions: ProjectType[] = [
  { id: "bangun-rumah", name: "Pembangunan Rumah Baru (Dari Nol)", basePriceMin: 3800000, basePriceMax: 5000000, unit: "m² (Luas Bangunan)", durationPerUnit: 15 },
  { id: "renovasi-rumah", name: "Renovasi Rumah (Sekat/Ruang/Fasad)", basePriceMin: 2200000, basePriceMax: 3500000, unit: "m² (Luas Area Renovasi)", durationPerUnit: 10 },
  { id: "pasang-baja", name: "Rangka Atap Baja Ringan & Genteng", basePriceMin: 1450000, basePriceMax: 2200000, unit: "m² (Luas Atap)", durationPerUnit: 1.5 },
  { id: "kolam-renang", name: "Pembuatan Kolam Renang Premium", basePriceMin: 4500000, basePriceMax: 6500000, unit: "m² (Luas Permukaan)", durationPerUnit: 18 },
  { id: "instalasi-listrik", name: "Instalasi / Rewiring Listrik Baru", basePriceMin: 250000, basePriceMax: 450000, unit: "Titik Lampu/Stopkontak", durationPerUnit: 0.8 }
];

export default function Estimator() {
  const [projectId, setProjectId] = useState("bangun-rumah");
  const [area, setArea] = useState<number>(50);
  const [quality, setQuality] = useState<"standard" | "medium" | "premium">("medium");
  const [estMin, setEstMin] = useState<number>(0);
  const [estMax, setEstMax] = useState<number>(0);
  const [estDuration, setEstDuration] = useState<number>(0);

  // Automated Screening Fields for Estimator
  const [estNama, setEstNama] = useState("");
  const [estWhatsApp, setEstWhatsApp] = useState("");
  const [estLocation, setEstLocation] = useState("");
  const [estLegality, setEstLegality] = useState("Sertifikat Hak Milik (SHM)");

  const selectedProj = projectOptions.find(p => p.id === projectId) || projectOptions[0];

  useEffect(() => {
    let multiplier = 1.0;
    if (quality === "standard") multiplier = 0.85;
    if (quality === "premium") multiplier = 1.35;

    const rawMin = selectedProj.basePriceMin * area * multiplier;
    const rawMax = selectedProj.basePriceMax * area * multiplier;
    setEstMin(Math.round(rawMin));
    setEstMax(Math.round(rawMax));

    // calculate tentative days
    let days = 0;
    if (projectId === "instalasi-listrik") {
      days = Math.max(3, Math.round(selectedProj.durationPerUnit * area));
    } else {
      days = Math.max(7, Math.round((selectedProj.durationPerUnit * area) / 10));
    }
    setEstDuration(days);
  }, [projectId, area, quality, selectedProj]);

  const formatRupiah = (num: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(num);
  };

  const handleWhatsAppQuote = () => {
    if (!estNama || !estWhatsApp || !estLocation || !estLegality) {
      alert("⚠️ DATA BELUM LENGKAP!\nSistem screening kami mewajibkan Anda untuk mengisi Nama, No. WhatsApp, Lokasi Detail Proyek, dan Legalitas Kepemilikan Tanah sebelum membuat janji temu di WhatsApp.");
      return;
    }

    const phoneNumber = "6289652450663";
    const textMessage = `Halo Prasarana Pembangunan Masyarakat, saya telah mencoba Kalkulator Estimasi & lolos Kualifikasi Screening:

📌 *DATA ESTIMASI PROYEK & ANGGARAN:*
- *Tipe Pekerjaan:* ${selectedProj.name}
- *Kapasitas / Volume:* ${area} ${selectedProj.unit}
- *Spesifikasi Bahan:* ${quality.toUpperCase()}
- *Estimasi Kasar (Anggaran):* ${formatRupiah(estMin)} s/d ${formatRupiah(estMax)}
- *Perkiraan Durasi:* ± ${estDuration} Hari Kerja

📋 *DATA KUALIFIKASI / SCREENING WAJIB KLIEN:*
- *Nama Lengkap:* ${estNama}
- *No. WhatsApp:* ${estWhatsApp}
- *Lokasi Detail Proyek:* ${estLocation}
- *Status Legalitas Tanah:* ${estLegality}

Saya ingin meminta *Survey Lokasi Lapangan* berdasar data estimasi dan legalitas tanah yang sah di atas. Terima kasih!`;

    window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(textMessage)}`, "_blank");
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100 glow-orange" id="kalkulator-rab">
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 to-blue-950 p-6 text-white text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="bg-orange-500 p-2.5 rounded-lg text-slate-950">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-display font-semibold text-white">Simulasi Biaya & Waktu</h3>
            <p className="text-slate-300 text-xs">Hitung kasar RAB proyek Anda secara transparan</p>
          </div>
        </div>
        <div className="bg-orange-500/10 border border-orange-500/40 text-orange-400 text-xs font-semibold px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5" /> Jaminan Transparansi
        </div>
      </div>

      <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Inputs */}
        <div className="lg:col-span-7 space-y-6">
          {/* Tipe Proyek */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Pilih Tipe Pekerjaan/Proyek:</label>
            <select
              value={projectId}
              onChange={(e) => {
                setProjectId(e.target.value);
                // reset default averages depending on category unit size to make it realistic
                if (e.target.value === "instalasi-listrik") {
                  setArea(15);
                } else if (e.target.value === "pasang-baja") {
                  setArea(80);
                } else {
                  setArea(50);
                }
              }}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500/30 focus:border-orange-500 transition-all text-sm font-medium"
            >
              {projectOptions.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.name}
                </option>
              ))}
            </select>
          </div>

          {/* Area Input */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-sm font-medium text-slate-700">
                Masukkan Volume / Luasan Pekerjaan:
              </label>
              <span className="text-xs text-orange-600 font-semibold bg-orange-50 px-2 py-0.5 rounded">
                Unit: {selectedProj.unit}
              </span>
            </div>
            <div className="flex gap-4 items-center">
              <input
                type="range"
                min={projectId === "instalasi-listrik" ? 5 : 10}
                max={projectId === "instalasi-listrik" ? 150 : 500}
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-orange-500"
              />
              <div className="flex items-center gap-2 border border-slate-200 bg-slate-50 rounded-lg px-3 py-1.5 w-32 shrink-0">
                <input
                  type="number"
                  value={area}
                  onChange={(e) => setArea(Math.max(1, Number(e.target.value)))}
                  className="w-full bg-transparent text-right font-mono font-semibold text-slate-900 focus:outline-none"
                />
                <span className="text-xs text-slate-500 font-medium">Qty</span>
              </div>
            </div>
          </div>

          {/* Quality Options */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-3">Tingkat Spesifikasi Material:</label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: "standard", label: "Standard", desc: "Hemat & SNI", color: "hover:border-slate-300" },
                { id: "medium", label: "Medium", desc: "Estetik & Kuat", color: "hover:border-orange-200" },
                { id: "premium", label: "Premium", desc: "Mewah & Awet", color: "hover:border-blue-300" }
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setQuality(item.id as any)}
                  className={`border p-3 rounded-xl text-left transition-all ${
                    quality === item.id
                      ? "border-orange-500 bg-orange-50/50 ring-2 ring-orange-500/10"
                      : "border-slate-200 bg-white " + item.color
                  }`}
                >
                  <p className={`font-semibold text-sm ${quality === item.id ? "text-orange-600" : "text-slate-800"}`}>
                    {item.label}
                  </p>
                  <p className="text-[10px] text-slate-500 line-clamp-1">{item.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* SCREENING FORM FOR ESTIMATOR SECTIONS */}
          <div className="pt-6 border-t border-slate-200/80 space-y-4">
            <div className="bg-orange-50/70 border border-orange-200/50 rounded-xl p-4 space-y-1">
              <span className="inline-flex gap-1 items-center font-bold text-orange-600 bg-orange-100/60 px-2 py-0.5 rounded text-[9px] uppercase tracking-wider">
                <ShieldAlert className="w-3 h-3" /> SISTEM SCREENING WAJIB
              </span>
              <h5 className="text-xs font-extrabold text-slate-800">Verifikasi Kelayakan Janji Temu</h5>
              <p className="text-[10px] text-slate-500 leading-relaxed leading-snug">
                Sesuai instruksi, Anda wajib menyertakan identitas, lokasi rincian, dan kejelasan hukum tanah agar survey & kalkulasi RAB ini dapat diproses via WA.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1.5 uppercase">
                  Nama Lengkap <span className="text-red-500">*</span>
                </label>
                <input
                  required
                  type="text"
                  placeholder="Nama klien"
                  value={estNama}
                  onChange={(e) => setEstNama(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-[11px] font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1.5 uppercase">
                  No. WhatsApp <span className="text-red-500">*</span>
                </label>
                <input
                  required
                  type="tel"
                  placeholder="Contoh: 081234567"
                  value={estWhatsApp}
                  onChange={(e) => setEstWhatsApp(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-[11px] font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1.5 uppercase">
                Lokasi Detail Proyek <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-400" />
                <input
                  required
                  type="text"
                  placeholder="Contoh: Perum Grand Sentul Blok B No. 4, Bogor"
                  value={estLocation}
                  onChange={(e) => setEstLocation(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-[11px] font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-700 mb-1.5 uppercase">
                Status Legalitas Kepemilikan Lahan <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <FileText className="absolute left-3 top-2.5 w-3.5 h-3.5 text-slate-400" />
                <select
                  value={estLegality}
                  onChange={(e) => setEstLegality(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3 py-2 text-[11px] font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 focus:bg-white cursor-pointer"
                >
                  <option value="Sertifikat Hak Milik (SHM)">Sertifikat Hak Milik (SHM) - Sah</option>
                  <option value="Sertifikat Hak Guna Bangunan (SHGB)">Sertifikat Hak Guna Bangunan (SHGB)</option>
                  <option value="Akta Jual Beli (AJB)">Akta Jual Beli (AJB)</option>
                  <option value="Girik / Letter C / Adat">Girik / Letter C / Adat</option>
                  <option value="Sewa Menyewa (Izin Pemilik Ada)">Kontrak Sewa (Izin Pemilik Ada)</option>
                  <option value="Sedang Pengurusan Notaris">Sedang Pengurusan Notaris / Hukum</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Right Outputs */}
        <div className="lg:col-span-5 bg-slate-50 border border-slate-100 rounded-2xl p-6 flex flex-col justify-between">
          <div className="space-y-6">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Hasil Estimasi Kasar</h4>

            {/* Price Output */}
            <div>
              <p className="text-xs text-slate-500 font-medium">Estimasi Kisaran Biaya (RAB):</p>
              <div className="mt-1">
                <p className="text-2xl font-bold text-slate-900 font-mono tracking-tight leading-none">
                  {formatRupiah(estMin)}
                </p>
                <p className="text-sm text-slate-400 font-medium my-1">sampai dengan</p>
                <p className="text-xl font-bold text-orange-600 font-mono tracking-tight leading-none">
                  {formatRupiah(estMax)}
                </p>
              </div>
            </div>

            {/* Time / Info Output */}
            <div className="pt-4 border-t border-slate-200 space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 font-medium">Perkiraan Durasi Pengerjaan:</span>
                <span className="font-mono font-semibold text-slate-800 bg-slate-200/50 px-2 py-0.5 rounded">
                  ± {estDuration} Hari Kerja
                </span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 font-medium">Biaya Jasa Survey Lokasi:</span>
                <span className="font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                  GRATIS / FREE
                </span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-500 font-medium">Perancangan RAB & Analisis:</span>
                <span className="font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                  GRATIS / FREE
                </span>
              </div>
            </div>

            {/* Helpful Notice */}
            <div className="bg-amber-50 rounded-xl p-3 border border-amber-100 flex items-start gap-2.5">
              <HelpCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <p className="text-[10px] text-amber-700 leading-normal">
                Hasil di atas merupakan simulasi biaya kisaran berdasarkan spesifikasi rata-rata. Hubungi kami untuk survey lapangan langsung demi kecocokan harga 100% akurat.
              </p>
            </div>
          </div>

          {/* Action CTA */}
          <button
            onClick={handleWhatsAppQuote}
            className="mt-6 w-full bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-semibold py-3.5 px-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 group text-sm"
          >
            Kirim Data Estimasi ke WhatsApp
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  );
}
