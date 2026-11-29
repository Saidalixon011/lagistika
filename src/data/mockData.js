export const telegramChannels = [
  {
    id: 'tg-list-1',
    name: 'Telegram Papa #1 (Xalqaro Yuklar)',
    handle: 'addlist/E9jzQchK60Y2ZjNi',
    url: 'https://t.me/addlist/E9jzQchK60Y2ZjNi',
    avatarText: 'P1',
    unreadCount: 12,
    time: 'Hozir',
    lastMessage: 'Telegram kanal oqimi: Yevropa — MDH yuklari faol',
  },
  {
    id: 'tg-list-2',
    name: 'Telegram Papa #2 (Fura & Tent Birja)',
    handle: 'addlist/8udTD2dLVkg0MjYy',
    url: 'https://t.me/addlist/8udTD2dLVkg0MjYy',
    avatarText: 'P2',
    unreadCount: 9,
    time: 'Hozir',
    lastMessage: 'Telegram kanal oqimi: Turkiya — Markaziy Osiyo',
  },
  {
    id: 'tg-list-3',
    name: 'Telegram Papa #3 (Express Logistika)',
    handle: 'addlist/ILdoxmzs1WE2NWIy',
    url: 'https://t.me/addlist/ILdoxmzs1WE2NWIy',
    avatarText: 'P3',
    unreadCount: 14,
    time: 'Hozir',
    lastMessage: 'Telegram kanal oqimi: Xitoy — O‘zbekiston yo‘nalishlari',
  },
  {
    id: 'tg-list-4',
    name: 'Telegram Papa #4 (MDH & Eron Yuklar)',
    handle: 'addlist/_i7riJupfo8wNmUy',
    url: 'https://t.me/addlist/_i7riJupfo8wNmUy',
    avatarText: 'P4',
    unreadCount: 7,
    time: 'Hozir',
    lastMessage: 'Telegram kanal oqimi: Rossiya — Eron — O‘zbekiston',
  },
  {
    id: 'tg-list-5',
    name: 'Telegram Papa #5 (Global Transport)',
    handle: 'addlist/cI22UnY_7a84ODI6',
    url: 'https://t.me/addlist/cI22UnY_7a84ODI6',
    avatarText: 'P5',
    unreadCount: 11,
    time: 'Hozir',
    lastMessage: 'Telegram kanal oqimi: BAA — Yevropa — MDH',
  },
];

const COUNTRIES_CITIES = [
  { country: "O'zbekiston", region: 'Toshkent', city: 'Toshkent' },
  { country: "O'zbekiston", region: 'Samarqand', city: 'Samarqand' },
  { country: "O'zbekiston", region: 'Farg‘ona', city: 'Qo‘qon' },
  { country: "O'zbekiston", region: 'Andijon', city: 'Andijon' },
  { country: 'Rossiya', region: 'Moskva', city: 'Moskva' },
  { country: 'Rossiya', region: 'Tatariston', city: 'Qozon' },
  { country: 'Rossiya', region: 'Sverdlovsk', city: 'Yekaterinburg' },
  { country: 'Turkiya', region: 'Istanbul', city: 'Istanbul' },
  { country: 'Turkiya', region: 'Bursa', city: 'Bursa' },
  { country: 'Xitoy', region: 'Shinjon', city: 'Urumchi' },
  { country: 'Xitoy', region: 'Guandun', city: 'Guanchjou' },
  { country: 'Qozog‘iston', region: 'Olmaota', city: 'Olmaota' },
  { country: 'Qozog‘iston', region: 'Turkiston', city: 'Chimkent' },
  { country: 'Germaniya', region: 'Berlin', city: 'Berlin' },
  { country: 'Polsha', region: 'Mazoviya', city: 'Varshava' },
  { country: 'Eron', region: 'Tehron', city: 'Tehron' },
  { country: 'BAA', region: 'Dubay', city: 'Dubay' },
];

const CARGO_TYPES = [
  'Sanoat uskunalari',
  'To‘qimachilik mahsulotlari',
  'Elektronika va qismlar',
  'Qurilish materiallari',
  'Oziq-ovqat mahsulotlari',
  'Avto ehtiyot qismlar',
  'Kimyoviy xomashyo',
  'Qishloq xo‘jaligi mahsuloti',
  'Mebel va jihozlar',
  'Tibbiy uskunalar',
];

const TRANSPORTS = ['Fura', 'Tent', 'Refrijerator', 'Konteyner', 'Bort'];

const OPERATORS = [
  '90', '91', '93', '94', '95', '97', '98', '99',
  '88', '77', '71', '50', '33', '20',
];

