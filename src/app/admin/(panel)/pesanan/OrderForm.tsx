'use client';

import { useMemo, useState, useTransition } from 'react';
import { Field, Select, TextInput, buttonClass } from '@/components/admin/ui';
import { showToast } from '@/components/admin/Toaster';
import { updateTransactionAction } from '@/app/admin/(panel)/actions';
import { CATEGORY_ORDER, categoryMeta } from '@/lib/categories';
import { formatNumber, formatRupiah } from '@/lib/format';
import type { ActionState, TransactionRow } from '@/lib/types';

const METHODS = ['QRIS', 'Transfer Bank', 'Tunai Agen'];
const STATUSES = [
  { value: 'pending', label: 'Menunggu pembayaran' },
  { value: 'processing', label: 'Diproses admin' },
  { value: 'success', label: 'Berhasil / selesai' },
  { value: 'failed', label: 'Gagal / batal' }
];

/**
 * Penyunting pesanan yang dirender di dalam tabel (`OrdersTable`), jadi admin
 * tidak pernah berpindah halaman. Selesai → panggil `onSaved`, batal → `onCancel`.
 */
export default function OrderForm({
  row,
  onCancel,
  onSaved
}: {
  row: TransactionRow;
  onCancel?: () => void;
  onSaved?: () => void;
}) {
  const [unitPrice, setUnitPrice] = useState(row.unit_price);
  const [qty, setQty] = useState(row.qty);
  const [adminFee, setAdminFee] = useState(row.admin_fee);
  const [discount, setDiscount] = useState(row.discount);
  const [isPending, startTransition] = useTransition();

  const total = useMemo(
    () => Math.max(0, unitPrice * qty + adminFee - discount),
    [unitPrice, qty, adminFee, discount]
  );

  const number = (value: string) => {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 0;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    formData.set('_id', row.id);

    startTransition(async () => {
      try {
        const result: ActionState = await updateTransactionAction(null, formData);
        showToast(result.message || (result.ok ? 'Perubahan disimpan.' : 'Gagal menyimpan.'), result.ok ? 'success' : 'error');
        if (result.ok) onSaved?.();
      } catch {
        showToast('Gagal menyimpan perubahan.', 'error');
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Field label="Status" htmlFor={`status-${row.id}`}>
          <Select id={`status-${row.id}`} name="status" defaultValue={row.status}>
            {STATUSES.map((status) => (
              <option key={status.value} value={status.value}>
                {status.label}
              </option>
            ))}
          </Select>
        </Field>

        <Field label="Kategori" htmlFor={`category-${row.id}`}>
          <Select id={`category-${row.id}`} name="category_id" defaultValue={row.category_id || 'pulsa'}>
            {CATEGORY_ORDER.map((id) => (
              <option key={id} value={id}>
                {categoryMeta(id).name}
              </option>
            ))}
          </Select>
        </Field>

        <Field label="Metode bayar" htmlFor={`method-${row.id}`}>
          <Select id={`method-${row.id}`} name="method" defaultValue={row.method || 'QRIS'}>
            {[...new Set([row.method, ...METHODS])].filter(Boolean).map((method) => (
              <option key={method} value={method}>
                {method}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <Field label="Nama produk" htmlFor={`product-${row.id}`}>
            <TextInput id={`product-${row.id}`} name="product_label" defaultValue={row.product_label} required />
          </Field>
        </div>

        <Field label="Nomor pelanggan" htmlFor={`cust-${row.id}`} optional>
          <TextInput id={`cust-${row.id}`} name="customer_id" defaultValue={row.customer_id} placeholder="081288294910" />
        </Field>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Field label="Harga satuan" htmlFor={`price-${row.id}`}>
          <TextInput
            id={`price-${row.id}`}
            name="unit_price"
            type="number"
            min={0}
            defaultValue={row.unit_price}
            onChange={(event) => setUnitPrice(number(event.target.value))}
          />
        </Field>

        <Field label="Jumlah" htmlFor={`qty-${row.id}`}>
          <TextInput
            id={`qty-${row.id}`}
            name="qty"
            type="number"
            min={1}
            defaultValue={row.qty}
            onChange={(event) => setQty(Math.max(1, number(event.target.value)))}
          />
        </Field>

        <Field label="Biaya admin" htmlFor={`admin-${row.id}`}>
          <TextInput
            id={`admin-${row.id}`}
            name="admin_fee"
            type="number"
            min={0}
            defaultValue={row.admin_fee}
            onChange={(event) => setAdminFee(number(event.target.value))}
          />
        </Field>

        <Field label="Diskon" htmlFor={`discount-${row.id}`}>
          <TextInput
            id={`discount-${row.id}`}
            name="discount"
            type="number"
            min={0}
            defaultValue={row.discount}
            onChange={(event) => setDiscount(number(event.target.value))}
          />
        </Field>
      </div>

      <div className="space-y-4 rounded-xl border border-[#c3dff3] bg-[#f6fbff] p-4">
        <div>
          <p className="text-[12.5px] font-bold text-[#351e28]">Token / Serial Number</p>
          <p className="mt-0.5 text-[11.5px] leading-relaxed text-[#7c6a74]">
            Isi setelah pesanan selesai diproses. Pelanggan melihatnya di halaman Lacak Transaksi saat statusnya Berhasil.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Field label="Jenis" htmlFor={`token-label-${row.id}`} optional>
            <TextInput
              id={`token-label-${row.id}`}
              name="token_label"
              list={`token-label-list-${row.id}`}
              defaultValue={row.token_label}
              placeholder="Nomor Seri Operator (SN)"
            />
            <datalist id={`token-label-list-${row.id}`}>
              <option value="Nomor Seri Operator (SN)" />
              <option value="20 Digit Token Listrik PLN" />
              <option value="Nomor Referensi Pelunasan" />
              <option value="Kode Verifikasi" />
            </datalist>
          </Field>
          <div className="sm:col-span-2">
            <Field label="Token / SN" htmlFor={`token-code-${row.id}`} optional>
              <TextInput id={`token-code-${row.id}`} name="token_code" defaultValue={row.token_code} placeholder="Kosongkan kalau belum ada" />
            </Field>
          </div>
        </div>
        <Field label="Keterangan untuk pelanggan" htmlFor={`token-sub-${row.id}`} optional>
          <TextInput
            id={`token-sub-${row.id}`}
            name="token_sub"
            defaultValue={row.token_sub}
            placeholder="Mis. Masukkan 20 digit angka ini ke meteran prabayar."
          />
        </Field>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#ffd5c8] bg-[#fff3ef] px-4 py-3">
        <div>
          <p className="text-[12px] font-semibold text-[#4f2d3d]">Total pesanan setelah diubah</p>
          <p className="mt-1 text-[11.5px] text-[#7c6a74]">
            ({formatNumber(unitPrice)} × {qty}) + {formatNumber(adminFee)} − {formatNumber(discount)}
          </p>
        </div>
        <p className="text-[20px] font-bold leading-none tracking-[-0.02em] text-[#351e28]">{formatRupiah(total)}</p>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-[#e8f2fa] pt-5">
        <button type="submit" disabled={isPending} className={buttonClass('primary')}>
          {isPending ? (
            <>
              <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              Menyimpan…
            </>
          ) : (
            <>
              <span className="material-symbols-outlined text-[17px]">save</span>
              Simpan perubahan
            </>
          )}
        </button>
        <button type="button" onClick={onCancel} disabled={isPending} className={buttonClass('outline')}>
          Batal
        </button>
      </div>
    </form>
  );
}
