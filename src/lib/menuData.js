export const INITIAL_TODAY_MENU = {
  dateLabel: new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }),
  title: 'Spesial Menu Hari Ini',
  subtitle: 'Diperbarui oleh Admin setiap hari — siap dipesan langsung ke keranjang.',
  items: [
    {
      id: 'today-1',
      name: 'Nasi Campur Bali Spesial',
      category: 'Food',
      price: 38000,
      badge: 'Chef Special',
      description: 'Ayam suwir betutu, sate lilit, lawar kacang panjang, telur pindang, dan sambal matah segar.',
      imageEmoji: '🍛',
      accentBg: 'from-amber-100 to-orange-100',
    },
    {
      id: 'today-2',
      name: 'Iced Matcha Oat Latte',
      category: 'Beverage',
      price: 28000,
      badge: 'Daily Pick',
      description: 'Matcha ceremonial Uji Jepang dengan susu oat creamy dan es batu kristal.',
      imageEmoji: '🍵',
      accentBg: 'from-emerald-100 to-teal-100',
    },
    {
      id: 'today-3',
      name: 'Mie Goreng Kecombrang',
      category: 'Food',
      price: 32000,
      badge: 'Hari Ini',
      description: 'Mie telur artisanal tumis bumbu kecombrang harum, sayuran renyah, dan ayam panggang.',
      imageEmoji: '🍜',
      accentBg: 'from-rose-100 to-amber-100',
    },
  ],
};

export const PERPETUAL_MENUS = [
  {
    id: 'perm-food-1',
    name: 'Nasi Goreng Kampung Asap',
    category: 'Food',
    price: 34000,
    isAlwaysAvailable: true,
    description: 'Nasi goreng bumbu terasi bakar, telur mata sapi, acar segar, dan kerupuk udang.',
    imageEmoji: '🍳',
    accentBg: 'from-orange-100 to-amber-100',
  },
  {
    id: 'perm-food-2',
    name: 'Ayam Bakar Madu Rempah',
    category: 'Food',
    price: 42000,
    isAlwaysAvailable: true,
    description: 'Potongan ayam pilihan yang dimarinasi madu & rempah, dibakar sempurna dengan sambal terasi.',
    imageEmoji: '🍗',
    accentBg: 'from-amber-100 to-yellow-100',
  },
  {
    id: 'perm-food-3',
    name: 'Beef Teriyaki Rice Bowl',
    category: 'Food',
    price: 46000,
    isAlwaysAvailable: true,
    description: 'Irisan daging sapi gurih manis saus teriyaki, wijen sangrai, dan brokoli kukus.',
    imageEmoji: '🥩',
    accentBg: 'from-red-100 to-orange-100',
  },
  {
    id: 'perm-food-4',
    name: 'Crispy Chicken Sandwich',
    category: 'Food',
    price: 36000,
    isAlwaysAvailable: true,
    description: 'Roti brioche panggang dengan ayam krispi, selada segar, dan saus garlic mayo.',
    imageEmoji: '🥪',
    accentBg: 'from-yellow-100 to-lime-100',
  },
  {
    id: 'perm-bev-1',
    name: 'Kopi Susu Gula Aren',
    category: 'Beverage',
    price: 24000,
    isAlwaysAvailable: true,
    description: 'Espresso blend arabika-robusta, susu segar dingin, dan gula aren asli.',
    imageEmoji: '🧋',
    accentBg: 'from-amber-100 to-stone-200',
  },
  {
    id: 'perm-bev-2',
    name: 'Es Jeruk Nipis Mint',
    category: 'Beverage',
    price: 19000,
    isAlwaysAvailable: true,
    description: 'Perasan jeruk nipis segar, daun mint, dan madu alami yang menyegarkan.',
    imageEmoji: '🍹',
    accentBg: 'from-lime-100 to-emerald-100',
  },
  {
    id: 'perm-bev-3',
    name: 'Hot Cappuccino Classic',
    category: 'Beverage',
    price: 26000,
    isAlwaysAvailable: true,
    description: 'Shot espresso seimbang dengan microfoam susu hangat yang lembut.',
    imageEmoji: '☕',
    accentBg: 'from-stone-200 to-amber-100',
  },
  {
    id: 'perm-bev-4',
    name: 'Mango Passion Sparkler',
    category: 'Beverage',
    price: 25000,
    isAlwaysAvailable: true,
    description: 'Puree mangga & markisa dengan soda dingin yang segar.',
    imageEmoji: '🥭',
    accentBg: 'from-yellow-100 to-orange-100',
  },
];

export const INITIAL_HISTORY = [
  {
    id: 'ORD-2026-0089',
    date: '08 Des 2026 • 12:15',
    status: 'Selesai',
    items: [
      { name: 'Nasi Goreng Kampung Asap', qty: 1, price: 34000 },
      { name: 'Kopi Susu Gula Aren', qty: 1, price: 24000 },
    ],
    total: 58000,
  },
  {
    id: 'ORD-2026-0084',
    date: '05 Des 2026 • 18:40',
    status: 'Selesai',
    items: [
      { name: 'Ayam Bakar Madu Rempah', qty: 2, price: 42000 },
      { name: 'Es Jeruk Nipis Mint', qty: 2, price: 19000 },
    ],
    total: 122000,
  },
];

export const DEFAULT_USER = {
  name: 'Raka Pratama',
  role: 'Admin & Member',
  email: 'raka.pratama@example.com',
  phone: '+62 812-3456-7890',
  location: 'Kuta Selatan, Bali',
  avatarUrl: '',
};

export function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}
