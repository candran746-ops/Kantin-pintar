import React, { useEffect, useState } from 'react';
import { Order } from '../types';
import { formatRupiah } from '../utils/storage';
import { Printer, Download, CheckCircle2, ShieldCheck, X, Sparkles, MapPin, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import QRCode from 'qrcode';

interface DigitalReceiptModalProps {
  order: Order | null;
  onClose: () => void;
}

export const DigitalReceiptModal: React.FC<DigitalReceiptModalProps> = ({ order, onClose }) => {
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string>('');

  useEffect(() => {
    if (order && order.qrToken) {
      QRCode.toDataURL(order.qrToken, {
        width: 240,
        margin: 1,
        color: {
          dark: '#064e3b',
          light: '#ffffff'
        }
      })
        .then((url) => setQrCodeDataUrl(url))
        .catch((err) => console.error('Failed to generate QR code', err));
    }
  }, [order]);

  if (!order) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    if (!qrCodeDataUrl) return;
    const a = document.createElement('a');
    a.href = qrCodeDataUrl;
    a.download = `Struk_KantinPintar_${order.id}.png`;
    a.click();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm p-4 flex items-center justify-center">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-emerald-100 my-8 print:shadow-none print:m-0 print:border-none"
      >
        {/* Receipt Header Actions */}
        <div className="p-4 bg-emerald-950 text-white flex justify-between items-center print:hidden">
          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-300">
            <Sparkles className="w-4 h-4 fill-amber-300 text-amber-300" /> Struk Digital Interaktif Kantin
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-emerald-300 hover:text-white hover:bg-emerald-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Paper Receipt Body */}
        <div id="digital-receipt-printable" className="p-6 space-y-5 bg-white text-gray-900">
          {/* Canteen Header */}
          <div className="text-center space-y-1 pb-4 border-b border-dashed border-gray-300">
            <div className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-emerald-700 text-white font-bold mb-1 shadow-md">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h2 className="font-black text-xl text-emerald-950 uppercase tracking-wide">
              KANTIN PINTAR SMA 1
            </h2>
            <p className="text-[11px] text-gray-500">
              Sistem Pemesanan Pre-Order Kantin Sekolah Digital
            </p>
            <p className="text-[10px] text-emerald-700 font-mono pt-0.5">
              ID Pesanan: <span className="font-bold">{order.id}</span>
            </p>
          </div>

          {/* QR Code Block for Canteen Counter Collection */}
          <div className="bg-emerald-50/80 p-4 rounded-2xl border border-emerald-200 text-center space-y-2">
            <p className="text-xs font-extrabold text-emerald-950 uppercase tracking-wider">
              Tunjukkan QR Code Ini Saat Pengambilan
            </p>

            {qrCodeDataUrl ? (
              <img
                src={qrCodeDataUrl}
                alt="QR Code Pengambilan Makanan"
                className="w-44 h-44 mx-auto rounded-xl shadow-sm bg-white p-2 border border-emerald-300"
              />
            ) : (
              <div className="w-44 h-44 mx-auto bg-gray-100 animate-pulse rounded-xl"></div>
            )}

            <p className="text-xs font-mono font-bold text-emerald-800 tracking-widest">
              {order.qrToken}
            </p>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-emerald-900 font-semibold bg-emerald-100 py-1 px-3 rounded-full w-fit mx-auto">
              <MapPin className="w-3.5 h-3.5 text-emerald-700" /> {order.standName}
            </div>
          </div>

          {/* Student Info Grid */}
          <div className="bg-gray-50 p-3.5 rounded-2xl border border-gray-200 text-xs space-y-1.5">
            <div className="flex justify-between">
              <span className="text-gray-500">Nama Siswa:</span>
              <span className="font-bold text-gray-900">{order.studentName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Kelas & NIS:</span>
              <span className="font-bold text-gray-900">
                {order.studentClass} ({order.studentNis})
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Sesi Istirahat:</span>
              <span className="font-bold text-emerald-800 flex items-center gap-1">
                <Clock className="w-3 h-3 text-emerald-600" /> {order.breakTime}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Waktu Order:</span>
              <span className="font-medium text-gray-700">{order.createdAt}</span>
            </div>
          </div>

          {/* Ordered Menu Items Table */}
          <div className="space-y-2 text-xs">
            <h4 className="font-bold text-gray-800 uppercase tracking-wider text-[11px] border-b pb-1">
              Rincian Menu Yang Dipesan
            </h4>
            <div className="space-y-2 divide-y divide-gray-100">
              {order.items.map((item, idx) => (
                <div key={idx} className="pt-2 first:pt-0 flex justify-between items-start gap-2">
                  <div>
                    <div className="font-bold text-gray-900">
                      {item.menuName} <span className="text-emerald-700">x{item.quantity}</span>
                    </div>
                    {item.notes && (
                      <span className="text-[10px] text-amber-700 italic block">
                        Catatan: {item.notes}
                      </span>
                    )}
                  </div>
                  <span className="font-bold text-gray-800 shrink-0">
                    {formatRupiah(item.subtotal)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Status Summary */}
          <div className="border-t border-dashed border-gray-300 pt-3 space-y-1.5 text-xs">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>{formatRupiah(order.totalAmount)}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-emerald-600 font-semibold">
                <span>Diskon Promo</span>
                <span>-{formatRupiah(order.discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-sm font-black text-emerald-950 pt-1 border-t border-gray-200">
              <span>TOTAL PEMBAYARAN</span>
              <span className="text-emerald-800">{formatRupiah(order.finalAmount)}</span>
            </div>

            <div className="pt-2 flex items-center justify-between">
              <span className="text-gray-500">Metode Bayar:</span>
              <span className="font-bold text-gray-800">{order.paymentMethod}</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-gray-500">Status Pembayaran:</span>
              <span
                className={`font-black text-xs px-2.5 py-0.5 rounded-full ${
                  order.paymentStatus === 'Lunas'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {order.paymentStatus}
              </span>
            </div>
          </div>

          {/* Footer Note */}
          <div className="text-center text-[10px] text-gray-400 pt-2 border-t border-gray-100">
            Terima kasih telah memesan via KantinPintar! <br />
            Semoga harimu menyenangkan & selamat menikmati makanan.
          </div>
        </div>

        {/* Action Buttons */}
        <div className="p-4 bg-gray-50 border-t border-gray-200 flex items-center justify-between gap-2 print:hidden">
          <button
            onClick={handleDownload}
            className="flex-1 bg-white hover:bg-gray-100 border border-gray-300 text-gray-800 font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-sm"
          >
            <Download className="w-4 h-4 text-emerald-700" />
            <span>Simpan QR</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex-1 bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-md"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak Struk</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};
