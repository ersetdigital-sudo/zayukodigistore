import { supabaseAdmin, describeDbError } from './supabase';

/**
 * Pemeriksaan konfigurasi untuk panel admin.
 *
 * Tujuannya satu: kalau Vercel/hosting belum diisi lengkap, admin melihat
 * variabel APA yang kurang, bukan layar "Application error" tanpa petunjuk.
 * Yang ditampilkan hanya NAMA variabel dan pesan database, tidak pernah nilainya.
 */

export type ConfigProblem = {
  kind: 'env' | 'database';
  title: string;
  detail: string;
  missing: string[];
};

/** Variabel yang wajib ada supaya panel admin bisa membaca database. */
const REQUIRED_FOR_PANEL = [
  'NEXT_PUBLIC_SUPABASE_URL',
  'SUPABASE_SERVICE_ROLE_KEY',
  'ADMIN_SESSION_SECRET',
  'ADMIN_PASSWORD'
] as const;

export function missingEnvNames(): string[] {
  return REQUIRED_FOR_PANEL.filter((name) => !(process.env[name] ?? '').trim());
}

export async function diagnoseConfig(): Promise<ConfigProblem | null> {
  const missing = missingEnvNames();
  if (missing.length > 0) {
    return {
      kind: 'env',
      title: 'Database belum tersambung',
      detail:
        'Ada environment variable yang belum diisi di hosting. Tambahkan di Vercel → Settings → Environment Variables (centang Production dan Preview), lalu Redeploy.',
      missing
    };
  }

  try {
    const { error } = await supabaseAdmin().from('transactions').select('id', { head: true, count: 'exact' }).limit(1);
    if (error) {
      return {
        kind: 'database',
        title: 'Koneksi database bermasalah',
        detail: describeDbError(error),
        missing: []
      };
    }
  } catch (err) {
    return {
      kind: 'database',
      title: 'Koneksi database bermasalah',
      detail: err instanceof Error ? err.message : 'Tidak bisa menghubungi database.',
      missing: []
    };
  }

  return null;
}
