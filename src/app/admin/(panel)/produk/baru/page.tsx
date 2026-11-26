import type { Metadata } from 'next';
import ProductForm from '../ProductForm';
import { PageHeader } from '@/components/admin/ui';

export const metadata: Metadata = {
  title: 'Tambah Produk — Panel Admin Zayukodigistore',
  robots: { index: false, follow: false }
};

export const dynamic = 'force-dynamic';

export default function NewProductPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        title="Tambah produk"
        description="Produk baru langsung tampil di katalog setelah statusnya diaktifkan."
      />
      <div className="rounded-2xl border border-[#dce8f0] bg-white p-5 shadow-[0_1px_2px_rgba(38,22,32,0.04)] sm:p-6">
        <ProductForm />
      </div>
    </div>
  );
}
