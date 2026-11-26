import React from 'react';

interface PromoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyPromo: (code: string) => void;
  showToast: (msg: string) => void;
}

export const PromoModal: React.FC<PromoModalProps> = ({
  isOpen,
  onClose,
  onApplyPromo,
  showToast
}) => {
  if (!isOpen) return null;

  const promos = [
    {
      code: 'ZAYUKOHEMAT',
      title: 'Diskon Spesial Kliring Rp1.250',
      desc: 'Potongan langsung untuk transaksi Token PLN & PDAM dengan pembayaran QRIS Dinamis.',
      minTrx: 'Rp50.000',
      badge: 'POPULER'
    },
    {
      code: 'PLNBERKAH',
      title: 'Cashback Admin PLN Rp2.000',
      desc: 'Bebas biaya administrasi untuk pembelian token listrik prabayar nominal Rp100.000 ke atas.',
      minTrx: 'Rp100.000',
      badge: 'TERBATAS'
    },
    {
      code: 'KILATDATA',
      title: 'Diskon Pulsa & Paket Data 5%',
      desc: 'Hemat biaya isi ulang kuota data Telkomsel, Indosat, dan XL Axiata.',
      minTrx: 'Rp25.000',
      badge: 'ALL OPERATOR'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#cde8fa] flex flex-col max-h-[85vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-[#e5f3ff] border-b border-[#cde8fa] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[#351e28] text-[22px]">sell</span>
            <h3 className="font-['Newsreader'] text-xl font-bold text-[#261620]">
              Promo &amp; Voucher Ledger Aktif
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-[#cde8fa] flex items-center justify-center text-[#4b3641] transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4">
          {promos.map((promo) => (
            <div
              key={promo.code}
              className="p-4 rounded-2xl bg-[#eef8ff] border border-[#b7d3e6]/60 space-y-3 relative overflow-hidden"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-['Newsreader'] text-lg font-bold text-[#261620]">
                      {promo.title}
                    </span>
                    <span className="text-[10px] uppercase font-bold text-[#351e28] bg-[#ffdad0] px-2 py-0.5 rounded-full">
                      {promo.badge}
                    </span>
                  </div>
                  <p className="font-['Manrope'] text-[12px] text-[#4b3641] mt-1 leading-relaxed">
                    {promo.desc}
                  </p>
                </div>
              </div>

              <div className="pt-2 border-t border-[#cde8fa] flex items-center justify-between">
                <div className="font-['Manrope'] text-[11px] text-[#7c6a74]">
                  Min. Trx: <strong className="text-[#261620]">{promo.minTrx}</strong>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[13px] font-bold text-[#351e28] bg-white px-2.5 py-1 rounded-lg border border-[#b7d3e6]">
                    {promo.code}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(promo.code);
                      onApplyPromo(promo.code);
                      showToast(`Kode promo ${promo.code} disalin!`);
                      onClose();
                    }}
                    className="bg-[#351e28] hover:bg-[#4f2d3d] text-white text-[11px] font-bold px-3 py-1.5 rounded-lg transition-all cursor-pointer"
                  >
                    Gunakan
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
