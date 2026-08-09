import React from 'react';
import { ShoppingBag, UtensilsCrossed, ShieldCheck, Clock, User, ChefHat, Sparkles } from 'lucide-react';

interface HeaderProps {
  currentView: 'siswa' | 'admin';
  setCurrentView: (view: 'siswa' | 'admin') => void;
  activeTab: 'katalog' | 'pesanan' | 'rekap' | 'kelola-pesanan' | 'kelola-menu';
  setActiveTab: (tab: any) => void;
  cartCount: number;
  openCart: () => void;
  pendingOrdersCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  setCurrentView,
  activeTab,
  setActiveTab,
  cartCount,
  openCart,
  pendingOrdersCount
}) => {
  return (
    <header className="sticky top-0 z-40 bg-emerald-900/95 backdrop-blur-md text-white border-b border-emerald-800 shadow-md">
      {/* Top Banner Info */}
      <div className="bg-emerald-950 px-4 py-1.5 text-xs text-emerald-200 flex flex-wrap justify-between items-center border-b border-emerald-900">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="font-medium text-emerald-300">Sistem Pre-Order Kantin Sekolah Digital</span>
          <span className="hidden sm:inline text-emerald-600">|</span>
          <span className="hidden sm:inline flex items-center gap-1 text-emerald-300/90">
            <Clock className="w-3 h-3 text-emerald-400" /> Jam Buka Pre-Order: 06.30 - 11.00 WIB
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-amber-300 font-semibold bg-amber-950/60 px-2 py-0.5 rounded text-[11px] border border-amber-800/50">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" /> 100% Halal & Higienis
          </span>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div 
          onClick={() => {
            if (currentView === 'siswa') setActiveTab('katalog');
          }}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-300 flex items-center justify-center text-emerald-950 font-bold shadow-lg shadow-emerald-900/50 group-hover:scale-105 transition-transform">
            <UtensilsCrossed className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="font-extrabold text-xl tracking-tight text-white flex items-center gap-1">
                Kantin<span className="text-emerald-400">Pintar</span>
              </h1>
              <span className="bg-emerald-800 text-emerald-200 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">
                SMA 1 Sehat
              </span>
            </div>
            <p className="text-[11px] text-emerald-300/80 -mt-0.5 hidden sm:block">
              Pesan Dulu, Bebas Antre Saat Istirahat!
            </p>
          </div>
        </div>

        {/* Middle Navigation (Siswa Mode) */}
        {currentView === 'siswa' && (
          <nav className="hidden md:flex items-center gap-1 bg-emerald-950/60 p-1 rounded-xl border border-emerald-800/80">
            <button
              onClick={() => setActiveTab('katalog')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                activeTab === 'katalog'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-emerald-200 hover:text-white hover:bg-emerald-900/50'
              }`}
            >
              🍱 Katalog Menu
            </button>
            <button
              onClick={() => setActiveTab('pesanan')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                activeTab === 'pesanan'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-emerald-200 hover:text-white hover:bg-emerald-900/50'
              }`}
            >
              🎟️ Pesanan Saya
            </button>
          </nav>
        )}

        {/* Middle Navigation (Admin Mode) */}
        {currentView === 'admin' && (
          <nav className="hidden lg:flex items-center gap-1 bg-emerald-950/60 p-1 rounded-xl border border-emerald-800/80">
            <button
              onClick={() => setActiveTab('rekap')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === 'rekap'
                  ? 'bg-amber-500 text-emerald-950 shadow-sm'
                  : 'text-emerald-200 hover:text-white hover:bg-emerald-900/50'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 fill-current" /> Rekap Porsi Harian
            </button>
            <button
              onClick={() => setActiveTab('kelola-pesanan')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all relative ${
                activeTab === 'kelola-pesanan'
                  ? 'bg-amber-500 text-emerald-950 shadow-sm'
                  : 'text-emerald-200 hover:text-white hover:bg-emerald-900/50'
              }`}
            >
              Pesanan Masuk
              {pendingOrdersCount > 0 && (
                <span className="ml-1.5 bg-red-500 text-white text-[10px] px-1.5 py-0.2 rounded-full">
                  {pendingOrdersCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('kelola-menu')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'kelola-menu'
                  ? 'bg-amber-500 text-emerald-950 shadow-sm'
                  : 'text-emerald-200 hover:text-white hover:bg-emerald-900/50'
              }`}
            >
              Kelola Menu & Stok
            </button>
          </nav>
        )}

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Cart Button (Siswa View) */}
          {currentView === 'siswa' && (
            <button
              onClick={openCart}
              className="relative bg-amber-500 hover:bg-amber-400 text-emerald-950 font-bold px-3.5 py-2 rounded-xl text-sm flex items-center gap-2 shadow-lg shadow-amber-500/20 transition-all hover:scale-105 active:scale-95"
            >
              <ShoppingBag className="w-4 h-4 stroke-[2.5]" />
              <span className="hidden sm:inline">Keranjang</span>
              {cartCount > 0 && (
                <span className="bg-emerald-950 text-amber-300 text-xs font-black px-2 py-0.5 rounded-full border border-amber-400">
                  {cartCount}
                </span>
              )}
            </button>
          )}

          {/* Role Switcher Button */}
          <div className="bg-emerald-950/80 p-1 rounded-xl border border-emerald-700/60 flex items-center gap-1">
            <button
              onClick={() => {
                setCurrentView('siswa');
                setActiveTab('katalog');
              }}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                currentView === 'siswa'
                  ? 'bg-emerald-500 text-emerald-950 shadow-sm'
                  : 'text-emerald-300 hover:text-white'
              }`}
              title="Tampilan Mode Siswa"
            >
              <User className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Siswa</span>
            </button>
            <button
              onClick={() => {
                setCurrentView('admin');
                setActiveTab('rekap');
              }}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                currentView === 'admin'
                  ? 'bg-amber-400 text-emerald-950 shadow-sm'
                  : 'text-emerald-300 hover:text-white'
              }`}
              title="Tampilan Dasbor Admin Kantin"
            >
              <ChefHat className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Admin</span>
              {pendingOrdersCount > 0 && currentView === 'siswa' && (
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Sub-header navigation on mobile */}
      <div className="md:hidden bg-emerald-950 border-t border-emerald-800/80 px-4 py-2 flex items-center justify-around text-xs">
        {currentView === 'siswa' ? (
          <>
            <button
              onClick={() => setActiveTab('katalog')}
              className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 ${
                activeTab === 'katalog' ? 'bg-emerald-700 text-white' : 'text-emerald-300'
              }`}
            >
              🍱 Katalog Menu
            </button>
            <button
              onClick={() => setActiveTab('pesanan')}
              className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 ${
                activeTab === 'pesanan' ? 'bg-emerald-700 text-white' : 'text-emerald-300'
              }`}
            >
              🎟️ Pesanan Saya
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setActiveTab('rekap')}
              className={`px-2.5 py-1.5 rounded-lg font-bold text-[11px] flex items-center gap-1 ${
                activeTab === 'rekap' ? 'bg-amber-500 text-emerald-950' : 'text-emerald-300'
              }`}
            >
              <Sparkles className="w-3 h-3" /> Rekap Porsi
            </button>
            <button
              onClick={() => setActiveTab('kelola-pesanan')}
              className={`px-2.5 py-1.5 rounded-lg font-bold text-[11px] flex items-center gap-1 ${
                activeTab === 'kelola-pesanan' ? 'bg-amber-500 text-emerald-950' : 'text-emerald-300'
              }`}
            >
              Pesanan ({pendingOrdersCount})
            </button>
            <button
              onClick={() => setActiveTab('kelola-menu')}
              className={`px-2.5 py-1.5 rounded-lg font-bold text-[11px] flex items-center gap-1 ${
                activeTab === 'kelola-menu' ? 'bg-amber-500 text-emerald-950' : 'text-emerald-300'
              }`}
            >
              Kelola Stok
            </button>
          </>
        )}
      </div>
    </header>
  );
};
