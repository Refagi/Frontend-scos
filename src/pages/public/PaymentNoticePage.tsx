import { useState } from 'react';
import { ShieldAlert } from 'lucide-react';
import { DEFAULT_LOCK_MESSAGE, PAYMENT_LOCK_MESSAGE_KEY } from '@/lib/paymentLock';

function readStoredMessage(): string {
  try {
    return sessionStorage.getItem(PAYMENT_LOCK_MESSAGE_KEY) || DEFAULT_LOCK_MESSAGE;
  } catch {
    return DEFAULT_LOCK_MESSAGE;
  }
}

/**
 * Halaman publik, di luar ProtectedRoute/DashboardLayout — supaya bisa dibuka
 * walau pembeli sama sekali belum login (login pun ikut diblokir server saat terkunci).
 * Pesan diambil dari sessionStorage (ditinggalkan oleh axios interceptor) karena saat
 * halaman ini tampil, SEMUA panggilan API memang sedang ditolak server.
 */
export function PaymentNoticePage() {
  const [message] = useState(readStoredMessage);

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-50 dark:bg-surface-900 p-4">
      <div className="max-w-md w-full bg-white dark:bg-surface-800 rounded-2xl shadow-sm p-6 text-center">
        <div className="w-14 h-14 rounded-2xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center mx-auto mb-4">
          <ShieldAlert className="w-7 h-7 text-amber-600 dark:text-amber-400" />
        </div>
        <h1 className="font-bold text-lg text-surface-900 dark:text-white mb-2">
          Akses Aplikasi Dinonaktifkan Sementara
        </h1>
        <p className="text-sm text-surface-500 dark:text-surface-400 leading-relaxed">
          {message}
        </p>
      </div>
    </div>
  );
}
