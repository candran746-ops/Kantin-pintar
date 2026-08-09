import React, { useState } from 'react';
import { MenuItem, MenuCategory } from '../types';
import { formatRupiah } from '../utils/storage';
import { Search, Plus, Check, Clock, ShieldCheck, Flame, Star, AlertCircle, Info, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface StudentCatalogProps {
  menuItems: MenuItem[];
  addToCart: (item: MenuItem) => void;
  cartQuantities: Record<string, number>;
}

export const StudentCatalog: React.FC<StudentCatalogProps> = ({
  menuItems,
  addToCart,
  cartQuantities
}) => {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory | 'semua'>('semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMenuItem, setSelectedMenuItem] = useState<MenuItem | null>(null);

  const categories: { id: MenuCategory | 'semua'; label: string; icon: string }[] = [
    { id: 'semua', label: 'Semua Menu', icon: '🍽️' },
    { id: 'makanan', label: 'Makanan Berat', icon: '🍱' },
    { id: 'minuman', label: 'Minuman Segar', icon: '🧋' },
    { id: 'cemilan', label: 'Cemilan & Snack', icon: '🥟' },
    { id: 'paket', label: 'Paket Hemat', icon: '🌟' }
  ];

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = selectedCategory === 'semua' || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.standName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6 pb-20">
      {/* Hero Welcome & Banner */}
      <div className="relative rounded-3xl bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-800 p-6 sm:p-8 text-white shadow-xl overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 bg-emerald-950/60 backdrop-blur-md px-3 py-1 rounded-full border border-emerald-500/40 text-amber-300 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Pre-Order Istirahat 1 & 2
          </div>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
            Pesan Menu Kantin Sekolah Tanpa Antre Panjang!
          </h2>
          <p className="text-emerald-100/90 text-sm sm:text-base leading-relaxed">
            Pilih makanan & minuman favoritmu, bayar mudah via QRIS/Transfer, dan langsung ambil pesananmu begitu bel istirahat berbunyi!
          </p>
          <div className="flex flex-wrap gap-4 pt-2 text-xs font-semibold text-emerald-200">
            <div className="flex items-center gap-1.5 bg-emerald-900/50 px-3 py-1.5 rounded-lg border border-emerald-700/50">
              <ShieldCheck className="w-4 h-4 text-amber-400" /> Jaminan 100% Halal
            </div>
            <div className="flex items-center gap-1.5 bg-emerald-900/50 px-3 py-1.5 rounded-lg border border-emerald-700/50">
              <Clock className="w-4 h-4 text-emerald-300" /> Disiapkan Segar Hari Ini
            </div>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-emerald-100 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3 items-center justify-between">
          {/* Search Input */}
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-emerald-600" />
            <input
              type="text"
              placeholder="Cari Nasi Goreng, Es Teh, Dimsum..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-emerald-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 bg-emerald-50/30"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-600"
              >
                Clear
              </button>
            )}
          </div>

          {/* Quick Info Badge */}
          <div className="text-xs text-emerald-800 font-medium bg-emerald-50 px-3 py-2 rounded-xl border border-emerald-200/60 flex items-center gap-1.5 self-start sm:self-auto">
            <Info className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Stok diperbarui secara real-time oleh penjual kantin</span>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all flex items-center gap-2 ${
                selectedCategory === cat.id
                  ? 'bg-emerald-700 text-white shadow-md shadow-emerald-700/20 scale-102'
                  : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100 hover:text-emerald-900 border border-emerald-100'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Menu Grid */}
      {filteredItems.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-dashed border-emerald-200">
          <div className="w-16 h-16 mx-auto mb-4 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 text-2xl">
            🔍
          </div>
          <h3 className="font-bold text-gray-800 text-lg">Menu tidak ditemukan</h3>
          <p className="text-gray-500 text-sm mt-1">
            Coba gunakan kata kunci pencarian lain atau ganti kategori menu.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredItems.map((item) => {
            const currentCartQty = cartQuantities[item.id] || 0;
            const isSoldOut = item.stock <= 0;
            const isLowStock = item.stock > 0 && item.stock <= 5;
            const stockPercent = Math.min(100, Math.round((item.stock / item.maxQuota) * 100));

            return (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`bg-white rounded-2xl border transition-all duration-200 overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md ${
                  isSoldOut
                    ? 'border-gray-200 bg-gray-50/80 opacity-75'
                    : 'border-emerald-100 hover:border-emerald-300'
                }`}
              >
                <div>
                  {/* Image container */}
                  <div className="relative h-44 w-full bg-emerald-950 overflow-hidden group">
                    <img
                      src={item.image}
                      alt={item.name}
                      className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                        isSoldOut ? 'grayscale filter blur-[1px]' : ''
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

                    {/* Stand Badge Top Left */}
                    <div className="absolute top-2.5 left-2.5 bg-black/60 backdrop-blur-md text-white text-[10px] font-semibold px-2.5 py-1 rounded-full border border-white/20">
                      {item.standName}
                    </div>

                    {/* Stock Badge Top Right */}
                    <div className="absolute top-2.5 right-2.5">
                      {isSoldOut ? (
                        <span className="bg-red-600 text-white font-black text-xs px-2.5 py-1 rounded-lg uppercase tracking-wider shadow-md">
                          Habis
                        </span>
                      ) : isLowStock ? (
                        <span className="bg-amber-500 text-emerald-950 font-bold text-xs px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-md animate-pulse">
                          <Flame className="w-3.5 h-3.5 fill-current" /> Sisa {item.stock} Porsi
                        </span>
                      ) : (
                        <span className="bg-emerald-600/90 backdrop-blur-md text-white font-bold text-xs px-2.5 py-1 rounded-lg shadow-md">
                          Stok: {item.stock}
                        </span>
                      )}
                    </div>

                    {/* Prep Time Bottom Left */}
                    <div className="absolute bottom-2.5 left-2.5 text-white/90 text-xs font-medium flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-amber-300" /> {item.prepTime}
                    </div>

                    {/* Rating Bottom Right */}
                    <div className="absolute bottom-2.5 right-2.5 text-amber-300 text-xs font-bold flex items-center gap-1 bg-black/50 px-2 py-0.5 rounded-md">
                      <Star className="w-3 h-3 fill-amber-300 text-amber-300" /> {item.rating}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-4 space-y-3">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {item.isHalal && (
                        <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-200">
                          Halal
                        </span>
                      )}
                      {item.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="bg-amber-50 text-amber-800 text-[10px] font-semibold px-2 py-0.5 rounded border border-amber-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Title */}
                    <h3
                      onClick={() => setSelectedMenuItem(item)}
                      className="font-bold text-gray-900 text-base hover:text-emerald-700 cursor-pointer line-clamp-1"
                    >
                      {item.name}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-500 text-xs line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Real-time Quota Bar */}
                    {!isSoldOut && (
                      <div className="space-y-1">
                        <div className="flex justify-between text-[11px] text-gray-500">
                          <span>Kuota Stok Hari Ini</span>
                          <span className="font-semibold text-emerald-700">
                            {item.stock} / {item.maxQuota}
                          </span>
                        </div>
                        <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                          <div
                            className={`h-full transition-all duration-300 ${
                              isLowStock ? 'bg-amber-500' : 'bg-emerald-500'
                            }`}
                            style={{ width: `${stockPercent}%` }}
                          ></div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Footer: Price & Add Button */}
                <div className="p-4 pt-0 border-t border-gray-100 mt-2 flex items-center justify-between gap-2">
                  <div>
                    <span className="text-xs text-gray-400 block">Harga</span>
                    <span className="font-black text-emerald-800 text-base">
                      {formatRupiah(item.price)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedMenuItem(item)}
                      className="p-2 text-gray-400 hover:text-emerald-600 rounded-lg hover:bg-emerald-50 transition-colors"
                      title="Lihat Detail Menu"
                    >
                      <Info className="w-4 h-4" />
                    </button>

                    <button
                      disabled={isSoldOut || currentCartQty >= item.stock}
                      onClick={() => addToCart(item)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                        isSoldOut
                          ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                          : currentCartQty >= item.stock
                          ? 'bg-amber-100 text-amber-800 border border-amber-300'
                          : 'bg-emerald-700 hover:bg-emerald-800 text-white shadow-md shadow-emerald-700/20 active:scale-95'
                      }`}
                    >
                      {currentCartQty > 0 ? (
                        <>
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                          <span>Dikeranjang ({currentCartQty})</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5 stroke-[3]" />
                          <span>+ Tambah</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {/* Menu Detail Modal */}
      <AnimatePresence>
        {selectedMenuItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-emerald-100"
            >
              <div className="relative h-56 bg-emerald-950">
                <img
                  src={selectedMenuItem.image}
                  alt={selectedMenuItem.name}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedMenuItem(null)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 text-white font-bold flex items-center justify-center hover:bg-black/80 transition-colors"
                >
                  ✕
                </button>
                <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-semibold">
                  {selectedMenuItem.standName}
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex justify-between items-start gap-3">
                  <div>
                    <h3 className="font-extrabold text-xl text-gray-900">
                      {selectedMenuItem.name}
                    </h3>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-amber-500 font-bold text-xs flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 fill-current" /> {selectedMenuItem.rating}
                      </span>
                      <span className="text-gray-300">•</span>
                      <span className="text-xs text-gray-500 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> Estimasi {selectedMenuItem.prepTime}
                      </span>
                    </div>
                  </div>
                  <span className="font-black text-xl text-emerald-800">
                    {formatRupiah(selectedMenuItem.price)}
                  </span>
                </div>

                <p className="text-gray-600 text-sm leading-relaxed">
                  {selectedMenuItem.description}
                </p>

                <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-100 text-xs text-emerald-900 space-y-1">
                  <div className="font-bold flex items-center gap-1 text-emerald-800">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" /> Informasi Higienitas Kantin
                  </div>
                  <p>
                    Dibuat segar setiap pagi oleh pengelola kantin resmi sekolah. Menggunakan bahan lokal berkualitas dan terjamin 100% Halal.
                  </p>
                </div>

                <div className="pt-2 flex justify-end gap-2">
                  <button
                    onClick={() => setSelectedMenuItem(null)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-gray-600 hover:bg-gray-100"
                  >
                    Tutup
                  </button>
                  <button
                    disabled={selectedMenuItem.stock <= 0}
                    onClick={() => {
                      addToCart(selectedMenuItem);
                      setSelectedMenuItem(null);
                    }}
                    className="px-5 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold shadow-md"
                  >
                    + Tambah Ke Keranjang
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
