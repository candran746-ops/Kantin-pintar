export type MenuCategory = 'makanan' | 'minuman' | 'cemilan' | 'paket';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  stock: number;
  maxQuota: number;
  description: string;
  image: string;
  isHalal: boolean;
  prepTime: string;
  tags: string[];
  rating: number;
  standName: string;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  notes?: string;
}

export type BreakTime = 'Istirahat 1 (09.30 - 10.00)' | 'Istirahat 2 (12.15 - 12.45)';

export type PaymentMethod = 'QRIS' | 'Transfer Bank' | 'Tunai di Kantin';

export type PaymentStatus = 'Belum Bayar' | 'Menunggu Validasi' | 'Lunas';

export type OrderStatus = 'Menunggu Konfirmasi' | 'Diproses' | 'Siap Diambil' | 'Selesai' | 'Dibatalkan';

export interface OrderItemSummary {
  menuId: string;
  menuName: string;
  price: number;
  quantity: number;
  subtotal: number;
  notes?: string;
}

export interface Order {
  id: string;
  studentName: string;
  studentClass: string;
  studentNis: string;
  studentPhone: string;
  breakTime: BreakTime;
  items: OrderItemSummary[];
  totalAmount: number;
  discount: number;
  finalAmount: number;
  paymentMethod: PaymentMethod;
  paymentProofUrl?: string;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  createdAt: string;
  qrToken: string;
  standName: string;
  adminNotes?: string;
}

export interface PortionRecap {
  menuId: string;
  menuName: string;
  category: MenuCategory;
  totalPortions: number;
  break1Portions: number;
  break2Portions: number;
  totalRevenue: number;
}
