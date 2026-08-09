import React, { useState } from 'react';
import { Order } from '../types';
import { formatRupiah } from '../utils/storage';
import { QrCode, Clock, CheckCircle2, ChevronRight, PackageCheck, AlertCircle } from 'lucide-react';

interface StudentOrdersProps {
  orders: Order[];
  onSelectOrder: (order: Order) => void;
}

export const StudentOrders: React.FC<StudentOrdersProps> = ({ orders, onSelectOrder }) => {
  const [filter, setFilter] = useState<'semua' | 'aktif' | 'selesai'>('aktif');

  const filteredOrders = orders.filter((o) => {
    if (filter === 'aktif') {
      return o.orderStatus !== 'Selesai' && o.orderStatus !== 'Dibatalkan';
    }
    if (filter === 'selesai') {
      return o.orderStatus === 'Selesai' || o.orderStatus === 'Dibatalkan';
    }
    return true;
  });

  const getStatusColor = (status: Order['orderStatus']) => {
    switch (status) {
      case 'Menunggu Konfirmasi':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'Diproses':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'Siap Diambil':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300 animate-pulse';
      case 'Selesai':
        return 'bg-gray-100 text-gray-700 border-gray-300';
      case 'Dibatalkan':
        return 'bg-red-100 text-red-800 border-red-300';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm">
        <div>
          <h2 className="text-xl font-extrabold text-gray-900 flex items-center gap-2">
            🎟️ Pesanan & Struk Saya
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Pantau status pembuatan makananmu dan klik untuk menampilkan QR Code pengambilan.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1 bg-emerald-50 p-1 rounded-xl border border-emerald-100 text-xs font-bold">
          <button
            onClick={() => setFilter('aktif')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              filter === 'aktif' ? 'bg-emerald-700 text-white shadow-sm' : 'text-emerald-800'
            }`}
          >
            Aktif ( Diproses )
          </button>
          <button
            onClick={() => setFilter('selesai')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              filter === 'selesai' ? 'bg-emerald-700 text-white shadow-sm' : 'text-emerald-800'
            }`}
          >
            Riwayat Selesai
          </button>
          <button
            onClick={() => setFilter('semua')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              filter === 'semua' ? 'bg-emerald-700 text-white shadow-sm' : 'text-emerald-800'
            }`}
          >
            Semua
          </button>
        </div>
      </div>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-dashed border-emerald-200 space-y-3">
          <div className="w-16 h-16 mx-auto bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 text-2xl">
            📋
          </div>
          <h3 className="font-bold text-gray-800 text-base">Tidak ada pesanan ditemukan</h3>
          <p className="text-gray-500 text-xs max-w-sm mx-auto">
            Kamu belum memiliki pesanan dalam kategori ini. Yuk pesan makanan lezat di katalog menu!
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <div
              key={order.id}
              onClick={() => onSelectOrder(order)}
              className="bg-white rounded-2xl border border-emerald-100 p-5 shadow-sm hover:shadow-md transition-all cursor-pointer hover:border-emerald-300 space-y-4 group"
            >
              {/* Top row */}
              <div className="flex flex-wrap justify-between items-center gap-2 border-b pb-3 border-gray-100">
                <div className="flex items-center gap-2">
                  <span className="font-extrabold text-sm text-emerald-950 font-mono">
                    {order.id}
                  </span>
                  <span className="text-gray-300">•</span>
                  <span className="text-xs text-gray-500 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {order.createdAt}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full border ${getStatusColor(
                      order.orderStatus
                    )}`}
                  >
                    {order.orderStatus === 'Siap Diambil'
                      ? '🎉 SIAP DIAMBIL DI KANTIN'
                      : order.orderStatus}
                  </span>
                </div>
              </div>

              {/* Content summary */}
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div className="space-y-1">
                  <div className="text-xs font-bold text-gray-800">
                    Sesi: <span className="text-emerald-800">{order.breakTime}</span>
                  </div>
                  <div className="text-xs text-gray-600">
                    {order.items.map((i) => `${i.menuName} (${i.quantity}x)`).join(', ')}
                  </div>
                  <div className="text-[11px] text-gray-400">
                    Pemesan: {order.studentName} ({order.studentClass})
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-3 border-t sm:border-t-0 pt-3 sm:pt-0 border-gray-100">
                  <div className="text-left sm:text-right">
                    <span className="text-[11px] text-gray-400 block">Total Akhir</span>
                    <span className="font-black text-emerald-900 text-base">
                      {formatRupiah(order.finalAmount)}
                    </span>
                  </div>

                  <button className="px-4 py-2 bg-emerald-50 text-emerald-800 hover:bg-emerald-700 hover:text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors group-hover:bg-emerald-700 group-hover:text-white">
                    <QrCode className="w-4 h-4" />
                    <span>Lihat Struk QR</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Order status step indicator */}
              <div className="bg-emerald-50/60 p-3 rounded-xl border border-emerald-100/80 flex items-center justify-between text-[11px] font-semibold text-gray-600 overflow-x-auto">
                <div
                  className={`flex items-center gap-1 ${
                    ['Menunggu Konfirmasi', 'Diproses', 'Siap Diambil', 'Selesai'].includes(
                      order.orderStatus
                    )
                      ? 'text-emerald-800 font-bold'
                      : ''
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>1. Pesanan Diterima</span>
                </div>
                <div className="text-gray-300">→</div>
                <div
                  className={`flex items-center gap-1 ${
                    ['Diproses', 'Siap Diambil', 'Selesai'].includes(order.orderStatus)
                      ? 'text-emerald-800 font-bold'
                      : ''
                  }`}
                >
                  <Clock className="w-3.5 h-3.5 text-emerald-600" />
                  <span>2. Sedang Dimasak</span>
                </div>
                <div className="text-gray-300">→</div>
                <div
                  className={`flex items-center gap-1 ${
                    ['Siap Diambil', 'Selesai'].includes(order.orderStatus)
                      ? 'text-emerald-800 font-bold'
                      : ''
                  }`}
                >
                  <PackageCheck className="w-3.5 h-3.5 text-emerald-600" />
                  <span>3. Siap Diambil</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
