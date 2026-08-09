import React from 'react';
import { UtensilsCrossed, ShieldCheck, Heart, Clock, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-emerald-950 text-emerald-100 border-t border-emerald-900 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-xs">
          {/* Brand */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-emerald-500 flex items-center justify-center text-emerald-950 font-bold">
                <UtensilsCrossed className="w-5 h-5 stroke-[2.5]" />
              </div>
              <span className="font-extrabold text-lg text-white">
                Kantin<span className="text-emerald-400">Pintar</span>
              </span>
            </div>
            <p className="text-emerald-300/80 leading-relaxed">
              Inovasi platform digital pre-order makanan & minuman kantin sekolah. Terintegrasi kuota stok real-time dan rekap porsi harian koki dapur.
            </p>
          </div>

          {/* Jam Operasional */}
          <div className="space-y-2">
            <h4 className="font-bold text-white uppercase text-[11px] tracking-wider text-emerald-400">
              Jam Pre-Order & Istirahat
            </h4>
            <ul className="space-y-1.5 text-emerald-300/80">
              <li className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-emerald-400" /> Pre-Order Buka: 06.30 - 11.00 WIB
              </li>
              <li>Istirahat 1: 09.30 - 10.00 WIB</li>
              <li>Istirahat 2: 12.15 - 12.45 WIB</li>
            </ul>
          </div>

          {/* Lokasi & Kontak */}
          <div className="space-y-2">
            <h4 className="font-bold text-white uppercase text-[11px] tracking-wider text-emerald-400">
              Kantin Sehat Sekolah
            </h4>
            <ul className="space-y-1.5 text-emerald-300/80">
              <li className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" /> Gedung Kantin Terpadu SMA 1
              </li>
              <li className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-emerald-400" /> WA Pengelola: 0812-3456-7890
              </li>
            </ul>
          </div>

          {/* Jaminan Sehat */}
          <div className="space-y-2 bg-emerald-900/40 p-4 rounded-2xl border border-emerald-800/60">
            <h4 className="font-bold text-amber-300 flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-amber-400" /> Standar Higienis Kantin
            </h4>
            <p className="text-[11px] text-emerald-200/90 leading-relaxed">
              Seluruh bahan diolah segar setiap pagi tanpa bahan pengawet berbahaya. Terjamin 100% Halal.
            </p>
          </div>
        </div>

        <div className="pt-6 border-t border-emerald-900/80 flex flex-col sm:flex-row justify-between items-center text-[11px] text-emerald-400/80 gap-2">
          <span>© {new Date().getFullYear()} KantinPintar — Pre-Order Kantin Sekolah Digital.</span>
          <span className="flex items-center gap-1 text-emerald-300">
            Dibuat dengan <Heart className="w-3 h-3 text-red-400 fill-current" /> untuk Kantin Sehat Indonesia
          </span>
        </div>
      </div>
    </footer>
  );
};
