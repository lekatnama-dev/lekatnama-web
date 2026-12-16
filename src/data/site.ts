export interface ProductItem {
  id: string;
  name: string;
  shortName?: string;
  status: 'Dalam Pembangunan' | 'Perancangan Masa Hadapan';
  isActiveFocus: boolean;
  slogan?: string;
  summary: string;
  highlights: string[];
  href?: string;
  iconPath?: string;
}

export const SITE = {
  companyName: 'LEKAT NAMA Enterprise',
  shortName: 'LEKAT NAMA',
  founder: 'Mohd Taufiq',
  slogan: 'Lebarkan Ningrat!',
  domain: 'https://lekatnama.com',
  email: 'pandaibuka@lekatnama.com',
  market: 'Malaysia',
  locale: 'ms_MY',
  language: 'ms-MY',
  logoPath: '/images/lekatnama-logo.png',
  description:
    'LEKAT NAMA Enterprise ialah syarikat pembangunan teknologi, perisian dan automasi Malaysia. Pencipta Pandai Buka — aplikasi Android Learn-to-Earn untuk keluarga Malaysia.',
} as const;

export const NAV_LINKS = [
  { label: 'Utama', href: '/' },
  { label: 'Tentang Kami', href: '/tentang-kami' },
  { label: 'Produk', href: '/produk' },
  { label: 'Pandai Buka', href: '/pandai-buka' },
  { label: 'Blog', href: '/blog' },
  { label: 'Hubungi', href: '/hubungi' },
] as const;

export const PANDAI_BUKA: ProductItem = {
  id: 'pandai-buka',
  name: 'Pandai Buka',
  status: 'Dalam Pembangunan',
  isActiveFocus: true,
  slogan: 'Cinta Masa . Cipta Sarjana',
  summary:
    'Aplikasi Android Learn-to-Earn yang menggabungkan kawalan ibu bapa dan ganjaran masa skrin pendidikan untuk kanak-kanak berumur 7 hingga 12 tahun, dimulakan dengan MVP Matematik Tahun 1–3 selaras kurikulum KSSR.',
  highlights: [
    'Konsep Learn-to-Earn: anak menyelesaikan latihan pembelajaran untuk memperoleh masa skrin terurus.',
    'Kawalan ibu bapa yang telus bagi membantu membina disiplin digital sihat di rumah.',
    'Sasaran umur 7–12 tahun dengan fokus MVP awal subjek Matematik Tahun 1–3 selaras KSSR.',
    'Dibangunkan khas untuk platform Android dan konteks keluarga di Malaysia.',
  ],
  href: '/pandai-buka',
  iconPath: '/images/pb-icon.png',
};

export const FUTURE_PRODUCTS: ProductItem[] = [
  {
    id: 'sme-star',
    name: 'SME-Star (SEMESTA)',
    status: 'Perancangan Masa Hadapan',
    isActiveFocus: false,
    summary:
      'Konsep penyelesaian automasi jualan dan pemasaran bagi membantu perniagaan kecil dan sederhana (PKS) di Malaysia mengurus saluran pelanggan dengan lebih tersusun.',
    highlights: [
      'Masih di peringkat perancangan konseptual.',
      'Belum tersedia secara komersial.',
    ],
  },
  {
    id: 'sme-gah',
    name: 'SME-Gah (SEMEGAH)',
    status: 'Perancangan Masa Hadapan',
    isActiveFocus: false,
    summary:
      'Konsep automasi perakaunan dan e-Invoicing yang direka untuk memudahkan pematuhan rekod kewangan usahawan dan PKS Malaysia.',
    highlights: [
      'Masih di peringkat perancangan konseptual.',
      'Belum tersedia secara komersial.',
    ],
  },
  {
    id: 'sme-ja',
    name: 'SME-Ja (SEMEJA)',
    status: 'Perancangan Masa Hadapan',
    isActiveFocus: false,
    summary:
      'Konsep sistem pengurusan afiliasi dan rujukan bagi menyokong pertumbuhan jaringan rakan niaga PKS secara telus.',
    highlights: [
      'Masih di peringkat perancangan konseptual.',
      'Belum tersedia secara komersial.',
    ],
  },
];
