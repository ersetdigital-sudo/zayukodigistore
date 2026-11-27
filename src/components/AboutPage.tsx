import { waLink } from '@/lib/site';
import React from 'react';

interface AboutPageProps {
  onGoHome: () => void;
  onGoToCekTransaksi: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onGoHome, onGoToCekTransaksi }) => {
  const stats = [
    { value: '8', label: 'Kategori Layanan', icon: 'grid_view' },
    { value: 'QRIS', label: 'Metode Bayar Utama', icon: 'qr_code_2' },
    { value: 'Lacak', label: 'Status via Kode Transaksi', icon: 'search_check' },
    { value: 'WhatsApp', label: 'Bantuan Langsung dari Admin', icon: 'support_agent' }
  ];

  const values = [
    {
      title: 'Transparan',
      desc: 'Setiap nominal, biaya admin, dan status mutasi ditampilkan apa adanya tanpa biaya tersembunyi.',
      icon: 'visibility',
      bg: '#FFF8E1',
      color: '#F59E0B'
    },
    {
      title: 'Aman',
      desc: 'Setiap transaksi tercatat dengan kode unik dan bisa dilacak kapan saja.',
      icon: 'verified_user',
      bg: '#E8F5E9',
      color: '#16A34A'
    },
    {
      title: 'Responsif',
      desc: 'Pesanan diproses admin setelah pembayaran terverifikasi, dan statusnya bisa kamu cek kapan saja.',
      icon: 'speed',
      bg: '#E3F4FC',
      color: '#0891B2'
    },
    {
      title: 'Merakyat',
      desc: 'Harga jelas dan terjangkau, supaya layanan pembayaran digital bisa dipakai siapa saja.',
      icon: 'volunteer_activism',
      bg: '#FFE6DF',
      color: '#C93412'
    }
  ];

  const milestones = [
    {
      year: 'Loket',
      title: 'Dimulai dari kebutuhan loket',
      desc: 'Zayukodigistore tumbuh dari kebutuhan sederhana: satu tempat untuk membayar semua tagihan tanpa antre dan tanpa ribet registrasi berlapis.'
    },
    {
      year: 'Cara kerja',
      title: 'Dicek langsung oleh admin',
      desc: 'Setiap pesanan tercatat dengan kode transaksi, pembayaran dicek admin, lalu pesanan diproses dan statusnya bisa kamu lacak.'
    },
    {
      year: 'Hari ini',
      title: 'Satu platform multiaset',
      desc: 'Kini pulsa, paket data, token listrik, air, BPJS, internet, e-wallet, hingga multifinance dapat diselesaikan dalam satu alur.'
    }
  ];

  return (
    <div className="w-full font-['Plus_Jakarta_Sans',sans-serif] text-[#351E28] animate-in fade-in duration-200">
      {/* ======================================================== */}
      {/* 1. HERO SECTION */}
      {/* ======================================================== */}
      <section className="bg-gradient-to-b from-[#DDF0FF] via-[#EEF8FF] to-[#EEF8FF] border-b border-[#C3DFF3] pt-8 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-12">
        <div className="max-w-[1200px] mx-auto">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-[12px] text-[#7c6a74] font-medium mb-4">
            <button
              type="button"
              onClick={onGoHome}
              className="hover:text-[#C93412] transition-colors cursor-pointer"
            >
              Beranda
            </button>
            <span>/</span>
            <span className="text-[#351E28] font-bold">Tentang Zayukodigistore</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 bg-[#FFE6DF] text-[#C93412] px-3.5 py-1.5 rounded-full text-[12px] font-bold border border-[#FF9D85]/40 shadow-xs">
                <span className="material-symbols-outlined text-[16px]">storefront</span>
                <span>Tentang Kami</span>
              </div>

              <h1 className="font-['Newsreader'] text-3xl sm:text-5xl font-extrabold text-[#351E28] tracking-tight leading-[1.15]">
                Semua Pembayaran <span className="text-[#C93412]">Lebih Mudah.</span>
              </h1>

              <p className="text-[14px] sm:text-[16px] text-[#66525E] leading-relaxed font-['Manrope'] max-w-xl">
                Zayukodigistore adalah platform loket pembayaran multiaset dan PPOB terpadu. Kami
                menghubungkan pelanggan dengan operator, PLN, PDAM, BPJS, penyedia internet, dan
                dompet digital melalui satu alur transaksi yang cepat, aman, dan transparan.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onGoToCekTransaksi}
                  className="inline-flex items-center justify-center gap-2 bg-[#FF5C34] hover:bg-[#EC4A21] text-[#351E28] text-[13.5px] font-bold px-6 py-3 rounded-xl shadow-md transition-all active:scale-[0.985] cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">search_check</span>
                  <span>Lacak Transaksi</span>
                </button>

                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-[#FFE6DF] text-[#C93412] border-2 border-[#C93412] text-[13.5px] font-bold px-6 py-3 rounded-xl transition-all"
                >
                  <span className="material-symbols-outlined text-[18px]">chat</span>
                  <span>Hubungi Kami</span>
                </a>
              </div>
            </div>

            {/* Right card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-3xl p-6 sm:p-7 border border-[#C3DFF3] shadow-[0_8px_30px_rgba(53,30,40,0.06)] space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FF5C34] to-[#C93412] flex items-center justify-center text-white font-extrabold text-xl shadow-sm">
                    Z
                  </div>
                  <div>
                    <div className="text-[17px] font-extrabold text-[#351E28] tracking-tight">
                      Zayukodigistore
                    </div>
                    <div className="text-[11px] text-[#8E7B86]">
                      Loket Resmi PPOB &amp; Multiaset Transaksi
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5 text-[12.5px]">
                  <div className="flex justify-between items-center gap-3 p-2.5 bg-[#EEF8FF] rounded-xl">
                    <span className="text-[#66525E]">Badan Penyelenggara</span>
                    <span className="font-bold text-[#351E28] text-right">
                      Zayukodigistore
                    </span>
                  </div>
                  <div className="flex justify-between items-center gap-3 p-2.5 bg-[#EEF8FF] rounded-xl">
                    <span className="text-[#66525E]">Metode Pembayaran</span>
                    <span className="font-bold text-[#1F7A54]">Pembayaran via QRIS</span>
                  </div>
                  <div className="flex justify-between items-center gap-3 p-2.5 bg-[#EEF8FF] rounded-xl">
                    <span className="text-[#66525E]">Kanal Dukungan</span>
                    <span className="font-bold text-[#351E28]">WhatsApp &amp; Email</span>
                  </div>
                </div>

                <p className="text-[11px] text-[#8E7B86] leading-relaxed pt-1 border-t border-[#D7EFFF]">
                  Dokumen legalitas dan perizinan usaha tersedia atas permintaan melalui
                  Customer Care resmi kami.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 2. STATS */}
      {/* ======================================================== */}
      <section className="bg-white border-b border-[#C3DFF3]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-12 py-10 sm:py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {stats.map((s) => (
              <div
                key={s.label}
                className="bg-[#EEF8FF] border border-[#C3DFF3] rounded-2xl p-5 text-center"
              >
                <div className="w-11 h-11 rounded-xl bg-white border border-[#C3DFF3] text-[#C93412] flex items-center justify-center mx-auto mb-3">
                  <span className="material-symbols-outlined text-[22px]">{s.icon}</span>
                </div>
                <div className="font-['Newsreader'] text-2xl sm:text-3xl font-extrabold text-[#351E28] tracking-tight">
                  {s.value}
                </div>
                <div className="text-[11.5px] sm:text-[12px] text-[#66525E] font-semibold mt-1 leading-snug">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 3. STORY / MILESTONES */}
      {/* ======================================================== */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16">
        <div className="max-w-xl mb-8">
          <div className="text-[11px] sm:text-[12px] font-bold uppercase tracking-wider text-[#C93412]">
            Perjalanan Kami
          </div>
          <h2 className="font-['Newsreader'] text-2xl sm:text-3xl font-extrabold text-[#351E28] tracking-tight mt-1">
            Dari Loket Kecil ke Platform Terpadu
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {milestones.map((m) => (
            <div
              key={m.title}
              className="bg-white border border-[#C3DFF3] rounded-2xl p-6 hover:shadow-md transition-shadow"
            >
              <div className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#FFE6DF] text-[#C93412] text-[11px] font-bold uppercase tracking-wider mb-3">
                {m.year}
              </div>
              <h3 className="text-[15px] font-bold text-[#351E28] mb-2">{m.title}</h3>
              <p className="text-[12.5px] text-[#66525E] leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ======================================================== */}
      {/* 4. VALUES */}
      {/* ======================================================== */}
      <section className="bg-[#EEF8FF] border-y border-[#C3DFF3]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16">
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="font-['Newsreader'] text-2xl sm:text-3xl font-extrabold text-[#351E28] tracking-tight">
              Nilai yang Kami Pegang
            </h2>
            <p className="text-[14px] text-[#66525E] mt-2 font-['Manrope']">
              Prinsip yang kami jaga di setiap transaksi yang Anda percayakan.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v) => (
              <div
                key={v.title}
                className="bg-white border border-[#C3DFF3] rounded-2xl p-6 text-center hover:shadow-md transition-shadow"
              >
                <div
                  className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center"
                  style={{ backgroundColor: v.bg, color: v.color }}
                >
                  <span className="material-symbols-outlined text-[28px]">{v.icon}</span>
                </div>
                <h3 className="text-[15px] font-bold text-[#351E28] mb-2">{v.title}</h3>
                <p className="text-[13px] text-[#66525E] leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 5. CTA BANNER */}
      {/* ======================================================== */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16">
        <div className="bg-gradient-to-r from-[#C93412] via-[#A52A0C] to-[#351E28] rounded-3xl p-6 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="font-['Newsreader'] text-2xl sm:text-3xl font-bold">
              Siap Bertransaksi Bersama Kami?
            </h3>
            <p className="text-[13px] sm:text-[14px] text-white/80 max-w-lg leading-relaxed">
              Mulai dari pulsa, token listrik, hingga pembayaran tagihan bulanan — semuanya bisa
              diselesaikan dalam satu platform.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 w-full sm:w-auto">
            <button
              type="button"
              onClick={onGoHome}
              className="w-full sm:w-auto bg-white hover:bg-[#EEF8FF] text-[#C93412] px-6 py-3 rounded-xl font-bold text-[13.5px] transition-all cursor-pointer shadow-md active:scale-95"
            >
              Mulai Transaksi
            </button>
            <button
              type="button"
              onClick={onGoToCekTransaksi}
              className="w-full sm:w-auto bg-white/15 hover:bg-white/25 text-white border border-white/30 px-5 py-3 rounded-xl font-semibold text-[13.5px] transition-all cursor-pointer"
            >
              Lacak Transaksi
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
