import React, { useState } from 'react';
import { MenuItem, Order, OrderStatus, PortionRecap, BreakTime } from '../types';
import { formatRupiah } from '../utils/storage';
import { 
  Sparkles, CookingPot, DollarSign, Package, CheckCircle2, 
  Clock, Plus, Edit2, Trash2, Eye, Printer, Filter, Search,
  RefreshCw, ChefHat, AlertTriangle, ShieldCheck
} from 'lucide-react';

interface AdminDashboardProps {
  menuItems: MenuItem[];
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onUpdateMenuStock: (menuId: string, newStock: number) => void;
  onAddMenuItem: (item: Omit<MenuItem, 'id'>) => void;
  onDeleteMenuItem: (menuId: string) => void;
  onResetData: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  menuItems,
  orders,
  onUpdateOrderStatus,
  onUpdateMenuStock,
  onAddMenuItem,
  onDeleteMenuItem,
  onResetData
}) => {
  const [activeTab, setActiveTab] = useState<'rekap' | 'pesanan' | 'stok' | 'pengaturan'>('rekap');
  const [rekapBreakFilter, setRekapBreakFilter] = useState<'semua' | 'break1' | 'break2'>('semua');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('semua');
  const [orderSearchQuery, setOrderSearchQuery] = useState<string>('');
  const [selectedProofUrl, setSelectedProofUrl] = useState<string | null>(null);

  // Modal State for New Menu Item
  const [isAddMenuOpen, setIsAddMenuOpen] = useState(false);
  const [newMenuName, setNewMenuName] = useState('');
  const [newMenuCategory, setNewMenuCategory] = useState<MenuItem['category']>('makanan');
  const [newMenuPrice, setNewMenuPrice] = useState(12000);
  const [newMenuStock, setNewMenuStock] = useState(25);
  const [newMenuDesc, setNewMenuDesc] = useState('');
  const [newMenuImage, setNewMenuImage] = useState('');
  const [newMenuStand, setNewMenuStand] = useState('Stand 01 - Mbak Tutik');

  // Calculate Quick Stats
  const validOrders = orders.filter((o) => o.orderStatus !== 'Dibatalkan');
  const totalRevenue = validOrders.reduce((sum, o) => sum + o.finalAmount, 0);
  const totalOrdersCount = validOrders.length;
  const pendingOrdersCount = orders.filter((o) => o.orderStatus === 'Menunggu Konfirmasi').length;
  const processingOrdersCount = orders.filter((o) => o.orderStatus === 'Diproses').length;

  // Calculate Portion Recap for Kitchen Cooks (Rekap Total Porsi Harian)
  const portionRecapMap: Record<string, PortionRecap> = {};

  // Pre-fill with all menu items so even 0 porsi items show in stock overview
  menuItems.forEach((m) => {
    portionRecapMap[m.id] = {
      menuId: m.id,
      menuName: m.name,
      category: m.category,
      totalPortions: 0,
      break1Portions: 0,
      break2Portions: 0,
      totalRevenue: 0
    };
  });

  // Aggregate ordered portions from non-cancelled orders
  validOrders.forEach((order) => {
    order.items.forEach((item) => {
      if (!portionRecapMap[item.menuId]) {
        portionRecapMap[item.menuId] = {
          menuId: item.menuId,
          menuName: item.menuName,
          category: 'makanan',
          totalPortions: 0,
          break1Portions: 0,
          break2Portions: 0,
          totalRevenue: 0
        };
      }

      const recap = portionRecapMap[item.menuId];
      recap.totalPortions += item.quantity;
      recap.totalRevenue += item.subtotal;

      if (order.breakTime.includes('Istirahat 1')) {
        recap.break1Portions += item.quantity;
      } else {
        recap.break2Portions += item.quantity;
      }
    });
  });

  const portionRecapList = Object.values(portionRecapMap).filter((r) => r.totalPortions > 0);

  // Filtered orders for table
  const filteredOrders = orders.filter((o) => {
    const matchesStatus = orderStatusFilter === 'semua' || o.orderStatus === orderStatusFilter;
    const matchesSearch =
      o.studentName.toLowerCase().includes(orderSearchQuery.toLowerCase()) ||
      o.studentClass.toLowerCase().includes(orderSearchQuery.toLowerCase()) ||
      o.id.toLowerCase().includes(orderSearchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  // Handle Add New Menu
  const handleCreateMenu = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMenuName.trim()) return;

    onAddMenuItem({
      name: newMenuName,
      category: newMenuCategory,
      price: Number(newMenuPrice),
      stock: Number(newMenuStock),
      maxQuota: Number(newMenuStock),
      description: newMenuDesc || 'Menu lezat buatan kantin sekolah.',
      image:
        newMenuImage ||
        'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
      isHalal: true,
      prepTime: '10 min',
      tags: ['Kantin Sehat'],
      rating: 4.8,
      standName: newMenuStand
    });

    setIsAddMenuOpen(false);
    setNewMenuName('');
    setNewMenuPrice(12000);
    setNewMenuStock(20);
    setNewMenuDesc('');
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Admin Quick Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-emerald-100 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-gray-500 block">Total Omset Pre-Order</span>
            <span className="text-lg sm:text-xl font-black text-emerald-900">
              {formatRupiah(totalRevenue)}
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
            <DollarSign className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-emerald-100 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-gray-500 block">Total Pesanan Masuk</span>
            <span className="text-lg sm:text-xl font-black text-emerald-900">{totalOrdersCount} Pesanan</span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
            <Package className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-emerald-100 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-gray-500 block">Perlu Dikonfirmasi</span>
            <span className="text-lg sm:text-xl font-black text-amber-600">
              {pendingOrdersCount} Baru
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-900 flex items-center justify-center font-bold">
            <Clock className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-emerald-100 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold text-gray-500 block">Sedang Dimasak</span>
            <span className="text-lg sm:text-xl font-black text-blue-700">
              {processingOrdersCount} Porsi
            </span>
          </div>
          <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center font-bold">
            <CookingPot className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Admin Dashboard Navigation Tabs */}
      <div className="bg-white p-2 rounded-2xl border border-emerald-100 shadow-sm flex flex-wrap gap-2 text-xs font-bold">
        <button
          onClick={() => setActiveTab('rekap')}
          className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 ${
            activeTab === 'rekap'
              ? 'bg-emerald-800 text-amber-300 shadow-md'
              : 'text-gray-600 hover:bg-emerald-50'
          }`}
        >
          <CookingPot className="w-4 h-4" />
          <span>🔥 Rekap Porsi Harian Dapur</span>
        </button>

        <button
          onClick={() => setActiveTab('pesanan')}
          className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 relative ${
            activeTab === 'pesanan'
              ? 'bg-emerald-800 text-amber-300 shadow-md'
              : 'text-gray-600 hover:bg-emerald-50'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>Kelola Pesanan Masuk</span>
          {pendingOrdersCount > 0 && (
            <span className="bg-red-500 text-white text-[10px] px-2 py-0.2 rounded-full">
              {pendingOrdersCount}
            </span>
          )}
        </button>

        <button
          onClick={() => setActiveTab('stok')}
          className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 ${
            activeTab === 'stok'
              ? 'bg-emerald-800 text-amber-300 shadow-md'
              : 'text-gray-600 hover:bg-emerald-50'
          }`}
        >
          <ChefHat className="w-4 h-4" />
          <span>Kelola Menu & Kuota Stok</span>
        </button>

        <button
          onClick={() => setActiveTab('pengaturan')}
          className={`px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 ${
            activeTab === 'pengaturan'
              ? 'bg-emerald-800 text-amber-300 shadow-md'
              : 'text-gray-600 hover:bg-emerald-50'
          }`}
        >
          <RefreshCw className="w-4 h-4" />
          <span>Pengaturan & Reset Data</span>
        </button>
      </div>

      {/* TAB 1: REKAP TOTAL PORSI HARIAN UNTUK KOKI DAPUR */}
      {activeTab === 'rekap' && (
        <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b pb-4 border-gray-100">
            <div>
              <div className="inline-flex items-center gap-1.5 bg-amber-100 text-amber-900 px-3 py-1 rounded-full text-xs font-bold mb-1">
                <Sparkles className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /> Fitur Kunci Dapur Kantin
              </div>
              <h3 className="text-xl font-black text-gray-900">
                Rekap Total Porsi Makanan Yang Harus Dimasak Hari Ini
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Rincian agregat porsi masakan terkonfirmasi sehingga koki kantin tahu persis berapa jumlah porsi yang wajib disiapkan per sesi istirahat.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => window.print()}
                className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-sm"
              >
                <Printer className="w-4 h-4" /> Cetak Rekap Dapur
              </button>
            </div>
          </div>

          {/* Filter Sesi Istirahat */}
          <div className="flex items-center gap-2 text-xs font-bold">
            <span className="text-gray-500">Filter Sesi Istirahat:</span>
            <button
              onClick={() => setRekapBreakFilter('semua')}
              className={`px-3 py-1.5 rounded-lg border ${
                rekapBreakFilter === 'semua'
                  ? 'bg-emerald-700 text-white border-emerald-700'
                  : 'bg-white text-gray-700 border-gray-200'
              }`}
            >
              Semua Sesi
            </button>
            <button
              onClick={() => setRekapBreakFilter('break1')}
              className={`px-3 py-1.5 rounded-lg border ${
                rekapBreakFilter === 'break1'
                  ? 'bg-emerald-700 text-white border-emerald-700'
                  : 'bg-white text-gray-700 border-gray-200'
              }`}
            >
              Istirahat 1 (09.30)
            </button>
            <button
              onClick={() => setRekapBreakFilter('break2')}
              className={`px-3 py-1.5 rounded-lg border ${
                rekapBreakFilter === 'break2'
                  ? 'bg-emerald-700 text-white border-emerald-700'
                  : 'bg-white text-gray-700 border-gray-200'
              }`}
            >
              Istirahat 2 (12.15)
            </button>
          </div>

          {/* Rekap Portion Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {portionRecapList.map((recap) => {
              const displayPortions =
                rekapBreakFilter === 'break1'
                  ? recap.break1Portions
                  : rekapBreakFilter === 'break2'
                  ? recap.break2Portions
                  : recap.totalPortions;

              if (displayPortions === 0 && rekapBreakFilter !== 'semua') return null;

              const menuItem = menuItems.find((m) => m.id === recap.menuId);

              return (
                <div
                  key={recap.menuId}
                  className="bg-emerald-50/50 rounded-2xl p-4 border border-emerald-200 flex items-start gap-4 shadow-sm"
                >
                  {menuItem && (
                    <img
                      src={menuItem.image}
                      alt={recap.menuName}
                      className="w-16 h-16 rounded-xl object-cover shrink-0"
                    />
                  )}

                  <div className="flex-1 space-y-1">
                    <span className="text-[10px] uppercase font-extrabold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded">
                      {recap.category}
                    </span>
                    <h4 className="font-bold text-gray-900 text-sm">{recap.menuName}</h4>

                    <div className="pt-2 flex items-baseline justify-between border-t border-emerald-200/60">
                      <div>
                        <span className="text-[10px] text-gray-500 block">Total Harus Dimasak:</span>
                        <span className="text-xl font-black text-emerald-950">
                          {displayPortions} Porsi
                        </span>
                      </div>

                      <div className="text-right text-[11px] text-gray-600 font-medium">
                        <span className="block text-emerald-700">Ist.1: {recap.break1Portions}</span>
                        <span className="block text-emerald-700">Ist.2: {recap.break2Portions}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: KELOLA PESANAN MASUK */}
      {activeTab === 'pesanan' && (
        <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h3 className="text-lg font-bold text-gray-900">
              Daftar Pesanan Siswa ({filteredOrders.length})
            </h3>

            {/* Filters */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <input
                type="text"
                placeholder="Cari Nama Siswa / Kelas / ID..."
                value={orderSearchQuery}
                onChange={(e) => setOrderSearchQuery(e.target.value)}
                className="px-3 py-2 rounded-xl border border-gray-200 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />

              <select
                value={orderStatusFilter}
                onChange={(e) => setOrderStatusFilter(e.target.value)}
                className="px-3 py-2 rounded-xl border border-gray-200 bg-gray-50 font-semibold"
              >
                <option value="semua">Semua Status</option>
                <option value="Menunggu Konfirmasi">Menunggu Konfirmasi</option>
                <option value="Diproses">Diproses (Dimasak)</option>
                <option value="Siap Diambil">Siap Diambil</option>
                <option value="Selesai">Selesai</option>
              </select>
            </div>
          </div>

          {/* Orders Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-emerald-900 text-white font-bold">
                  <th className="p-3 rounded-tl-xl">ID & Waktu</th>
                  <th className="p-3">Siswa & Kelas</th>
                  <th className="p-3">Item Pesanan</th>
                  <th className="p-3">Sesi Istirahat</th>
                  <th className="p-3">Total & Bayar</th>
                  <th className="p-3">Bukti Bayar</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 rounded-tr-xl text-center">Aksi Admin</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-emerald-50/30 transition-colors">
                    <td className="p-3 font-mono font-bold text-gray-900">
                      <div>{order.id}</div>
                      <div className="text-[10px] text-gray-400 font-sans">{order.createdAt}</div>
                    </td>

                    <td className="p-3">
                      <div className="font-bold text-gray-900">{order.studentName}</div>
                      <div className="text-gray-500">{order.studentClass} ({order.studentNis})</div>
                    </td>

                    <td className="p-3 max-w-xs">
                      <div className="space-y-0.5">
                        {order.items.map((i, idx) => (
                          <div key={idx} className="truncate">
                            <span className="font-semibold">{i.menuName}</span>{' '}
                            <span className="text-emerald-700 font-bold">x{i.quantity}</span>
                          </div>
                        ))}
                      </div>
                    </td>

                    <td className="p-3 font-semibold text-emerald-900">{order.breakTime}</td>

                    <td className="p-3">
                      <div className="font-black text-emerald-900">
                        {formatRupiah(order.finalAmount)}
                      </div>
                      <div className="text-[10px] text-gray-500">{order.paymentMethod}</div>
                    </td>

                    <td className="p-3">
                      {order.paymentProofUrl ? (
                        <button
                          onClick={() => setSelectedProofUrl(order.paymentProofUrl!)}
                          className="px-2.5 py-1 bg-emerald-100 hover:bg-emerald-200 text-emerald-800 font-bold rounded-lg flex items-center gap-1"
                        >
                          <Eye className="w-3.5 h-3.5" /> Lihat Bukti
                        </button>
                      ) : (
                        <span className="text-gray-400 italic">Tunai</span>
                      )}
                    </td>

                    <td className="p-3">
                      <span
                        className={`px-2.5 py-1 rounded-full font-bold text-[10px] ${
                          order.orderStatus === 'Menunggu Konfirmasi'
                            ? 'bg-amber-100 text-amber-800'
                            : order.orderStatus === 'Diproses'
                            ? 'bg-blue-100 text-blue-800'
                            : order.orderStatus === 'Siap Diambil'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {order.orderStatus}
                      </span>
                    </td>

                    <td className="p-3 text-center space-y-1">
                      {order.orderStatus === 'Menunggu Konfirmasi' && (
                        <button
                          onClick={() => onUpdateOrderStatus(order.id, 'Diproses')}
                          className="w-full px-2.5 py-1 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-lg text-[11px]"
                        >
                          Verifikasi & Dimasak
                        </button>
                      )}

                      {order.orderStatus === 'Diproses' && (
                        <button
                          onClick={() => onUpdateOrderStatus(order.id, 'Siap Diambil')}
                          className="w-full px-2.5 py-1 bg-amber-500 hover:bg-amber-600 text-emerald-950 font-bold rounded-lg text-[11px]"
                        >
                          Tandai Siap Diambil
                        </button>
                      )}

                      {order.orderStatus === 'Siap Diambil' && (
                        <button
                          onClick={() => onUpdateOrderStatus(order.id, 'Selesai')}
                          className="w-full px-2.5 py-1 bg-gray-800 hover:bg-black text-white font-bold rounded-lg text-[11px]"
                        >
                          Selesai (Diambil)
                        </button>
                      )}

                      {order.orderStatus === 'Selesai' && (
                        <span className="text-emerald-700 font-bold flex items-center justify-center gap-1">
                          <CheckCircle2 className="w-4 h-4" /> Tuntas
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: KELOLA MENU & STOK */}
      {activeTab === 'stok' && (
        <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-sm space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-bold text-gray-900">
              Kelola Menu Kantin & Kuota Stok Real-Time
            </h3>
            <button
              onClick={() => setIsAddMenuOpen(true)}
              className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-md"
            >
              <Plus className="w-4 h-4" /> Tambah Menu Baru
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {menuItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-4 border border-emerald-100 shadow-sm space-y-3 flex flex-col justify-between"
              >
                <div className="flex items-start gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-xl object-cover"
                  />
                  <div>
                    <span className="text-[10px] font-bold uppercase text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
                      {item.category}
                    </span>
                    <h4 className="font-bold text-gray-900 text-sm leading-tight mt-0.5">
                      {item.name}
                    </h4>
                    <span className="font-extrabold text-xs text-emerald-900">
                      {formatRupiah(item.price)}
                    </span>
                  </div>
                </div>

                {/* Stock Controls */}
                <div className="bg-emerald-50/60 p-3 rounded-xl border border-emerald-100 space-y-2">
                  <div className="flex justify-between items-center text-xs font-bold">
                    <span>Kuota Stok Tersisa:</span>
                    <span className="text-emerald-900 text-sm">{item.stock} Porsi</span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onUpdateMenuStock(item.id, Math.max(0, item.stock - 1))}
                      className="flex-1 py-1 bg-white hover:bg-emerald-100 border text-xs font-bold rounded-lg text-gray-700"
                    >
                      -1
                    </button>
                    <button
                      onClick={() => onUpdateMenuStock(item.id, item.stock + 5)}
                      className="flex-1 py-1 bg-white hover:bg-emerald-100 border text-xs font-bold rounded-lg text-gray-700"
                    >
                      +5
                    </button>
                    <button
                      onClick={() => onUpdateMenuStock(item.id, item.stock + 10)}
                      className="flex-1 py-1 bg-white hover:bg-emerald-100 border text-xs font-bold rounded-lg text-gray-700"
                    >
                      +10
                    </button>
                    <button
                      onClick={() => onUpdateMenuStock(item.id, 0)}
                      className="py-1 px-2 bg-red-100 hover:bg-red-200 text-red-800 text-xs font-bold rounded-lg"
                    >
                      Set Habis
                    </button>
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-1 border-t border-gray-100">
                  <button
                    onClick={() => onDeleteMenuItem(item.id)}
                    className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg"
                    title="Hapus Menu"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: PENGATURAN & RESET DATA */}
      {activeTab === 'pengaturan' && (
        <div className="bg-white rounded-3xl p-6 border border-emerald-100 shadow-sm space-y-4 max-w-xl">
          <h3 className="text-lg font-bold text-gray-900">Pengaturan Sistem KantinPintar</h3>
          <p className="text-xs text-gray-600 leading-relaxed">
            Sistem ini menggunakan penyimpanan lokal browser untuk menyimpan kuota stok dan status pesanan. Anda dapat mereset data ke kondisi awal demo kapan saja.
          </p>

          <div className="pt-2">
            <button
              onClick={onResetData}
              className="px-5 py-3 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl flex items-center gap-2 shadow-md"
            >
              <RefreshCw className="w-4 h-4" /> Reset Semua Data Stok & Pesanan Ke Bawaan Demo
            </button>
          </div>
        </div>
      )}

      {/* Modal View Bukti Transfer Image */}
      {selectedProofUrl && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm p-4 flex items-center justify-center">
          <div className="bg-white rounded-3xl max-w-md w-full p-4 space-y-4">
            <div className="flex justify-between items-center border-b pb-2">
              <h4 className="font-bold text-sm text-gray-900">Foto Bukti Transfer Siswa</h4>
              <button
                onClick={() => setSelectedProofUrl(null)}
                className="p-1 font-bold text-gray-500 hover:text-black"
              >
                ✕
              </button>
            </div>
            <img
              src={selectedProofUrl}
              alt="Bukti Bayar"
              className="w-full rounded-2xl max-h-96 object-contain bg-gray-50"
            />
            <button
              onClick={() => setSelectedProofUrl(null)}
              className="w-full py-2 bg-emerald-800 text-white font-bold rounded-xl text-xs"
            >
              Tutup
            </button>
          </div>
        </div>
      )}

      {/* Modal Add Menu Item */}
      {isAddMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm p-4 flex items-center justify-center">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4">
            <div className="flex justify-between items-center border-b pb-3">
              <h4 className="font-extrabold text-base text-gray-900">Tambah Menu Kantin Baru</h4>
              <button
                onClick={() => setIsAddMenuOpen(false)}
                className="p-1 text-gray-400 hover:text-black"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateMenu} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-gray-700 mb-1">Nama Menu</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Mie Goreng Spesial Telur"
                  value={newMenuName}
                  onChange={(e) => setNewMenuName(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-gray-200"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Kategori</label>
                  <select
                    value={newMenuCategory}
                    onChange={(e) => setNewMenuCategory(e.target.value as any)}
                    className="w-full p-2.5 rounded-xl border border-gray-200"
                  >
                    <option value="makanan">Makanan</option>
                    <option value="minuman">Minuman</option>
                    <option value="cemilan">Cemilan</option>
                    <option value="paket">Paket Hemat</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Stand Kantin</label>
                  <input
                    type="text"
                    value={newMenuStand}
                    onChange={(e) => setNewMenuStand(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-gray-200"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-gray-700 mb-1">Harga (Rp)</label>
                  <input
                    type="number"
                    required
                    value={newMenuPrice}
                    onChange={(e) => setNewMenuPrice(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-gray-200"
                  />
                </div>

                <div>
                  <label className="block font-bold text-gray-700 mb-1">Kuota Stok Awal</label>
                  <input
                    type="number"
                    required
                    value={newMenuStock}
                    onChange={(e) => setNewMenuStock(Number(e.target.value))}
                    className="w-full p-2.5 rounded-xl border border-gray-200"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">URL Foto Unsplash/Gambar</label>
                <input
                  type="url"
                  placeholder="https://..."
                  value={newMenuImage}
                  onChange={(e) => setNewMenuImage(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-gray-200"
                />
              </div>

              <div>
                <label className="block font-bold text-gray-700 mb-1">Deskripsi Singkat</label>
                <textarea
                  rows={2}
                  placeholder="Penjelasan lezat tentang hidangan..."
                  value={newMenuDesc}
                  onChange={(e) => setNewMenuDesc(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-gray-200"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddMenuOpen(false)}
                  className="px-4 py-2 font-bold text-gray-500 hover:bg-gray-100 rounded-xl"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-emerald-700 text-white font-bold rounded-xl shadow-md"
                >
                  Simpan Menu
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
