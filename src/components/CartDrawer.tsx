import React from 'react';
import { CartItem } from '../types';
import { formatRupiah } from '../utils/storage';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  updateQuantity: (menuId: string, delta: number) => void;
  removeItem: (menuId: string) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  updateQuantity,
  removeItem,
  onProceedToCheckout
}) => {
  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-sm flex justify-end">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between"
        >
          {/* Header */}
          <div className="p-5 bg-emerald-900 text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-amber-400" />
              <h2 className="font-bold text-lg">Keranjang Belanja</h2>
              <span className="bg-emerald-800 text-amber-300 text-xs px-2 py-0.5 rounded-full font-bold">
                {cart.reduce((a, b) => a + b.quantity, 0)} item
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-emerald-200 hover:text-white hover:bg-emerald-800"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <div className="w-16 h-16 mx-auto bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 text-2xl">
                  🛒
                </div>
                <h3 className="font-bold text-gray-800 text-base">Keranjang Masih Kosong</h3>
                <p className="text-gray-500 text-xs max-w-xs mx-auto">
                  Pilih menu lezat pilihanmu di katalog dan tambahkan ke keranjang untuk melakukan pre-order!
                </p>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.menuItem.id}
                  className="bg-emerald-50/40 p-3.5 rounded-2xl border border-emerald-100 flex items-center justify-between gap-3"
                >
                  <img
                    src={item.menuItem.image}
                    alt={item.menuItem.name}
                    className="w-16 h-16 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-gray-900 text-xs sm:text-sm truncate">
                      {item.menuItem.name}
                    </h4>
                    <span className="text-emerald-800 font-bold text-xs">
                      {formatRupiah(item.menuItem.price)}
                    </span>

                    {/* Quantity controls */}
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex items-center border border-emerald-200 rounded-lg bg-white overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item.menuItem.id, -1)}
                          className="px-2 py-1 hover:bg-emerald-100 text-gray-600"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-extrabold text-emerald-900">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.menuItem.id, 1)}
                          className="px-2 py-1 hover:bg-emerald-100 text-gray-600"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-[11px] text-gray-400">
                        Stok: {item.menuItem.stock}
                      </span>
                    </div>
                  </div>

                  <div className="text-right flex flex-col items-end justify-between self-stretch">
                    <button
                      onClick={() => removeItem(item.menuItem.id)}
                      className="text-gray-400 hover:text-red-500 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <span className="font-extrabold text-sm text-emerald-900">
                      {formatRupiah(item.menuItem.price * item.quantity)}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Summary & Checkout Action */}
          {cart.length > 0 && (
            <div className="p-5 bg-emerald-50 border-t border-emerald-100 space-y-3">
              <div className="space-y-1 text-xs">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal Menu</span>
                  <span className="font-bold">{formatRupiah(subtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Biaya Layanan Kantin</span>
                  <span className="font-bold text-emerald-600">GRATIS</span>
                </div>
                <div className="flex justify-between text-base font-black text-emerald-950 pt-2 border-t border-emerald-200">
                  <span>Total Sementara</span>
                  <span className="text-emerald-800">{formatRupiah(subtotal)}</span>
                </div>
              </div>

              <button
                onClick={onProceedToCheckout}
                className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-emerald-700/30 flex items-center justify-center gap-2 text-sm transition-all active:scale-98"
              >
                <span>Lanjut Ke Pemesanan & Pembayaran</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
