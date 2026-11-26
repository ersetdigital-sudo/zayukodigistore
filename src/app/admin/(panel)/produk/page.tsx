import type { Metadata } from 'next';
import DeleteButton from '@/components/admin/DeleteButton';
import { Alert, ContentStatusPill, LinkButton, PageHeader } from '@/components/admin/ui';
import { deleteProductAction } from '@/app/admin/(panel)/actions';
import { categoryMeta, CATEGORY_ORDER } from '@/lib/categories';
import { formatNumber, formatRupiah } from '@/lib/format';
import { listProducts } from '@/lib/queries';
import type { ContentStatus, ProductRow } from '@/lib/types';

export const metadata: Metadata = {
  title: 'Produk — Panel Admin Zayukodigistore',
  robots: { index: false, follow: false }
};

export const dynamic = 'force-dynamic';

export default async function ProductsPage({
  searchParams
}: {
  searchParams: Promise<{ q?: string; status?: string }>;
}) {
  const { q = '', status = 'all' } = await searchParams;
  const needle = q.trim().toLowerCase();

  let rows: ProductRow[] = [];
  let loadError: string | null = null;
  try {
    rows = await listProducts();
  } catch (error) {
    rows = [];
    loadError = error instanceof Error ? error.message : 'Gagal memuat produk.';
  }

  const filtered = rows.filter((row) => {
    if (status !== 'all' && row.status !== status) return false;
    if (!needle) return true;
    return [row.label, row.group_name, row.description, row.category_id].join(' ').toLowerCase().includes(needle);
  });

  const counts = {
    all: rows.length,
    active: rows.filter((row) => row.status === 'active').length,
    draft: rows.filter((row) => row.status === 'draft').length,
    archived: rows.filter((row) => row.status === 'archived').length
  };

  return (
    <div className="mx-auto max-w-[1600px]">
      <PageHeader
        title="Produk"
        description="Seluruh nominal dan layanan PPOB yang ditawarkan di situs. Tambahkan gambar supaya tampil menarik di katalog."
        action={<LinkButton href="/admin/produk/baru">{<span className="material-symbols-outlined text-[17px]">add</span>} Tambah produk</LinkButton>}
      />

      {loadError && <div className="mb-5"><Alert tone="danger">{loadError}</Alert></div>}

      <div className="rounded-2xl border border-[#dce8f0] bg-white shadow-[0_1px_2px_rgba(38,22,32,0.04)]">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center gap-3 border-b border-[#e8f2fa] p-5 sm:p-6">
          <form method="get" className="relative flex-1 min-w-[220px]">
            <span className="material-symbols-outlined pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[18px] text-[#a39aa0]">
              search
            </span>
            <input
              type="search"
              name="q"
              defaultValue={q}
              placeholder="Cari nominal, grup, atau kategori…"
              aria-label="Cari produk"
              className="h-10 w-full rounded-lg border border-[#dce8f0] bg-white pl-10 pr-3 text-[13px] outline-none transition placeholder:text-[#a39aa0] focus:border-[#FF5C34] focus:ring-2 focus:ring-[#FF5C34]/20"
            />
          </form>

          <div className="flex items-center gap-1 rounded-lg bg-[#edf5fb] p-1">
            {(
              [
                ['all', `Semua ${counts.all}`],
                ['active', `Aktif ${counts.active}`],
                ['draft', `Draf ${counts.draft}`],
                ['archived', `Arsip ${counts.archived}`]
              ] as const
            ).map(([value, label]) => (
              <a
                key={value}
                href={value === 'all' ? '/admin/produk' : `/admin/produk?status=${value}`}
                className={`rounded-md px-3 py-1.5 text-[12px] font-semibold transition ${
                  status === value ? 'bg-white text-[#261620] shadow-sm' : 'text-[#75686f] hover:text-[#261620]'
                }`}
              >
                {label}
              </a>
            ))}
          </div>
        </div>

        {/* Tabel */}
        {filtered.length === 0 ? (
          <div className="px-6 py-14 text-center">
            <span className="material-symbols-outlined text-[38px] text-[#cdd9e2]">inventory_2</span>
            <p className="mt-3 text-[14px] font-semibold text-[#261620]">
              {rows.length === 0 ? 'Belum ada produk' : 'Tidak ada produk yang cocok'}
            </p>
            <p className="mt-1 text-[12.5px] text-[#75686f]">
              {rows.length === 0
                ? 'Tambahkan nominal pertama agar katalog di situs bisa tampil.'
                : 'Coba ubah kata kunci atau filter status.'}
            </p>
            {rows.length === 0 && (
              <div className="mt-5 flex justify-center">
                <LinkButton href="/admin/produk/baru">Tambah produk pertama</LinkButton>
              </div>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#e8f2fa] text-[11px] font-bold uppercase tracking-wide text-[#a39aa0]">
                  <th className="px-5 py-3 sm:px-6">Produk</th>
                  <th className="px-4 py-3">Kategori</th>
                  <th className="px-4 py-3">Grup</th>
                  <th className="px-4 py-3 text-right">Harga</th>
                  <th className="px-4 py-3 text-right">Promo</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right sm:px-6">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((row) => {
                  const meta = categoryMeta(row.category_id);
                  return (
                    <tr key={row.id} className="border-b border-[#f0f7fd] last:border-0 hover:bg-[#f6fbff]">
                      <td className="px-5 py-3.5 sm:px-6">
                        <div className="flex items-center gap-3">
                          {/* Ikon kategori, bukan gambar: produk tidak lagi punya gambar
                              (field unggahnya sudah dibuang dari form produk). */}
                          <span
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                            style={{ backgroundColor: meta.bg }}
                          >
                            <span className="material-symbols-outlined text-[19px]" style={{ color: meta.color }}>
                              {meta.icon}
                            </span>
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-[13px] font-semibold text-[#261620]">{row.label}</p>
                            <p className="truncate text-[11.5px] text-[#a39aa0]">{row.description}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className="inline-flex rounded-full px-2.5 py-1 text-[10.5px] font-bold"
                          style={{ backgroundColor: meta.bg, color: meta.color }}
                        >
                          {meta.short}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-[12.5px] text-[#54474e]">{row.group_name}</td>
                      <td className="px-4 py-3.5 text-right text-[13px] font-semibold text-[#261620]">
                        {row.is_variable ? (
                          <span className="text-[12px] font-medium text-[#a39aa0]">Beban tagihan</span>
                        ) : (
                          formatRupiah(row.price)
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-right text-[13px] font-semibold text-[#FF5C34]">
                        {row.promo_price !== null && row.promo_price > 0 ? formatRupiah(row.promo_price) : '—'}
                      </td>
                      <td className="px-4 py-3.5">
                        <ContentStatusPill status={row.status as ContentStatus} />
                      </td>
                      <td className="px-4 py-3.5 sm:px-6">
                        <div className="flex items-center justify-end gap-1">
                          <a
                            href={`/admin/produk/${row.id}`}
                            title={`Ubah ${row.label}`}
                            aria-label={`Ubah ${row.label}`}
                            className="flex h-8 w-8 items-center justify-center rounded-lg text-[#75686f] transition hover:bg-[#edf5fb] hover:text-[#261620]"
                          >
                            <span className="material-symbols-outlined text-[18px]">edit</span>
                          </a>
                          <DeleteButton action={deleteProductAction} id={row.id} name={row.label} />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e8f2fa] px-5 py-3.5 sm:px-6">
          <p className="text-[11.5px] text-[#a39aa0]">
            {formatNumber(filtered.length)} dari {formatNumber(rows.length)} produk • {CATEGORY_ORDER.length} kategori
          </p>
          <a href="/admin" className="text-[12px] font-bold text-[#4f2d3d] hover:underline">
            ← Kembali ke dasbor
          </a>
        </div>
      </div>
    </div>
  );
}
