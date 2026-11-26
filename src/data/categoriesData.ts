export interface NomItem {
  l: string;
  d: string;
  p: number;
  variable?: boolean;
}

export interface NomGroup {
  name: string;
  items: NomItem[];
}

export interface CategoryData {
  id: string;
  name: string;
  desc: string;
  iconName: string;
  iconBg: string;
  iconColor: string;
  field: {
    label: string;
    ph: string;
    hint: string;
  };
  admin: number;
  groups: NomGroup[];
}

export const CATEGORIES_DATA: CategoryData[] = [
  {
    id: 'pulsa',
    name: 'Pulsa',
    desc: 'Semua operator, harga terbaik',
    iconName: 'smartphone',
    iconBg: '#FFE8E1',
    iconColor: '#FF5C34',
    field: {
      label: 'Nomor Handphone',
      ph: '08xxxxxxxxxx',
      hint: 'Operator terdeteksi otomatis (Telkomsel, Indosat, XL, Tri, Smartfren).'
    },
    admin: 0,
    groups: [
      {
        name: 'Nominal Pulsa',
        items: [
          { l: 'Pulsa 5.000', d: 'Semua operator', p: 7000 },
          { l: 'Pulsa 10.000', d: 'Semua operator', p: 12000 },
          { l: 'Pulsa 15.000', d: 'Semua operator', p: 16300 },
          { l: 'Pulsa 20.000', d: 'Semua operator', p: 21000 },
          { l: 'Pulsa 25.000', d: 'Semua operator', p: 26300 },
          { l: 'Pulsa 30.000', d: 'Semua operator', p: 31000 },
          { l: 'Pulsa 50.000', d: 'Semua operator', p: 51000 },
          { l: 'Pulsa 75.000', d: 'Semua operator', p: 76000 },
          { l: 'Pulsa 100.000', d: 'Semua operator', p: 100500 },
          { l: 'Pulsa 150.000', d: 'Semua operator', p: 151000 },
          { l: 'Pulsa 200.000', d: 'Semua operator', p: 201000 },
          { l: 'Pulsa 300.000', d: 'Semua operator', p: 301500 },
          { l: 'Pulsa 500.000', d: 'Semua operator', p: 502000 },
          { l: 'Pulsa 1.000.000', d: 'Semua operator', p: 1003000 }
        ]
      }
    ]
  },
  {
    id: 'data',
    name: 'Paket Data',
    desc: 'Internet lebih hemat',
    iconName: 'signal_cellular_alt',
    iconBg: '#E3F4FC',
    iconColor: '#0891B2',
    field: {
      label: 'Nomor Handphone',
      ph: '08xxxxxxxxxx',
      hint: 'Pilih operator, lalu paket yang sesuai. Paket aktif setelah pembayaran diverifikasi admin.'
    },
    admin: 0,
    groups: [
      {
        name: 'Telkomsel',
        items: [
          { l: 'Data Nasional 2 GB · 3 hari', d: 'Paket Telkomsel', p: 13400 },
          { l: 'Data Nasional 2 GB · 5 hari', d: 'Paket Telkomsel', p: 13600 },
          { l: 'Data Nasional 3 GB · 5 hari', d: 'Paket Telkomsel', p: 15400 },
          { l: 'by.U 13 GB · 5 hari', d: 'Paket Telkomsel', p: 19900 },
          { l: 'Data Nasional 2 GB · 7 hari', d: 'Paket Telkomsel', p: 21200 },
          { l: 'by.U 12 GB · 14 hari', d: 'Paket Telkomsel', p: 28800 },
          { l: 'Tsel Data 7 GB · 7 hari', d: 'Paket Telkomsel', p: 29200 },
          { l: 'Data Nasional 5 GB · 30 hari', d: 'Paket Telkomsel', p: 48000 },
          { l: 'All Net 6 GB · 30 hari', d: 'Paket Telkomsel', p: 64700 },
          { l: 'All Net 8 GB · 30 hari', d: 'Paket Telkomsel', p: 71500 }
        ]
      },
      {
        name: 'Indosat',
        items: [
          { l: 'Freedom Internet 6 GB · 2 hari', d: 'Paket Indosat', p: 12800 },
          { l: 'Freedom Internet 7 GB · 14 hari', d: 'Paket Indosat', p: 25800 },
          { l: 'Gift Data 5 GB · 14 hari', d: 'Paket Indosat', p: 30000 },
          { l: 'Freedom Internet 14 GB · 28 hari', d: 'Paket Indosat', p: 52400 },
          { l: 'Freedom Spesial 30 GB · 30 hari', d: 'Paket Indosat', p: 56300 },
          { l: 'Freedom Spesial 60 GB · 30 hari', d: 'Paket Indosat', p: 96800 },
          { l: 'Gift Data 17 GB · 14 hari', d: 'Paket Indosat', p: 97600 },
          { l: 'Istimewa 100 GB · 30 hari', d: 'Paket Indosat', p: 103000 },
          { l: 'Freedom Internet 50 GB · 28 hari', d: 'Paket Indosat', p: 124000 },
          { l: 'Istimewa 160 GB · 30 hari', d: 'Paket Indosat', p: 127200 },
          { l: 'Istimewa 240 GB · 30 hari', d: 'Paket Indosat', p: 150000 }
        ]
      },
      {
        name: 'XL',
        items: [
          { l: 'Data Flex Mini 6 GB · 3 hari', d: 'Paket XL', p: 15700 },
          { l: 'Data Flex Mini 6 GB · 7 hari', d: 'Paket XL', p: 20800 },
          { l: 'Data Flex Mini 10 GB · 7 hari', d: 'Paket XL', p: 25700 },
          { l: 'Data Flex 5 GB · 14 hari', d: 'Paket XL', p: 34500 },
          { l: 'Data Flex 7 GB · 28 hari', d: 'Paket XL', p: 35400 },
          { l: 'Data Flex 10 GB · 28 hari', d: 'Paket XL', p: 39500 },
          { l: 'Data Flex 13 GB · 28 hari', d: 'Paket XL', p: 48600 },
          { l: 'Data Flex 23 GB · 28 hari', d: 'Paket XL', p: 57400 },
          { l: 'Data Flex 26 GB · 28 hari', d: 'Paket XL', p: 66700 },
          { l: 'Data Flex 34 GB · 28 hari', d: 'Paket XL', p: 75400 }
        ]
      },
      {
        name: 'Axis',
        items: [
          { l: 'AIGO Mini 5 GB + Lokal · 1 hari', d: 'Paket Axis', p: 9000 },
          { l: 'AIGO Mini 5 GB + Lokal · 2 hari', d: 'Paket Axis', p: 10400 },
          { l: 'AIGO Mini 3 GB + Lokal · 3 hari', d: 'Paket Axis', p: 11100 },
          { l: 'AIGO Mini 8,5 GB + Lokal · 3 hari', d: 'Paket Axis', p: 14500 },
          { l: 'AIGO Mini 9,5 GB + Lokal · 3 hari', d: 'Paket Axis', p: 17800 },
          { l: 'Paket Harian 5,5 GB + Lokal · 5 hari', d: 'Paket Axis', p: 17800 },
          { l: 'Paket Harian 10 GB + Lokal · 5 hari', d: 'Paket Axis', p: 23700 },
          { l: 'AIGO Mini 5 GB + Lokal · 14 hari', d: 'Paket Axis', p: 25500 }
        ]
      },
      {
        name: 'Tri',
        items: [
          { l: 'Gift Data 1 GB · 14 hari', d: 'Paket Tri', p: 7300 },
          { l: 'Data Happy 6 GB · 1 hari', d: 'Paket Tri', p: 8600 },
          { l: 'Gift Data 2 GB · 14 hari', d: 'Paket Tri', p: 12900 },
          { l: 'Happy Harian 3 GB + 1 GB Lokal · 3 hari', d: 'Paket Tri', p: 13500 },
          { l: 'Gift Data 3 GB · 7 hari', d: 'Paket Tri', p: 18900 },
          { l: 'Gift Data 3 GB · 14 hari', d: 'Paket Tri', p: 18900 },
          { l: 'Gift Data 3,5 GB · 30 hari', d: 'Paket Tri', p: 21700 },
          { l: 'Gift Data 4 GB · 14 hari', d: 'Paket Tri', p: 24500 },
          { l: 'Gift Data 5 GB · 14 hari', d: 'Paket Tri', p: 30000 },
          { l: 'Gift Data 17 GB · 14 hari', d: 'Paket Tri', p: 97600 }
        ]
      },
      {
        name: 'Smartfren',
        items: [
          { l: 'Smart Data 8 GB + Unlimited Nonstop · 1 hari', d: 'Paket Smartfren', p: 9400 },
          { l: 'Smart Data 1 GB · 7 hari', d: 'Paket Smartfren', p: 10500 },
          { l: 'Smart Data 1 GB · 1 hari', d: 'Paket Smartfren', p: 11000 },
          { l: 'Smart Data 4 GB · 3 hari', d: 'Paket Smartfren', p: 12000 },
          { l: 'Unlimited Nonstop 2 GB · 10 hari', d: 'Paket Smartfren', p: 14000 },
          { l: 'Smart Data 6 GB · 7 hari', d: 'Paket Smartfren', p: 19000 },
          { l: 'Smart Data 3 GB · 7 hari', d: 'Paket Smartfren', p: 22400 },
          { l: 'Smart Data 3 GB + Unlimited Nonstop · 14 hari', d: 'Paket Smartfren', p: 22500 },
          { l: 'Smart Data 5 GB · 14 hari', d: 'Paket Smartfren', p: 23500 },
          { l: 'Smart Data 7 GB + Unlimited · 30 hari', d: 'Paket Smartfren', p: 34900 }
        ]
      }
    ]
  },
  {
    id: 'pln',
    name: 'PLN',
    desc: 'Bayar tagihan listrik dengan mudah',
    iconName: 'bolt',
    iconBg: '#FFF8E1',
    iconColor: '#F59E0B',
    field: {
      label: 'Nomor Meter / ID Pelanggan',
      ph: '14123456789',
      hint: '11-12 digit angka pada meteran atau kartu pelanggan.'
    },
    admin: 2500,
    groups: [
      {
        name: 'Token Prabayar',
        items: [
          { l: 'Token 20.000', d: '± 14,3 kWh', p: 22500 },
          { l: 'Token 50.000', d: '± 35,8 kWh', p: 52500 },
          { l: 'Token 100.000', d: '± 71,6 kWh', p: 102500 },
          { l: 'Token 200.000', d: '± 143 kWh', p: 202500 },
          { l: 'Token 500.000', d: '± 358 kWh', p: 502500 },
          { l: 'Token 1.000.000', d: '± 716 kWh', p: 1002500 }
        ]
      },
      {
        name: 'Pascabayar',
        items: [{ l: 'Tagihan Bulan Ini', d: 'Nominal sesuai tagihan berjalan', p: 0, variable: true }]
      }
    ]
  },
  {
    id: 'pdam',
    name: 'PDAM',
    desc: 'Bayar tagihan air kapan saja',
    iconName: 'water_drop',
    iconBg: '#E0F7FA',
    iconColor: '#0097A7',
    field: {
      label: 'ID Pelanggan PDAM',
      ph: '1102003456',
      hint: 'Nomor tertera pada struk atau kartu pelanggan PDAM.'
    },
    admin: 2500,
    groups: [
      {
        name: 'Tagihan Air',
        items: [
          { l: 'Tagihan Bulan Ini', d: 'Nominal sesuai tagihan', p: 0, variable: true },
          { l: 'Estimasi RT A1', d: '± 10 m³ pemakaian', p: 67500 },
          { l: 'Estimasi RT A2', d: '± 15 m³ pemakaian', p: 98500 },
          { l: 'Estimasi RT B', d: '± 20 m³ pemakaian', p: 142500 }
        ]
      }
    ]
  },
  {
    id: 'bpjs',
    name: 'BPJS',
    desc: 'Kesehatan & Ketenagakerjaan',
    iconName: 'favorite',
    iconBg: '#FCE4EC',
    iconColor: '#E91E63',
    field: {
      label: 'Nomor Kartu BPJS',
      ph: '0001234567890',
      hint: '13 digit nomor peserta BPJS Kesehatan / Ketenagakerjaan.'
    },
    admin: 2500,
    groups: [
      {
        name: 'BPJS Kesehatan',
        items: [
          { l: 'Kelas I - 1 Bulan', d: 'Rp150.000 / jiwa', p: 152500 },
          { l: 'Kelas I - 2 Bulan', d: 'Rp300.000 / jiwa', p: 302500 },
          { l: 'Kelas I - 3 Bulan', d: 'Rp450.000 / jiwa', p: 452500 },
          { l: 'Kelas I - 4 Bulan', d: 'Rp600.000 / jiwa', p: 602500 },
          { l: 'Kelas I - 5 Bulan', d: 'Rp750.000 / jiwa', p: 752500 },
          { l: 'Kelas I - 6 Bulan', d: 'Rp900.000 / jiwa', p: 902500 },
          { l: 'Kelas I - 9 Bulan', d: 'Rp1.350.000 / jiwa', p: 1352500 },
          { l: 'Kelas I - 12 Bulan', d: 'Rp1.800.000 / jiwa', p: 1802500 },
          { l: 'Kelas II - 1 Bulan', d: 'Rp100.000 / jiwa', p: 102500 },
          { l: 'Kelas II - 2 Bulan', d: 'Rp200.000 / jiwa', p: 202500 },
          { l: 'Kelas II - 3 Bulan', d: 'Rp300.000 / jiwa', p: 302500 },
          { l: 'Kelas II - 4 Bulan', d: 'Rp400.000 / jiwa', p: 402500 },
          { l: 'Kelas II - 5 Bulan', d: 'Rp500.000 / jiwa', p: 502500 },
          { l: 'Kelas II - 6 Bulan', d: 'Rp600.000 / jiwa', p: 602500 },
          { l: 'Kelas II - 9 Bulan', d: 'Rp900.000 / jiwa', p: 902500 },
          { l: 'Kelas II - 12 Bulan', d: 'Rp1.200.000 / jiwa', p: 1202500 },
          { l: 'Kelas III - 1 Bulan', d: 'Rp35.000 / jiwa', p: 37500 },
          { l: 'Kelas III - 2 Bulan', d: 'Rp70.000 / jiwa', p: 72500 },
          { l: 'Kelas III - 3 Bulan', d: 'Rp105.000 / jiwa', p: 107500 },
          { l: 'Kelas III - 4 Bulan', d: 'Rp140.000 / jiwa', p: 142500 },
          { l: 'Kelas III - 5 Bulan', d: 'Rp175.000 / jiwa', p: 177500 },
          { l: 'Kelas III - 6 Bulan', d: 'Rp210.000 / jiwa', p: 212500 },
          { l: 'Kelas III - 9 Bulan', d: 'Rp315.000 / jiwa', p: 317500 },
          { l: 'Kelas III - 12 Bulan', d: 'Rp420.000 / jiwa', p: 422500 }
        ]
      },
      {
        name: 'BPJS Ketenagakerjaan',
        items: [
          { l: 'BPU - 1 Bulan', d: 'Bukan Penerima Upah', p: 39300 },
          { l: 'Tagihan Berjalan', d: 'Sesuai tagihan berjalan', p: 0, variable: true }
        ]
      }
    ]
  },
  {
    id: 'internet',
    name: 'Pembayaran Internet',
    desc: 'Tagihan Indihome, First Media, dll',
    iconName: 'wifi',
    iconBg: '#EDE7F6',
    iconColor: '#7C3AED',
    field: {
      label: 'Nomor Pelanggan Internet',
      ph: '1234567890',
      hint: 'Nomor ID pelanggan tertera di tagihan bulanan.'
    },
    admin: 2500,
    groups: [
      {
        name: 'Paket Langganan',
        items: [
          { l: 'IndiHome 30 Mbps', d: 'Internet + TV interaktif', p: 302500 },
          { l: 'IndiHome 50 Mbps', d: 'Internet + TV + Telepon', p: 387500 },
          { l: 'Biznet 100 Mbps', d: 'Internet broadband super cepat', p: 375500 },
          { l: 'First Media 50 Mbps', d: 'Internet + TV kabel HD', p: 291500 },
          { l: 'MyRepublic 100 Mbps', d: 'Internet gaming low latency', p: 332500 }
        ]
      },
      {
        name: 'Lainnya',
        items: [{ l: 'Tagihan Bulan Ini', d: 'Sesuai nominal tagihan provider', p: 0, variable: true }]
      }
    ]
  },
  /*
   * Satu kategori gabungan "E-Wallet" seperti tampilan lama, tapi tiap dompet
   * (GoPay, OVO, DANA, ShopeePay, LinkAja, e-Toll) jadi grup/tab terpisah di
   * dalamnya — jadi nominal "Top Up 50.000" tetap jelas milik dompet mana.
   */
  {
    id: 'emoney',
    name: 'E-Wallet',
    desc: 'Top up e-wallet lebih praktis',
    iconName: 'account_balance_wallet',
    iconBg: '#E8EEF7',
    iconColor: '#0B5FA5',
    field: {
      label: 'Nomor HP / ID E-Wallet',
      ph: '08xxxxxxxxxx',
      hint: 'Gunakan nomor HP terdaftar di aplikasi e-wallet; untuk e-Toll isi 16 digit nomor kartu.'
    },
    admin: 1500,
    groups: [
      {
        name: 'GoPay',
        items: [
          { l: 'Top Up 10.000', d: 'GoPay', p: 11500 },
          { l: 'Top Up 20.000', d: 'GoPay', p: 21500 },
          { l: 'Top Up 25.000', d: 'GoPay', p: 26500 },
          { l: 'Top Up 50.000', d: 'GoPay', p: 51500 },
          { l: 'Top Up 75.000', d: 'GoPay', p: 76500 },
          { l: 'Top Up 100.000', d: 'GoPay', p: 101500 },
          { l: 'Top Up 150.000', d: 'GoPay', p: 151500 },
          { l: 'Top Up 200.000', d: 'GoPay', p: 201500 },
          { l: 'Top Up 300.000', d: 'GoPay', p: 301500 },
          { l: 'Top Up 500.000', d: 'GoPay', p: 501500 },
          { l: 'Top Up 1.000.000', d: 'GoPay', p: 1001500 }
        ]
      },
      {
        name: 'OVO',
        items: [
          { l: 'Top Up 10.000', d: 'OVO', p: 11500 },
          { l: 'Top Up 20.000', d: 'OVO', p: 21500 },
          { l: 'Top Up 25.000', d: 'OVO', p: 26500 },
          { l: 'Top Up 50.000', d: 'OVO', p: 51500 },
          { l: 'Top Up 75.000', d: 'OVO', p: 76500 },
          { l: 'Top Up 100.000', d: 'OVO', p: 101500 },
          { l: 'Top Up 150.000', d: 'OVO', p: 151500 },
          { l: 'Top Up 200.000', d: 'OVO', p: 201500 },
          { l: 'Top Up 300.000', d: 'OVO', p: 301500 },
          { l: 'Top Up 500.000', d: 'OVO', p: 501500 },
          { l: 'Top Up 1.000.000', d: 'OVO', p: 1001500 }
        ]
      },
      {
        name: 'DANA',
        items: [
          { l: 'Top Up 10.000', d: 'DANA', p: 11500 },
          { l: 'Top Up 20.000', d: 'DANA', p: 21500 },
          { l: 'Top Up 25.000', d: 'DANA', p: 26500 },
          { l: 'Top Up 50.000', d: 'DANA', p: 51500 },
          { l: 'Top Up 75.000', d: 'DANA', p: 76500 },
          { l: 'Top Up 100.000', d: 'DANA', p: 101500 },
          { l: 'Top Up 150.000', d: 'DANA', p: 151500 },
          { l: 'Top Up 200.000', d: 'DANA', p: 201500 },
          { l: 'Top Up 300.000', d: 'DANA', p: 301500 },
          { l: 'Top Up 500.000', d: 'DANA', p: 501500 },
          { l: 'Top Up 1.000.000', d: 'DANA', p: 1001500 }
        ]
      },
      {
        name: 'ShopeePay',
        items: [
          { l: 'Top Up 10.000', d: 'ShopeePay', p: 11500 },
          { l: 'Top Up 20.000', d: 'ShopeePay', p: 21500 },
          { l: 'Top Up 25.000', d: 'ShopeePay', p: 26500 },
          { l: 'Top Up 50.000', d: 'ShopeePay', p: 51500 },
          { l: 'Top Up 75.000', d: 'ShopeePay', p: 76500 },
          { l: 'Top Up 100.000', d: 'ShopeePay', p: 101500 },
          { l: 'Top Up 150.000', d: 'ShopeePay', p: 151500 },
          { l: 'Top Up 200.000', d: 'ShopeePay', p: 201500 },
          { l: 'Top Up 300.000', d: 'ShopeePay', p: 301500 },
          { l: 'Top Up 500.000', d: 'ShopeePay', p: 501500 },
          { l: 'Top Up 1.000.000', d: 'ShopeePay', p: 1001500 }
        ]
      },
      {
        name: 'LinkAja',
        items: [
          { l: 'Top Up 10.000', d: 'LinkAja', p: 11500 },
          { l: 'Top Up 20.000', d: 'LinkAja', p: 21500 },
          { l: 'Top Up 25.000', d: 'LinkAja', p: 26500 },
          { l: 'Top Up 50.000', d: 'LinkAja', p: 51500 },
          { l: 'Top Up 75.000', d: 'LinkAja', p: 76500 },
          { l: 'Top Up 100.000', d: 'LinkAja', p: 101500 },
          { l: 'Top Up 150.000', d: 'LinkAja', p: 151500 },
          { l: 'Top Up 200.000', d: 'LinkAja', p: 201500 },
          { l: 'Top Up 300.000', d: 'LinkAja', p: 301500 },
          { l: 'Top Up 500.000', d: 'LinkAja', p: 501500 },
          { l: 'Top Up 1.000.000', d: 'LinkAja', p: 1001500 }
        ]
      },
      {
        name: 'e-Toll',
        items: [
          { l: 'e-Toll 50.000', d: 'Mandiri e-Money / TapCash / Flazz', p: 51500 },
          { l: 'e-Toll 100.000', d: 'Mandiri e-Money / TapCash / Flazz', p: 101500 },
          { l: 'e-Toll 200.000', d: 'Mandiri e-Money / TapCash / Flazz', p: 201500 }
        ]
      }
    ]
  },
  {
    id: 'multi',
    name: 'Multifinance',
    desc: 'Bayar cicilan motor, mobil, dll',
    iconName: 'directions_car',
    iconBg: '#FFF3E0',
    iconColor: '#EA580C',
    field: {
      label: 'Nomor Kontrak Perjanjian',
      ph: '001234567890',
      hint: 'Nomor kontrak tertera pada buku angsuran nasabah.'
    },
    admin: 3500,
    groups: [
      {
        name: 'Angsuran Kendaraan',
        items: [
          { l: 'FIF Group', d: 'Angsuran motor Honda', p: 853500 },
          { l: 'Adira Finance', d: 'Angsuran motor / mobil', p: 1253500 },
          { l: 'BAF', d: 'Angsuran motor Yamaha', p: 753500 },
          { l: 'WOM Finance', d: 'Angsuran pembiayaan motor', p: 703500 }
        ]
      },
      {
        name: 'Pembiayaan & Paylater',
        items: [
          { l: 'Home Credit', d: 'Cicilan gadget & elektronik', p: 453500 },
          { l: 'Kredivo', d: 'Tagihan cicilan paylater', p: 353500 },
          { l: 'Akulaku', d: 'Tagihan belanja kredit', p: 303500 },
          { l: 'Tagihan Berjalan', d: 'Sesuai kontrak perjanjian', p: 0, variable: true }
        ]
      }
    ]
  }
];
