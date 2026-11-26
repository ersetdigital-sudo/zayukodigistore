import type { Metadata } from 'next';
import FlashSaleForm from '../FlashSaleForm';
import { PageHeader } from '@/components/admin/ui';
import { listCategoryLabels } from '@/lib/queries';

export const metadata: Metadata = {
  title: 'Tambah Flash Sale — Panel Admin Zayukodigistore',
  robots: { index: false, follow: false }
};

export const dynamic = 'force-dynamic';

export default async function NewFlashSalePage() {
  let targetLabels: Record<string, string[]> = {};
  try {
    targetLabels = await listCategoryLabels();
  } catch {
    targetLabels = {};
  }

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        title="Tambah entri Flash Sale"
        description="Entri baru langsung mengikuti sesi yang dipilih. Pastikan target nominal cocok dengan katalog."
      />
      <div className="rounded-2xl border border-[#dce8f0] bg-white p-5 shadow-[0_1px_2px_rgba(38,22,32,0.04)] sm:p-6">
        <FlashSaleForm targetLabels={targetLabels} />
      </div>
    </div>
  );
}
