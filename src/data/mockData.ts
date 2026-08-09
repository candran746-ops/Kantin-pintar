import { MenuItem, Order } from '../types';

export const INITIAL_MENU_ITEMS: MenuItem[] = [
  {
    id: 'menu-1',
    name: 'Nasi Goreng Spesial Telur Ceplok',
    category: 'makanan',
    price: 13000,
    stock: 22,
    maxQuota: 30,
    description: 'Nasi goreng harum rempah kantin dengan telur ceplok setengah matang, kerupuk, dan irisan timun segar.',
    image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80',
    isHalal: true,
    prepTime: '10 min',
    tags: ['Terlaris', 'Favorit Siswa'],
    rating: 4.9,
    standName: 'Stand 01 - Mbak Tutik'
  },
  {
    id: 'menu-2',
    name: 'Ayam Geprek Sambal Korek + Nasi',
    category: 'makanan',
    price: 15000,
    stock: 18,
    maxQuota: 25,
    description: 'Ayam renyah krispi digeprek pedas mantap dengan sambal korek bawang segar & nasi hangat pulen.',
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=600&q=80',
    isHalal: true,
    prepTime: '12 min',
    tags: ['Pedas Mantap', 'Kenyang'],
    rating: 4.8,
    standName: 'Stand 02 - Mas Budi'
  },
  {
    id: 'menu-3',
    name: 'Soto Ayam Madura Khas Kantin',
    category: 'makanan',
    price: 12000,
    stock: 15,
    maxQuota: 20,
    description: 'Kuah soto gurih berempah dengan irisan ayam suwir, koya renyah, bihun, dan perasan jeruk nipis.',
    image: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&w=600&q=80',
    isHalal: true,
    prepTime: '8 min',
    tags: ['Segar Gurih', 'Hangat'],
    rating: 4.7,
    standName: 'Stand 01 - Mbak Tutik'
  },
  {
    id: 'menu-4',
    name: 'Es Teh Manis Jumbo Segar',
    category: 'minuman',
    price: 4000,
    stock: 45,
    maxQuota: 60,
    description: 'Es teh seduh asli daun teh melati pilihan, segar & manis pas penawar dahaga usai olahraga.',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80',
    isHalal: true,
    prepTime: '3 min',
    tags: ['Dingin Segar', 'Must Try'],
    rating: 5.0,
    standName: 'Stand 03 - Ibu Nanik'
  },
  {
    id: 'menu-5',
    name: 'Jus Alpukat Kocok Milk Chocolate',
    category: 'minuman',
    price: 8000,
    stock: 12,
    maxQuota: 20,
    description: 'Jus alpukat mentega segar dikocok lembut disiram kental manis cokelat premium.',
    image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=600&q=80',
    isHalal: true,
    prepTime: '5 min',
    tags: ['Kaya Nutrisi', 'Manis'],
    rating: 4.9,
    standName: 'Stand 03 - Ibu Nanik'
  },
  {
    id: 'menu-6',
    name: 'Dimsum Ayam Udang Premium (4 pcs)',
    category: 'cemilan',
    price: 10000,
    stock: 10,
    maxQuota: 15,
    description: 'Dimsum olahan daging ayam dan udang lembut gurih disajikan dengan saus merah pedas manis.',
    image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?auto=format&fit=crop&w=600&q=80',
    isHalal: true,
    prepTime: '7 min',
    tags: ['Cemilan Hits', 'Lembut'],
    rating: 4.8,
    standName: 'Stand 04 - Snack Corner'
  },
  {
    id: 'menu-7',
    name: 'Roti Bakar Cokelat Keju Melt',
    category: 'cemilan',
    price: 9000,
    stock: 14,
    maxQuota: 20,
    description: 'Roti tawar tebal dibakar mentega dengan isian cokelat meses melimpah dan parutan keju gurih.',
    image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=600&q=80',
    isHalal: true,
    prepTime: '8 min',
    tags: ['Manis Gurih', 'Lumer'],
    rating: 4.7,
    standName: 'Stand 04 - Snack Corner'
  },
  {
    id: 'menu-8',
    name: 'Paket Hemat 1: Nasi Ayam Geprek + Es Teh',
    category: 'paket',
    price: 17000,
    stock: 15,
    maxQuota: 25,
    description: 'Paket super hemat! Nasi + Ayam Geprek Sambal Korek lengkap dengan Es Teh Manis Jumbo.',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80',
    isHalal: true,
    prepTime: '12 min',
    tags: ['Paket Hemat', 'Paling Laris'],
    rating: 4.95,
    standName: 'Stand 02 - Mas Budi'
  },
  {
    id: 'menu-9',
    name: 'Paket Hemat 2: Nasi Goreng Spesial + Es Teh',
    category: 'paket',
    price: 15000,
    stock: 20,
    maxQuota: 30,
    description: 'Kombinasi klasik favorit sekolah! Nasi Goreng Spesial Telur + Es Teh Manis Dingin.',
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80',
    isHalal: true,
    prepTime: '10 min',
    tags: ['Paket Hemat', 'Rekomendasi'],
    rating: 4.9,
    standName: 'Stand 01 - Mbak Tutik'
  },
  {
    id: 'menu-10',
    name: 'Es Matcha Latte Susu Segar',
    category: 'minuman',
    price: 7000,
    stock: 8,
    maxQuota: 15,
    description: 'Matcha jepang racikan harum dikocok dengan susu segar dingin yang nikmat.',
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80',
    isHalal: true,
    prepTime: '4 min',
    tags: ['Kekinian', 'Dingin'],
    rating: 4.6,
    standName: 'Stand 03 - Ibu Nanik'
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'KP-20260809-001',
    studentName: 'Ahmad Faiz Pratama',
    studentClass: 'XII IPA 1',
    studentNis: '202410101',
    studentPhone: '081234567890',
    breakTime: 'Istirahat 1 (09.30 - 10.00)',
    items: [
      {
        menuId: 'menu-1',
        menuName: 'Nasi Goreng Spesial Telur Ceplok',
        price: 13000,
        quantity: 2,
        subtotal: 26000,
        notes: 'Telur matang sempurna, minta sambal dipisah'
      },
      {
        menuId: 'menu-4',
        menuName: 'Es Teh Manis Jumbo Segar',
        price: 4000,
        quantity: 2,
        subtotal: 8000
      }
    ],
    totalAmount: 34000,
    discount: 3000,
    finalAmount: 31000,
    paymentMethod: 'QRIS',
    paymentProofUrl: 'https://images.unsplash.com/photo-1556742049-0a670f4a45a1?auto=format&fit=crop&w=400&q=80',
    paymentStatus: 'Lunas',
    orderStatus: 'Diproses',
    createdAt: '2026-08-09 07:15',
    qrToken: 'KP-QR-901-FAIZ',
    standName: 'Stand 01 - Mbak Tutik',
    adminNotes: 'Akan diambil di meja depan kantin'
  },
  {
    id: 'KP-20260809-002',
    studentName: 'Siti Nurhaliza',
    studentClass: 'XI IPS 2',
    studentNis: '202520302',
    studentPhone: '085712349876',
    breakTime: 'Istirahat 1 (09.30 - 10.00)',
    items: [
      {
        menuId: 'menu-8',
        menuName: 'Paket Hemat 1: Nasi Ayam Geprek + Es Teh',
        price: 17000,
        quantity: 1,
        subtotal: 17000,
        notes: 'Ayam tidak terlalu pedas'
      },
      {
        menuId: 'menu-6',
        menuName: 'Dimsum Ayam Udang Premium (4 pcs)',
        price: 10000,
        quantity: 1,
        subtotal: 10000
      }
    ],
    totalAmount: 27000,
    discount: 0,
    finalAmount: 27000,
    paymentMethod: 'Transfer Bank',
    paymentProofUrl: 'https://images.unsplash.com/photo-1556742049-0a670f4a45a1?auto=format&fit=crop&w=400&q=80',
    paymentStatus: 'Lunas',
    orderStatus: 'Siap Diambil',
    createdAt: '2026-08-09 07:45',
    qrToken: 'KP-QR-902-SITI',
    standName: 'Stand 02 - Mas Budi'
  },
  {
    id: 'KP-20260809-003',
    studentName: 'Rian Hidayat',
    studentClass: 'X MIPA 3',
    studentNis: '202630405',
    studentPhone: '089611223344',
    breakTime: 'Istirahat 2 (12.15 - 12.45)',
    items: [
      {
        menuId: 'menu-2',
        menuName: 'Ayam Geprek Sambal Korek + Nasi',
        price: 15000,
        quantity: 2,
        subtotal: 30000
      },
      {
        menuId: 'menu-5',
        menuName: 'Jus Alpukat Kocok Milk Chocolate',
        price: 8000,
        quantity: 2,
        subtotal: 16000
      }
    ],
    totalAmount: 46000,
    discount: 4600,
    finalAmount: 41400,
    paymentMethod: 'QRIS',
    paymentProofUrl: 'https://images.unsplash.com/photo-1556742049-0a670f4a45a1?auto=format&fit=crop&w=400&q=80',
    paymentStatus: 'Menunggu Validasi',
    orderStatus: 'Menunggu Konfirmasi',
    createdAt: '2026-08-09 08:20',
    qrToken: 'KP-QR-903-RIAN',
    standName: 'Stand 02 - Mas Budi'
  }
];

export const VOUCHERS: Record<string, { code: string; type: 'percent' | 'fixed'; value: number; minSpend: number; description: string }> = {
  'KANTINSEHAT': {
    code: 'KANTINSEHAT',
    type: 'percent',
    value: 10,
    minSpend: 20000,
    description: 'Diskon 10% untuk pemesanan minimal Rp 20.000'
  },
  'SISWABARU': {
    code: 'SISWABARU',
    type: 'fixed',
    value: 3000,
    minSpend: 15000,
    description: 'Potongan Rp 3.000 untuk minimal belanja Rp 15.000'
  },
  'PREORDER': {
    code: 'PREORDER',
    type: 'percent',
    value: 15,
    minSpend: 30000,
    description: 'Diskon 15% spesial Pre-Order Istirahat'
  }
};
