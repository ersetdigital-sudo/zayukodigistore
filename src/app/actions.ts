'use server';

import { describeDbError, supabaseAdmin } from '@/lib/supabase';
import { toDbPayload, toPublicRecord } from '@/lib/publicTransactions';
import { CATEGORIES_DATA } from '@/data/categoriesData';
import type { TransactionRow } from '@/lib/types';
import type { TransactionRecord } from '@/types/ppob';

/**
 * Server action untuk halaman publik (Cek Transaksi).
 *
 * Tabel `transactions` tertutup untuk anon key (RLS tanpa policy), jadi semua
 * baca/tulis dilakukan di server memakai service_role. Input dari browser
 * dibersihkan di `toDbPayload` sebelum menyentuh database.
 */

export interface PublicLookupResult {
  ok: boolean;
  message?: string;
  records: TransactionRecord[];
}

export interface PublicWriteResult {
  ok: boolean;
  message?: string;
}

/** Cari pesanan asli dari Supabase berdasarkan nomor transaksi atau nomor pelanggan. */
export async function lookupTransactionAction(rawQuery: string): Promise<PublicLookupResult> {
  const query = typeof rawQuery === 'string' ? rawQuery.trim() : '';
  if (!query) {
    return { ok: false, message: 'Masukkan nomor transaksi atau nomor pelanggan.', records: [] };
  }

  const safe = query.replace(/[%,()*]/g, '').slice(0, 60);
  if (!safe) {
    return { ok: false, message: 'Kata kunci pencarian tidak valid.', records: [] };
  }

  try {
    const { data, error } = await supabaseAdmin()
      .from('transactions')
      .select('*')
      .or(`id.eq.${safe},customer_id.ilike.%${safe}%`)
      .order('created_at', { ascending: false })
      .limit(20);

    if (error) return { ok: false, message: describeDbError(error), records: [] };
    return { ok: true, records: (data ?? []).map((row) => toPublicRecord(row as TransactionRow)) };
  } catch (error) {
    return { ok: false, message: describeDbError(error), records: [] };
  }
}

/** Batas wajar nominal tagihan variabel yang diketik pelanggan. */
const VARIABLE_MIN = 10_000;
const VARIABLE_MAX = 50_000_000;

/**
 * Simpan pesanan hasil checkout pelanggan supaya jadi data asli & bisa dikelola admin.
 *
 * Data dari browser TIDAK dipercaya: harga dihitung ulang dari tabel `products`
 * (atau harga Flash Sale aktif yang cocok), status dipaksa "processing", token/SN
 * tidak pernah diterima dari klien, dan pesanan yang sudah ada tidak bisa ditimpa.
 */
export async function savePublicTransactionAction(record: TransactionRecord): Promise<PublicWriteResult> {
  if (!record || typeof record.id !== 'string' || !record.id.trim()) {
    return { ok: false, message: 'Transaksi tidak valid.' };
  }

  const payload = toDbPayload(record);
  if (!payload.id) return { ok: false, message: 'ID transaksi kosong.' };
  if (!String(payload.customer_id)) return { ok: false, message: 'Nomor pelanggan wajib diisi.' };

  const categoryId = String(payload.category_id);
  const label = String(payload.product_label);
  const category = CATEGORIES_DATA.find((c) => c.id === categoryId);
  if (!category || !label) return { ok: false, message: 'Produk tidak dikenal.' };
  const adminFee = category.admin;

  try {
    const db = supabaseAdmin();
    const { data: rows, error: productError } = await db
      .from('products')
      .select('price, promo_price, is_variable')
      .eq('category_id', categoryId)
      .eq('label', label)
      .eq('status', 'active');
    if (productError) return { ok: false, message: describeDbError(productError) };
    if (!rows || rows.length === 0) return { ok: false, message: 'Produk tidak ditemukan di katalog.' };

    const variable = rows.some((row) => row.is_variable);
    let unitPrice: number;
    let total: number;

    if (variable) {
      // Tagihan variabel: nominal diketik pelanggan, dibatasi rentang wajar.
      unitPrice = Math.min(VARIABLE_MAX, Math.max(VARIABLE_MIN, Number(payload.unit_price) || 0));
      total = unitPrice + adminFee;
    } else {
      // Harga resmi: harga katalog, atau promo yang memang aktif untuk produk ini.
      const allowed = new Set<number>();
      rows.forEach((row) => {
        allowed.add(Number(row.price));
        if (row.promo_price != null) allowed.add(Number(row.promo_price));
      });
      const { data: flash } = await db
        .from('flash_sales')
        .select('promo_price')
        .eq('category_id', categoryId)
        .eq('status', 'active')
        .eq('target_label', label);
      (flash ?? []).forEach((row) => allowed.add(Number(row.promo_price)));

      const claimed = Number(payload.total);
      total = allowed.has(claimed) ? claimed : Number(rows[0].price);
      unitPrice = Math.max(0, total - adminFee);
    }

    const safe = {
      id: payload.id,
      customer_id: payload.customer_id,
      category_id: categoryId,
      product_label: label,
      status: 'processing',
      qty: 1,
      unit_price: unitPrice,
      admin_fee: adminFee,
      discount: 0,
      total,
      method: payload.method
    };

    // ignoreDuplicates: pesanan dengan ID yang sama tidak pernah ditimpa dari browser.
    const { error } = await db.from('transactions').upsert(safe, { onConflict: 'id', ignoreDuplicates: true });
    if (error) return { ok: false, message: describeDbError(error) };
  } catch (error) {
    return { ok: false, message: describeDbError(error) };
  }

  return { ok: true };
}

/**
 * Konfirmasi bayar dari sisi pelanggan: hanya boleh memindahkan pesanan dari
 * "pending" ke "processing". Status "success" / "failed" dan token/SN hanya
 * bisa diisi admin dari panel.
 */
export async function setPublicTransactionStatusAction(
  id: string,
  status: 'processing'
): Promise<PublicWriteResult> {
  const trxId = typeof id === 'string' ? id.trim() : '';
  if (!trxId) return { ok: false, message: 'ID transaksi kosong.' };
  if (status !== 'processing') return { ok: false, message: 'Status tidak diizinkan.' };

  try {
    const { error } = await supabaseAdmin()
      .from('transactions')
      .update({ status: 'processing' })
      .eq('id', trxId)
      .eq('status', 'pending');
    if (error) return { ok: false, message: describeDbError(error) };
  } catch (error) {
    return { ok: false, message: describeDbError(error) };
  }

  return { ok: true };
}
