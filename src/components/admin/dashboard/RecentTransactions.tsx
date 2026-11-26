'use client';

import { useMemo, useState } from 'react';
import { categoryMeta } from '@/lib/categories';
import { formatDateTime, formatNumber, formatRupiah } from '@/lib/format';
import { TransactionStatusPill } from '@/components/admin/ui';
import type { DashboardRecentTransaction } from '@/lib/types';

/** Tabel transaksi terbaru + toolbar pencarian dan tombol tambah. */
export default function RecentTransactions({ rows }: { rows: DashboardRecentTransaction[] }) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return rows;
    return rows.filter((row) =>
      [row.id, row.customer_name, row.customer_id, row.product_label]
        .join(' ')
        .toLowerCase()
        .includes(needle)
    );
  }, [rows, query]);

  return (
    <div className="rounded-2xl border border-[#dce8f0] bg-white shadow-[0_1px_2px_rgba(38,22,32,0.04)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e8f2fa] p-5 sm:p-6">
        <div>
          <h2 className="text-[17px] font-bold leading-tight tracking-[-0.01em] text-[#261620]">Transaksi Terbaru</h2>
          <p className="mt-1 text-[12.5px] text-[#75686f]">{rows.length} transaksi terakhir masuk</p>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <span className="material-symbols-outlined pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[17px] text-[#a39aa0]">
              search
            </span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Cari transaksi…"
              aria-label="Cari transaksi terbaru"
              className="h-9 w-44 rounded-lg bg-[#edf5fb] pl-9 pr-3 text-[12.5px] text-[#261620] outline-none transition placeholder:text-[#a39aa0] focus:bg-white focus:ring-2 focus:ring-[#FF5C34]/25 sm:w-56"
            />
          </div>
          <a
            href="/admin/transaksi/baru"
            title="Catat transaksi baru"
            aria-label="Catat transaksi baru"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#261620] text-white transition hover:bg-[#2d1c25]"
          >
            <span className="material-symbols-outlined text-[19px]">add</span>
          </a>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="px-6 py-12 text-center">
          <span className="material-symbols-outlined text-[34px] text-[#cdd9e2]">receipt_long</span>
          <p className="mt-2 text-[13px] font-semibold text-[#261620]">
            {rows.length === 0 ? 'Belum ada transaksi' : 'Tidak ada hasil'}
          </p>
          <p className="mt-1 text-[12px] text-[#75686f]">
            {rows.length === 0
              ? 'Transaksi yang tercatat di ledger akan muncul di sini.'
              : 'Coba kata kunci lain atau bersihkan pencarian.'}
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#e8f2fa] text-[11px] font-bold uppercase tracking-wide text-[#a39aa0]">
                <th className="px-5 py-3 sm:px-6">ID</th>
                <th className="px-4 py-3">Pelanggan</th>
                <th className="px-4 py-3">Produk</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Qty</th>
                <th className="px-4 py-3 text-right">Harga Satuan</th>
                <th className="px-4 py-3 text-right">Total</th>
                <th className="px-4 py-3 text-right sm:px-6">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => {
                const meta = categoryMeta(row.category_id);
                return (
                  <tr key={row.id} className="border-b border-[#f0f7fd] last:border-0 hover:bg-[#f6fbff]">
                    <td className="px-5 py-3.5 sm:px-6">
                      <p className="font-mono text-[12px] font-semibold text-[#261620]">{row.id}</p>
                      <p className="mt-0.5 text-[11px] text-[#a39aa0]">{formatDateTime(row.created_at)}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="text-[12.5px] font-semibold text-[#261620]">{row.customer_name}</p>
                      <p className="mt-0.5 font-mono text-[11px] text-[#a39aa0]">{row.customer_id}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <span
                          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
                          style={{ backgroundColor: meta.bg }}
                        >
                          <span className="material-symbols-outlined text-[15px]" style={{ color: meta.color }}>
                            {meta.icon}
                          </span>
                        </span>
                        <span className="text-[12.5px] text-[#261620]">{row.product_label}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <TransactionStatusPill status={row.status} />
                    </td>
                    <td className="px-4 py-3.5 text-right text-[12.5px] text-[#54474e]">{formatNumber(row.qty)}</td>
                    <td className="px-4 py-3.5 text-right text-[12.5px] text-[#54474e]">
                      {formatRupiah(row.unit_price)}
                    </td>
                    <td className="px-4 py-3.5 text-right text-[12.5px] font-bold text-[#261620]">
                      {formatRupiah(row.total)}
                    </td>
                    <td className="px-4 py-3.5 text-right sm:px-6">
                      <a
                        href={`/admin/transaksi?q=${encodeURIComponent(row.id)}`}
                        title="Lihat detail di daftar transaksi"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#75686f] transition hover:bg-[#edf5fb] hover:text-[#261620]"
                      >
                        <span className="material-symbols-outlined text-[18px]">open_in_new</span>
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex items-center justify-between border-t border-[#e8f2fa] px-5 py-3.5 sm:px-6">
        <p className="text-[11.5px] text-[#a39aa0]">
          {filtered.length === rows.length ? 'Menampilkan semua' : `Menampilkan ${filtered.length} dari ${rows.length}`}
        </p>
        <a href="/admin/transaksi" className="text-[12px] font-bold text-[#4f2d3d] hover:underline">
          Lihat semua transaksi →
        </a>
      </div>
    </div>
  );
}
