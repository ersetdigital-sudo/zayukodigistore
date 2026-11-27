import { AdminCard, Alert, PageHeader } from '@/components/admin/ui';
import type { ConfigProblem } from '@/lib/health';

const HINTS: Record<string, string> = {
  NEXT_PUBLIC_SUPABASE_URL: 'URL project Supabase (Project Settings → API).',
  SUPABASE_SERVICE_ROLE_KEY: 'Kunci service_role dari Supabase (Project Settings → API Keys). Rahasia, jangan dibagikan.',
  ADMIN_SESSION_SECRET: 'String acak panjang untuk menandatangani sesi login admin.',
  ADMIN_PASSWORD: 'Password untuk masuk ke panel ini.'
};

export default function ConfigProblemPanel({ problem }: { problem: ConfigProblem }) {
  return (
    <div className="mx-auto max-w-2xl space-y-5 py-6">
      <PageHeader title={problem.title} description="Panel admin belum bisa membaca data." />
      <AdminCard>
        <div className="space-y-4 p-5">
          <Alert tone="danger">{problem.detail}</Alert>
          {problem.missing.length > 0 && (
            <div>
              <p className="mb-2 text-[12.5px] font-semibold text-[#261620]">Variabel yang belum terisi:</p>
              <ul className="space-y-2">
                {problem.missing.map((name) => (
                  <li key={name} className="rounded-lg border border-[#dce8f0] bg-white px-3.5 py-2.5">
                    <code className="text-[12.5px] font-bold text-[#261620]">{name}</code>
                    <p className="mt-0.5 text-[12px] text-[#6b5560]">{HINTS[name]}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <p className="text-[12px] leading-relaxed text-[#6b5560]">
            Variabel berawalan <code>NEXT_PUBLIC_</code> ikut dimasukkan saat build, jadi setelah mengubah isi Environment Variables
            wajib <strong>Redeploy</strong>, bukan sekadar refresh halaman.
          </p>
        </div>
      </AdminCard>
    </div>
  );
}