export function generateUniqueTelegramCargo(sequenceNumber) {
  const safeIndex = Math.max(1, Number(sequenceNumber) || 1);
  const channel = telegramChannels[safeIndex % telegramChannels.length];

  const fromIdx =
    (safeIndex * 3 + Math.floor(safeIndex / 7)) % COUNTRIES_CITIES.length;
  let toIdx = (safeIndex * 5 + 2) % COUNTRIES_CITIES.length;
  if (toIdx === fromIdx) {
    toIdx = (fromIdx + 1) % COUNTRIES_CITIES.length;
  }

  const from = COUNTRIES_CITIES[fromIdx];
  const to = COUNTRIES_CITIES[toIdx];
  const cargoType = CARGO_TYPES[(safeIndex * 7) % CARGO_TYPES.length];
  const transportType = TRANSPORTS[(safeIndex * 11) % TRANSPORTS.length];
  const weightTons = 5 + ((safeIndex * 13) % 21);
  const priceUsd = 1800 + ((safeIndex * 197) % 6200);
  const op = OPERATORS[safeIndex % OPERATORS.length];
  const p1 = String(100 + ((safeIndex * 37) % 899)).padStart(3, '0');
  const p2 = String(10 + ((safeIndex * 23) % 89)).padStart(2, '0');
  const p3 = String(10 + ((safeIndex * 41) % 89)).padStart(2, '0');

  return {
    id: `tg-cargo-${safeIndex}`,
    seqNumber: safeIndex,
    channelId: channel.id,
    channelName: channel.name,
    channelUrl: channel.url,
    ownerName: `${from.city} Logistika #${safeIndex}`,
    fromCountry: from.country,
    fromRegion: from.region,
    fromCity: from.city,
    toCountry: to.country,
    toRegion: to.region,
    toCity: to.city,
    cargoType,
    weight: `${weightTons} tonna`,
    transportType,
    price: `$${priceUsd.toLocaleString('en-US')}`,
    status: 'Yangi',
    timeAgo: 'Hozir (1s)',
    phone: `+998 ${op} ${p1} ${p2} ${p3}`,
    messages: [
      {
        id: `m-${safeIndex}-1`,
        sender: 'owner',
        text: `Telegram kanal xabari #${safeIndex}: ${from.country} (${from.city}) -> ${to.country} (${to.city}). Yuk: ${cargoType}, ${weightTons}t, ${transportType}. Narx: $${priceUsd.toLocaleString('en-US')}.`,
        time: 'Hozir',
      },
    ],
  };
}

export function buildInitialTelegramCargos(count = 24) {
  const list = [];
  for (let i = count; i >= 1; i -= 1) {
    list.push(generateUniqueTelegramCargo(i));
  }
  return list;
}

export const driversData = [
  {
    id: 1,
    fullName: 'Jasur Karimov',
    phone: '90 123 45 67',
    country: "O'zbekiston",
    region: 'Toshkent',
    city: 'Toshkent shahri',
    truckType: 'Fura / Tent',
    truckNumber: '01 A 777 AA',
    status: 'Bo‘sh',
    rating: 4.9,
    completedTrips: 48,
    notes: 'Xalqaro qatnov tajribasi mavjud.',
  },
  {
    id: 2,
    fullName: 'Bekzod Tursunov',
    phone: '91 234 56 78',
    country: 'Turkiya',
    region: 'Istanbul',
    city: 'Istanbul',
    truckType: 'Refrijerator',
    truckNumber: '34 TR 505 BB',
    status: 'Yo‘lda',
    rating: 4.8,
    completedTrips: 36,
    notes: 'Turkiya — MDH yo‘nalishida ishlaydi.',
  },
];

export const debtorsData = [
  {
    id: 1,
    fullName: 'Alisher Rustamov',
    phone: '90 555 11 22',
    country: "O'zbekiston",
    region: 'Samarqand',
    city: 'Samarqand',
    debtAmount: '$1,450',
    status: 'Kutilmoqda',
    dueDate: '2026-12-05',
    reason: 'Yuk tashish haqi kechiktirilgan.',
  },
];

export const mechanicsData = [
  {
    id: 1,
    fullName: 'Usta Valijon Servis',
    phone: '90 888 99 00',
    country: "O'zbekiston",
    region: 'Toshkent',
    city: 'Toshkent',
    specialty: 'Fura dvigatel va tormoz tizimi',
    address: 'Sergeli avtomobil bozori yaqini',
    rating: 4.9,
  },
];

export const locationsData = [
  {
    id: 1,
    country: "O'zbekiston",
    region: 'Toshkent',
    city: 'Toshkent',
    hubName: 'Toshkent Logistika Terminali',
    activeCargos: 18,
  },
  {
    id: 2,
    country: 'Turkiya',
    region: 'Istanbul',
    city: 'Istanbul',
    hubName: 'Istanbul Xalqaro Yuk Markazi',
    activeCargos: 14,
  },
];