/**
 * Sumber kebenaran FAQ Pusat Bantuan.
 *
 * Dipakai untuk dua hal, sama seperti `categoriesData.ts` / `flashSaleData.ts`:
 *  1. data awal saat seed Supabase,
 *  2. cadangan kalau query database gagal atau belum punya FAQ terbit.
 *
 * Setelah di-seed, admin bisa mengelola FAQ ini dari /admin/pusat-bantuan.
 */

export interface FaqCategory {
  id: string;
  label: string;
}

/** Urutan pill filter di halaman publik /bantuan. */
export const FAQ_CATEGORIES: FaqCategory[] = [
  { id: 'token', label: 'Token PLN' },
  { id: 'pulsa', label: 'Pulsa & Data' },
  { id: 'pembayaran', label: 'Pembayaran' },
  { id: 'refund', label: 'Refund' },
  { id: 'riwayat', label: 'Riwayat' },
  { id: 'umum', label: 'Umum' }
];

export interface FaqEntry {
  category: string;
  question: string;
  answer: string;
}

export const FAQS_DATA: FaqEntry[] = [
  {
    category: 'pembayaran',
    question: 'Berapa lama transaksi diproses setelah pembayaran berhasil?',
    answer:
      'Pesanan diproses admin setelah pembayaranmu terverifikasi. Lamanya bergantung pada antrean dan penyedia layanan. Status terbaru bisa kamu cek kapan saja di menu Lacak Transaksi.'
  },
  {
    category: 'pulsa',
    question: 'Pulsa atau paket data belum masuk, apa yang harus dilakukan?',
    answer:
      'Pastikan nomor tujuan sudah benar dan masa aktif kartu masih berlaku. Tunggu beberapa menit setelah admin memproses pesanan, lalu cek kembali saldo atau kuota. Jika belum masuk, periksa status di menu Lacak Transaksi atau hubungi admin lewat WhatsApp dengan menyertakan nomor transaksi.'
  },
  {
    category: 'token',
    question: 'Token listrik PLN belum diterima setelah pembayaran, bagaimana?',
    answer:
      'Token PLN 20 digit diisi admin setelah pesanan selesai diproses, lalu tampil di rincian transaksi pada menu Lacak Transaksi. Jika status masih menunggu verifikasi atau diproses, tunggu sebentar atau hubungi admin lewat WhatsApp dengan nomor transaksi.'
  },
  {
    category: 'pembayaran',
    question: 'Saldo sudah terpotong, tetapi transaksi masih diproses. Apa yang harus dilakukan?',
    answer:
      'Pembayaran QRIS dicek manual oleh admin, jadi status bisa tetap "menunggu verifikasi" sampai admin memeriksa pembayaranmu. Tekan "Cek Status Sekarang" untuk memuat status terbaru, atau kirim bukti bayar ke admin lewat WhatsApp bersama nomor transaksi.'
  },
  {
    category: 'refund',
    question: 'Bagaimana jika transaksi gagal tetapi saldo sudah terpotong?',
    answer:
      'Jika transaksi dinyatakan gagal dan pembayaranmu sudah masuk, hubungi admin lewat WhatsApp dengan nomor transaksi dan bukti bayar. Admin akan memeriksanya dan mengembalikan dana sesuai hasil pemeriksaan.'
  },
  {
    category: 'riwayat',
    question: 'Bagaimana cara melihat kembali riwayat transaksi?',
    answer:
      'Buka menu "Lacak Transaksi", lalu masukkan Nomor Transaksi atau nomor HP/ID Pelanggan untuk melihat kembali rincian pembayaran, token atau SN (jika sudah diisi admin), dan mengunduh struk.'
  }
];
