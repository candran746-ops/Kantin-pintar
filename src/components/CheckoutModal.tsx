import React, { useState } from 'react';
import { CartItem, BreakTime, PaymentMethod, Order } from '../types';
import { formatRupiah } from '../utils/storage';
import { VOUCHERS } from '../data/mockData';
import { 
  CheckCircle2, AlertTriangle, Upload, QrCode, CreditCard, 
  Banknote, X, ShieldCheck, Ticket, User, School, Phone, Clock
} from 'lucide-react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onOrderComplete: (order: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cart,
  onOrderComplete
}) => {
  if (!isOpen) return null;

  // Student Input State
  const [studentName, setStudentName] = useState('');
  const [studentClass, setStudentClass] = useState('XII IPA 1');
  const [studentNis, setStudentNis] = useState('');
  const [studentPhone, setStudentPhone] = useState('');
  const [breakTime, setBreakTime] = useState<BreakTime>('Istirahat 1 (09.30 - 10.00)');

  // Promo / Voucher State
  const [voucherCode, setVoucherCode] = useState('');
  const [appliedVoucher, setAppliedVoucher] = useState<{ code: string; discountAmount: number } | null>(null);
  const [voucherError, setVoucherError] = useState('');

  // Payment State
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('QRIS');
  const [paymentProofUrl, setPaymentProofUrl] = useState<string>('');
  const [paymentProofName, setPaymentProofName] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const subtotal = cart.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0);
  const discountAmount = appliedVoucher ? appliedVoucher.discountAmount : 0;
  const finalAmount = Math.max(0, subtotal - discountAmount);

  // Apply Voucher Handler
  const handleApplyVoucher = () => {
    setVoucherError('');
    const codeKey = voucherCode.trim().toUpperCase();
    const voucher = VOUCHERS[codeKey];

    if (!voucher) {
      setVoucherError('Kode voucher tidak valid.');
      return;
    }

    if (subtotal < voucher.minSpend) {
      setVoucherError(`Minimal belanja ${formatRupiah(voucher.minSpend)} untuk voucher ini.`);
      return;
    }

    let calculatedDiscount = 0;
    if (voucher.type === 'percent') {
      calculatedDiscount = (subtotal * voucher.value) / 100;
    } else {
      calculatedDiscount = voucher.value;
    }

    setAppliedVoucher({ code: voucher.code, discountAmount: calculatedDiscount });
  };

  // Image File Upload Handler
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPaymentProofName(file.name);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPaymentProofUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // 1-Click Demo Receipt Generator
  const handleGenerateDemoProof = () => {
    // Generate a sleek placeholder canvas receipt
    const canvas = document.createElement('canvas');
    canvas.width = 400;
    canvas.height = 250;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#f0fdf4';
      ctx.fillRect(0, 0, 400, 250);
      ctx.fillStyle = '#065f46';
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText('M-BANKING / E-WALLET BUKTI BAYAR', 30, 40);
      ctx.font = '14px sans-serif';
      ctx.fillStyle = '#1e293b';
      ctx.fillText(`Penerima: KANTIN SMA 1 SEHAT`, 30, 80);
      ctx.fillText(`Nominal: ${formatRupiah(finalAmount)}`, 30, 110);
      ctx.fillText(`Status: BERHASIL / LUNAS`, 30, 140);
      ctx.fillText(`Tanggal: ${new Date().toLocaleString('id-ID')}`, 30, 170);
      ctx.fillStyle = '#10b981';
      ctx.fillRect(30, 190, 340, 30);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText('VERIFIED KANTINPINTAR OFFICIAL', 100, 210);
    }
    const demoUrl = canvas.toDataURL('image/png');
    setPaymentProofUrl(demoUrl);
    setPaymentProofName('Bukti_Transfer_Otomatis_Siswa.png');
  };

  // Main Submit Handler (Executes Algorithm IPO)
  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    // Input Validations
    if (!studentName.trim()) {
      setErrorMessage('Mohon isi Nama Lengkap Siswa.');
      return;
    }
    if (!studentNis.trim()) {
      setErrorMessage('Mohon isi Nomor Induk Siswa (NIS).');
      return;
    }

    // Branching Logic: Percabangan Cek Ketersediaan Stok Real-Time
    for (const item of cart) {
      if (item.quantity > item.menuItem.stock) {
        setErrorMessage(
          `Stok menu "${item.menuItem.name}" tidak mencukupi (Tersisa: ${item.menuItem.stock} porsi). Mohon sesuaikan keranjang.`
        );
        return;
      }
    }

    // Validation for payment proof if non-cash
    if (paymentMethod !== 'Tunai di Kantin' && !paymentProofUrl) {
      setErrorMessage('Mohon unggah bukti transfer/bayar atau gunakan tombol generasi bukti otomatis.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const orderId = `KP-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(
        100 + Math.random() * 900
      )}`;
      const qrToken = `KP-QR-${orderId.slice(-7)}-${studentName.toUpperCase().replace(/\s+/g, '')}`;

      const newOrder: Order = {
        id: orderId,
        studentName,
        studentClass,
        studentNis,
        studentPhone: studentPhone || '081234567890',
        breakTime,
        items: cart.map((c) => ({
          menuId: c.menuItem.id,
          menuName: c.menuItem.name,
          price: c.menuItem.price,
          quantity: c.quantity,
          subtotal: c.menuItem.price * c.quantity
        })),
        totalAmount: subtotal,
        discount: discountAmount,
        finalAmount,
        paymentMethod,
        paymentProofUrl: paymentMethod === 'Tunai di Kantin' ? undefined : paymentProofUrl,
        paymentStatus: paymentMethod === 'Tunai di Kantin' ? 'Belum Bayar' : 'Lunas',
        orderStatus: 'Menunggu Konfirmasi',
        createdAt: new Date().toLocaleString('id-ID', {
          dateStyle: 'medium',
          timeStyle: 'short'
        }),
        qrToken,
        standName: cart[0]?.menuItem.standName || 'Stand Kantin Utama'
      };

      // Trigger Celebration Confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        // ignore
      }

      setIsSubmitting(false);
      onOrderComplete(newOrder);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm p-4 flex items-center justify-center">
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl border border-emerald-100 my-8"
      >
        {/* Modal Header */}
        <div className="bg-emerald-900 text-white p-6 flex justify-between items-center">
          <div>
            <div className="flex items-center gap-2 text-amber-300 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" /> Algoritma IPO Pemesanan Kantin
            </div>
            <h2 className="text-xl font-bold mt-0.5">Form Pre-Order & Pembayaran</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-emerald-800 hover:bg-emerald-700 text-emerald-200 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmitOrder} className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          {errorMessage && (
            <div className="p-4 bg-red-50 border border-red-200 rounded-2xl flex items-start gap-3 text-red-700 text-xs font-semibold">
              <AlertTriangle className="w-5 h-5 text-red-500 shrink-0" />
              <div>{errorMessage}</div>
            </div>
          )}

          {/* Section 1: Input Data Siswa (IPO Input) */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 border-b pb-2 border-gray-100">
              <User className="w-4 h-4 text-emerald-600" /> 1. Data Siswa Pemesan (Input Data)
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-gray-700 font-bold mb-1">
                  Nama Lengkap Siswa <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Ahmad Budi"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 bg-gray-50/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">Kelas / Jurusan</label>
                <div className="relative">
                  <School className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <select
                    value={studentClass}
                    onChange={(e) => setStudentClass(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 bg-gray-50/50"
                  >
                    <option value="X IPA 1">X IPA 1</option>
                    <option value="X IPA 2">X IPA 2</option>
                    <option value="X IPS 1">X IPS 1</option>
                    <option value="XI IPA 1">XI IPA 1</option>
                    <option value="XI IPS 2">XI IPS 2</option>
                    <option value="XII IPA 1">XII IPA 1</option>
                    <option value="XII IPS 1">XII IPS 1</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">
                  NIS (Nomor Induk Siswa) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: 202410982"
                  value={studentNis}
                  onChange={(e) => setStudentNis(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 bg-gray-50/50"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-1">No. WhatsApp / HP</label>
                <div className="relative">
                  <Phone className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Contoh: 081234567890"
                    value={studentPhone}
                    onChange={(e) => setStudentPhone(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 bg-gray-50/50"
                  />
                </div>
              </div>
            </div>

            {/* Break Time Selector */}
            <div>
              <label className="block text-gray-700 font-bold mb-1.5 text-xs flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-emerald-600" /> Pilihan Waktu Pengambilan Makanan
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                {(
                  [
                    'Istirahat 1 (09.30 - 10.00)',
                    'Istirahat 2 (12.15 - 12.45)'
                  ] as BreakTime[]
                ).map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setBreakTime(time)}
                    className={`p-3 rounded-xl border text-left font-bold transition-all ${
                      breakTime === time
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-950 shadow-sm'
                        : 'border-gray-200 hover:border-gray-300 text-gray-600'
                    }`}
                  >
                    <div>{time}</div>
                    <span className="text-[10px] text-gray-500 font-normal">
                      Siap hangat saat bel jam istirahat berbunyi
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Section 2: Order Items & Voucher (IPO Process) */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 border-b pb-2 border-gray-100">
              <Ticket className="w-4 h-4 text-emerald-600" /> 2. Perhitungan Total & Voucher
            </h3>

            {/* Voucher input */}
            <div className="bg-emerald-50/50 p-3.5 rounded-2xl border border-emerald-100 space-y-2">
              <label className="block text-xs font-bold text-emerald-900">
                Punya Kode Voucher Kantin? (Coba: KANTINSEHAT / SISWABARU)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Masukkan Kode Voucher"
                  value={voucherCode}
                  onChange={(e) => setVoucherCode(e.target.value)}
                  className="flex-1 px-3 py-2 text-xs uppercase rounded-xl border border-emerald-200 bg-white font-bold"
                />
                <button
                  type="button"
                  onClick={handleApplyVoucher}
                  className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold"
                >
                  Gunakan
                </button>
              </div>
              {voucherError && <p className="text-[11px] text-red-600 font-semibold">{voucherError}</p>}
              {appliedVoucher && (
                <div className="flex items-center justify-between text-xs font-bold text-emerald-700 bg-emerald-100 p-2 rounded-lg">
                  <span>Voucher Diskon ({appliedVoucher.code}) Applied!</span>
                  <span>-{formatRupiah(appliedVoucher.discountAmount)}</span>
                </div>
              )}
            </div>

            {/* Ringkasan Biaya */}
            <div className="bg-gray-50 p-4 rounded-2xl space-y-2 text-xs">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal ({cart.reduce((a, b) => a + b.quantity, 0)} Porsi)</span>
                <span className="font-bold">{formatRupiah(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 font-semibold">
                  <span>Potongan Voucher Diskon</span>
                  <span>-{formatRupiah(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-gray-600">
                <span>Biaya Admin & Layanan Kantin</span>
                <span className="font-bold text-emerald-600">Rp 0 (GRATIS)</span>
              </div>
              <div className="flex justify-between text-sm font-extrabold text-emerald-950 pt-2 border-t border-gray-200">
                <span>TOTAL AKHIR PEMBAYARAN</span>
                <span className="text-emerald-800 text-base">{formatRupiah(finalAmount)}</span>
              </div>
            </div>
          </div>

          {/* Section 3: Pembayaran & Unggah Bukti Transfer */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 border-b pb-2 border-gray-100">
              <CreditCard className="w-4 h-4 text-emerald-600" /> 3. Metode Pembayaran & Bukti Transfer
            </h3>

            <div className="grid grid-cols-3 gap-2 text-xs">
              {[
                { id: 'QRIS', label: 'QRIS Instant', icon: QrCode },
                { id: 'Transfer Bank', label: 'Transfer Bank', icon: CreditCard },
                { id: 'Tunai di Kantin', label: 'Bayar Tunai', icon: Banknote }
              ].map((m) => {
                const IconComp = m.icon;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setPaymentMethod(m.id as PaymentMethod)}
                    className={`p-3 rounded-xl border font-bold flex flex-col items-center gap-1 transition-all ${
                      paymentMethod === m.id
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-950 shadow-sm'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    <IconComp className="w-5 h-5 text-emerald-700" />
                    <span>{m.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Payment instructions */}
            {paymentMethod === 'QRIS' && (
              <div className="p-4 bg-emerald-50/70 rounded-2xl border border-emerald-200 text-xs text-center space-y-3">
                <p className="font-bold text-emerald-900">
                  Scan QRIS KantinPintar dengan GoPay / OVO / Dana / ShopeePay / Mobile Banking
                </p>
                <div className="w-44 h-44 mx-auto bg-white p-2 rounded-2xl shadow-md border flex items-center justify-center">
                  {/* Generated QRIS Canvas */}
                  <img
                    src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=00020101021126580016ID.KANTIN.PINTAR01189360091800000000015204581253033605802ID5918KANTIN_SMA1_SEHAT6007JAKARTA61051234562070703A01"
                    alt="QRIS Kantin Sekolah"
                    className="w-full h-full object-contain"
                  />
                </div>
                <p className="text-[11px] text-gray-600 font-semibold">
                  NPSN Kantin: <span className="font-mono text-emerald-800">KP-SMA1-998822</span>
                </p>
              </div>
            )}

            {paymentMethod === 'Transfer Bank' && (
              <div className="p-4 bg-emerald-50/70 rounded-2xl border border-emerald-200 text-xs space-y-2">
                <p className="font-bold text-emerald-900">Transfer Ke Rekening Kantin Sekolah:</p>
                <div className="bg-white p-3 rounded-xl border border-emerald-200 space-y-1">
                  <div className="flex justify-between font-bold text-gray-800">
                    <span>Bank BRI Kantin Sekolah</span>
                    <span className="text-emerald-700 font-mono">0329-01-008899-53-1</span>
                  </div>
                  <div className="flex justify-between font-bold text-gray-800">
                    <span>Bank BCA Kantin Sekolah</span>
                    <span className="text-emerald-700 font-mono">8830-1928-11</span>
                  </div>
                  <p className="text-[10px] text-gray-500 pt-1">
                    Atas Nama: <span className="font-bold text-gray-700">Koperasi Kantin SMA 1 Sehat</span>
                  </p>
                </div>
              </div>
            )}

            {paymentMethod === 'Tunai di Kantin' && (
              <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 text-xs space-y-1 text-amber-900">
                <p className="font-bold">Pembayaran Tunai Di Counter Kantin</p>
                <p>
                  Pesananmu akan tetap dimasak. Mohon siapkan uang pas sebesar{' '}
                  <span className="font-extrabold text-amber-950">{formatRupiah(finalAmount)}</span> saat pengambilan di bel istirahat.
                </p>
              </div>
            )}

            {/* File Upload Bukti Transfer */}
            {paymentMethod !== 'Tunai di Kantin' && (
              <div className="space-y-2">
                <label className="block text-xs font-bold text-gray-800">
                  Unggah Bukti Transfer / Resi Bayar <span className="text-red-500">*</span>
                </label>

                <div className="border-2 border-dashed border-emerald-300 bg-emerald-50/40 rounded-2xl p-4 text-center space-y-2 hover:bg-emerald-50 transition-colors">
                  {paymentProofUrl ? (
                    <div className="space-y-2">
                      <img
                        src={paymentProofUrl}
                        alt="Preview Bukti Transfer"
                        className="max-h-32 mx-auto rounded-xl shadow-md border border-emerald-200"
                      />
                      <div className="flex items-center justify-center gap-2 text-xs text-emerald-800 font-bold">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span>{paymentProofName || 'Bukti_Transfer_Terunggah.png'}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setPaymentProofUrl('');
                          setPaymentProofName('');
                        }}
                        className="text-[11px] text-red-600 hover:underline font-semibold"
                      >
                        Ganti Bukti Transfer
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Upload className="w-8 h-8 mx-auto text-emerald-600" />
                      <p className="text-xs text-gray-600 font-medium">
                        Klik untuk memilih foto resi transfer atau drag & drop file
                      </p>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileUpload}
                        className="hidden"
                        id="payment-proof-input"
                      />
                      <div className="flex justify-center gap-2 pt-1">
                        <label
                          htmlFor="payment-proof-input"
                          className="px-3.5 py-1.5 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold rounded-xl cursor-pointer"
                        >
                          Pilih File Foto
                        </label>
                        <button
                          type="button"
                          onClick={handleGenerateDemoProof}
                          className="px-3.5 py-1.5 bg-amber-500 hover:bg-amber-600 text-emerald-950 text-xs font-bold rounded-xl"
                        >
                          ⚡ Gunakan Bukti Demo Otomatis
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Submit Action */}
          <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 rounded-xl border border-gray-200 text-xs font-bold text-gray-600 hover:bg-gray-50"
            >
              Batal
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-emerald-700 hover:bg-emerald-800 text-white font-black py-3.5 rounded-xl shadow-lg shadow-emerald-700/30 flex items-center justify-center gap-2 text-sm transition-all active:scale-98"
            >
              {isSubmitting ? (
                <span>Memproses Pemesanan...</span>
              ) : (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Konfirmasi & Terbitkan Struk Digital</span>
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
