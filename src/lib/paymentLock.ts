import type { AxiosError } from 'axios';

export const PAYMENT_LOCK_MESSAGE_KEY = 'scos_lock_message';
export const PAYMENT_LOCK_ROUTE = '/pelunasan';

export const DEFAULT_LOCK_MESSAGE =
  'Akses aplikasi ini sedang dinonaktifkan sementara. Silakan hubungi developer untuk informasi lebih lanjut.';

/**
 * Backend mengembalikan { code: 'PAYMENT_LOCKED', message } (HTTP 423) untuk SEMUA
 * endpoint ketika aplikasi dikunci — termasuk /auth/login, /auth/refresh-token, dst.
 * Dicek di SATU tempat (axios interceptor) supaya berlaku di mana pun pemicunya.
 */
export function isPaymentLockedError(error: AxiosError): boolean {
  const data = error.response?.data as { code?: string } | undefined;
  return error.response?.status === 423 || data?.code === 'PAYMENT_LOCKED';
}

/**
 * Kalau error ini adalah kunci pembayaran: simpan pesannya lalu redirect penuh ke
 * halaman pemberitahuan (apa pun halaman/role saat ini), dan beri tahu pemanggil
 * untuk berhenti memproses response ini lebih lanjut.
 * Mengembalikan true kalau sudah ditangani (redirect sedang berjalan).
 */
export function handlePaymentLockResponse(error: AxiosError): boolean {
  if (!isPaymentLockedError(error)) return false;

  const data = error.response?.data as { message?: string } | undefined;
  try {
    sessionStorage.setItem(PAYMENT_LOCK_MESSAGE_KEY, data?.message ?? DEFAULT_LOCK_MESSAGE);
  } catch {
    // sessionStorage tidak tersedia (mis. mode privat ketat) — halaman tetap pakai pesan default.
  }

  if (window.location.pathname !== PAYMENT_LOCK_ROUTE) {
    window.location.href = PAYMENT_LOCK_ROUTE;
  }
  return true;
}
