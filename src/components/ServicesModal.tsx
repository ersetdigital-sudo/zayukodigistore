import React, { useState } from 'react';

interface ServicesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectService: (serviceName: string, categoryId?: string) => void;
}

export const ServicesModal: React.FC<ServicesModalProps> = ({
  isOpen,
  onClose,
  onSelectService
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  if (!isOpen) return null;

  const services = [
    { id: 'pln-token', categoryId: 'pln', name: 'PLN Prabayar (Token)', cat: 'Kelistrikan', icon: 'bolt', desc: 'Beli token listrik resmi 20 digit instan kliring' },
    { id: 'pln-post', categoryId: 'pln', name: 'PLN Pascabayar (Tagihan)', cat: 'Kelistrikan', icon: 'electric_meter', desc: 'Bayar tagihan listrik bulanan resmi PLN' },
    { id: 'pulsa-tsel', categoryId: 'pulsa', name: 'Pulsa Telkomsel / Halo', cat: 'Pulsa & Data', icon: 'cell_tower', desc: 'Isi pulsa & kuota internet Telkomsel' },
    { id: 'pulsa-isat', categoryId: 'pulsa', name: 'Indosat Ooredoo Hutchison', cat: 'Pulsa & Data', icon: 'signal_cellular_alt', desc: 'Paket Freedom Combo & pulsa reguler' },
    { id: 'pdam-nasional', categoryId: 'pdam', name: 'PDAM & Tagihan Air', cat: 'Utilitas', icon: 'water_drop', desc: 'Cek & bayar tagihan air PDAM seluruh Indonesia' },
    { id: 'bpjs-kes', categoryId: 'bpjs', name: 'BPJS Kesehatan', cat: 'Asuransi', icon: 'health_and_safety', desc: 'Iuran jaminan kesehatan BPJS nasional' },
    { id: 'ewallet', categoryId: 'emoney', name: 'Top Up E-Wallet', cat: 'Uang Elektronik', icon: 'account_balance_wallet', desc: 'GoPay, OVO, DANA, ShopeePay, LinkAja & isi kartu e-Toll' },
    { id: 'game-mlbb', categoryId: 'game', name: 'Voucher Game Mobile Legends', cat: 'Game & Entertainment', icon: 'sports_esports', desc: 'Top up Diamond MLBB dan Pass mingguan' },
    { id: 'internet-wifi', categoryId: 'internet', name: 'Tagihan IndiHome & TV Kabel', cat: 'Internet & TV', icon: 'router', desc: 'Pembayaran langganan internet bulanan' },
  ];

  const filtered = services.filter(
    (s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.cat.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.desc.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl border border-[#cde8fa] flex flex-col max-h-[85vh]">
        {/* Search header */}
        <div className="p-4 bg-[#e5f3ff] border-b border-[#cde8fa] flex items-center gap-3">
          <span className="material-symbols-outlined text-[#351e28] text-[22px]">search</span>
          <input
            type="text"
            autoFocus
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Cari layanan (contoh: PLN, Telkomsel, PDAM, BPJS)..."
            className="flex-1 bg-transparent text-[15px] font-medium text-[#261620] outline-hidden placeholder:text-[#7c6a74]"
          />
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-[#cde8fa] flex items-center justify-center text-[#4b3641] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Results */}
        <div className="p-4 overflow-y-auto space-y-2">
          {filtered.length === 0 ? (
            <div className="text-center py-8 text-[#4b3641]">
              <span className="material-symbols-outlined text-4xl text-[#b7d3e6] mb-2 block">
                search_off
              </span>
              <p className="text-[14px]">Layanan tidak ditemukan</p>
            </div>
          ) : (
            filtered.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  onSelectService(item.name, item.categoryId);
                  onClose();
                }}
                className="p-3.5 rounded-2xl hover:bg-[#e5f3ff] transition-colors flex items-center justify-between gap-4 cursor-pointer border border-transparent hover:border-[#b7d3e6]/40 group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#ffdad0] text-[#351e28] flex items-center justify-center group-hover:scale-105 transition-transform">
                    <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-['Manrope'] text-[14px] font-bold text-[#261620]">
                        {item.name}
                      </h4>
                      <span className="text-[10px] uppercase font-bold text-[#351e28] bg-[#cde8fa] px-1.5 py-0.5 rounded">
                        {item.cat}
                      </span>
                    </div>
                    <p className="font-['Manrope'] text-[12px] text-[#4b3641]">{item.desc}</p>
                  </div>
                </div>

                <span className="material-symbols-outlined text-[#7c6a74] group-hover:text-[#351e28] text-[18px]">
                  arrow_forward
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
