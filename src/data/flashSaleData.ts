/**
 * ============================================================
 * FLASH SALE — DATA LAYER
 * ============================================================
 * Semua yang tampil di section Flash Sale diatur dari file ini.
 * Admin cukup mengubah jadwal sesi + daftar produk di bawah, tanpa
 * menyentuh komponennya.
 *
 * Catatan penting:
 * - `categoryId` HARUS sama dengan id di `categoriesData.ts` (pulsa, data,
 *   pln, pdam, bpjs, internet, emoney, multi). Untuk `emoney`, isi `provider`
 *   dengan nama grup/dompetnya (GoPay, OVO, DANA, ShopeePay, LinkAja, e-Toll)
 *   supaya nominal promo terpilih di grup yang benar.
 * - `targetLabel` opsional: kalau diisi, nominal dengan label persis itu
 *   akan langsung terpilih saat modal transaksi terbuka.
 * - Flash Sale hanya mengubah harga promo + tampilan. Alur transaksi,
 *   validasi nomor tujuan, metode bayar, dan checkout tetap memakai
 *   flow PPOB yang sudah ada.
 */

export interface FlashSaleSessionConfig {
  id: string;
  /** Format 'HH:MM' (24 jam) */
  startTime: string;
  /** Format 'HH:MM' (24 jam) */
  endTime: string;
}

export type FlashSaleSessionState = 'active' | 'upcoming' | 'expired';

export type FlashSaleProductState = 'active' | 'upcoming' | 'sold_out' | 'expired';

export interface FlashSaleProduct {
  id: string;
  sessionId: string;
  /** Nama produk yang tampil di card */
  name: string;
  /** Kategori / provider, mis. 'Semua Operator', 'Token Listrik' */
  provider: string;
  normalPrice: number;
  promoPrice: number;
  /** Opsional. Kalau kosong, dihitung otomatis dari normalPrice & promoPrice. */
  discountPercent?: number;
  /** Kuota promo (bukan stok fisik) */
  quota: number;
  /** Kuota promo yang sudah terpakai */
  sold: number;
  /** id kategori PPOB yang dipakai saat user klik "Beli Sekarang" */
  categoryId: string;
  /** Label nominal di katalog PPOB yang mau langsung dipilih */
  targetLabel?: string;
}

export interface ResolvedSession extends FlashSaleSessionConfig {
  startsAt: Date | null;
  endsAt: Date | null;
  state: FlashSaleSessionState;
  dayLabel: 'Hari ini' | 'Besok';
}

/* ============================================================
 * JADWAL SESI
 * ============================================================ */
export const FLASH_SALE_SESSIONS: FlashSaleSessionConfig[] = [
  { id: 'flash-11', startTime: '11:00', endTime: '13:00' },
  { id: 'flash-13', startTime: '13:00', endTime: '15:00' },
  { id: 'flash-15', startTime: '15:00', endTime: '17:00' }
];

/* ============================================================
 * PRODUK PROMO
 * ============================================================ */
/** Kosong: Flash Sale hanya tampil kalau admin membuat entri sungguhan di /admin/flash-sale. */
export const FLASH_SALE_PRODUCTS: FlashSaleProduct[] = [];

/* ============================================================
 * HELPERS
 * ============================================================ */

function atTime(base: Date, hhmm: string): Date {
  const [h, m] = hhmm.split(':').map(Number);
  const d = new Date(base);
  d.setHours(h, m, 0, 0);
  return d;
}

/**
 * Ubah jadwal sesi jadi sesi konkret untuk hari ini.
 * `now === null` dipakai saat render pertama (sebelum jam client tersedia)
 * supaya HTML server & client sama — mencegah hydration mismatch.
 */
export function resolveSessions(now: Date | null): ResolvedSession[] {
  if (!now) {
    return FLASH_SALE_SESSIONS.map((s) => ({
      ...s,
      startsAt: null,
      endsAt: null,
      state: 'upcoming' as const,
      dayLabel: 'Hari ini' as const
    }));
  }

  const build = (dayOffset: number, dayLabel: 'Hari ini' | 'Besok'): ResolvedSession[] => {
    const base = new Date(now);
    base.setDate(base.getDate() + dayOffset);
    return FLASH_SALE_SESSIONS.map((s) => {
      const startsAt = atTime(base, s.startTime);
      const endsAt = atTime(base, s.endTime);
      const state: FlashSaleSessionState =
        now.getTime() < startsAt.getTime()
          ? 'upcoming'
          : now.getTime() < endsAt.getTime()
          ? 'active'
          : 'expired';
      return { ...s, startsAt, endsAt, state, dayLabel };
    });
  };

  const today = build(0, 'Hari ini');
  // Kalau seluruh sesi hari ini sudah lewat, tampilkan jadwal besok.
  if (today.every((s) => s.state === 'expired')) return build(1, 'Besok');
  return today;
}

export function discountPercentOf(p: FlashSaleProduct): number {
  if (typeof p.discountPercent === 'number') return p.discountPercent;
  if (p.normalPrice <= 0) return 0;
  return Math.round(((p.normalPrice - p.promoPrice) / p.normalPrice) * 100);
}

export function productState(
  p: FlashSaleProduct,
  session: ResolvedSession | null
): FlashSaleProductState {
  if (!session) return 'upcoming';
  if (session.state === 'expired') return 'expired';
  // Kuota promo habis lebih relevan ditampilkan daripada status sesi.
  if (p.sold >= p.quota) return 'sold_out';
  if (session.state === 'upcoming') return 'upcoming';
  return 'active';
}

export function soldPercentOf(p: FlashSaleProduct): number {
  if (p.quota <= 0) return 0;
  return Math.min(100, Math.round((p.sold / p.quota) * 100));
}

export function productsOfSession(sessionId: string): FlashSaleProduct[] {
  return FLASH_SALE_PRODUCTS.filter((p) => p.sessionId === sessionId);
}
