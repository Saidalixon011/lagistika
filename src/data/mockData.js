export const TELEGRAM_FOLDER_LINKS = [
  'https://t.me/addlist/E9jzQchK60Y2ZjNi',
  'https://t.me/addlist/8udTD2dLVkg0MjYy',
  'https://t.me/addlist/ILdoxmzs1WE2NWIy',
  'https://t.me/addlist/_i7riJupfo8wNmUy',
  'https://t.me/addlist/cI22UnY_7a84ODI6',
];

const CHANNEL_TITLES = [
  'Xalqaro Yuklar',
  'Fura & Tent Birja',
  'Express Logistika',
  'MDH & Yevropa Yuk',
  'Global Transport',
  'Silk Road Cargo',
  'EuroAsia Freight',
  'TransLogistik Live',
  'Tir & Refrijerator',
  'MegaYuk Markazi',
];

const CHANNEL_CODES = [
  'UZ-TR', 'UZ-RU', 'UZ-EU', 'UZ-CN', 'UZ-KZ',
  'UZ-AE', 'UZ-IR', 'UZ-DE', 'UZ-PL', 'UZ-US',
];

export const telegramChannels = Array.from({ length: 520 }, (_, idx) => {
  const num = idx + 1;
  const folderUrl = TELEGRAM_FOLDER_LINKS[idx % TELEGRAM_FOLDER_LINKS.length];
  const title = CHANNEL_TITLES[idx % CHANNEL_TITLES.length];
  const code = CHANNEL_CODES[Math.floor(idx / 10) % CHANNEL_CODES.length];

  return {
    id: `tg-channel-${num}`,
    number: num,
    name: `@nexlog_${code.toLowerCase().replace('-', '_')}_${num} (${title})`,
    handle: `nexlog_channel_${num}`,
    url: folderUrl,
    avatarText: `K${num}`,
    unreadCount: (num % 19) + 1,
    time: 'Hozir',
    lastMessage: `${title} #${num} • Jonli yuk oqimi`,
  };
});

export const WORLD_LOCATIONS = [
  { country: "O'zbekiston", region: 'Toshkent', city: 'Toshkent' },
  { country: "O'zbekiston", region: 'Samarqand', city: 'Samarqand' },
  { country: "O'zbekiston", region: 'Farg‘ona', city: 'Qo‘qon' },
  { country: "O'zbekiston", region: 'Andijon', city: 'Andijon' },
  { country: "O'zbekiston", region: 'Buxoro', city: 'Buxoro' },
  { country: 'Qozog‘iston', region: 'Olmaota', city: 'Olmaota' },
  { country: 'Qozog‘iston', region: 'Ostona', city: 'Ostona' },
  { country: 'Qozog‘iston', region: 'Turkiston', city: 'Chimkent' },
  { country: 'Qirg‘iziston', region: 'Bishkek', city: 'Bishkek' },
  { country: 'Tojikiston', region: 'Dushanbe', city: 'Dushanbe' },
  { country: 'Rossiya', region: 'Moskva', city: 'Moskva' },
  { country: 'Rossiya', region: 'Sankt-Peterburg', city: 'Sankt-Peterburg' },
  { country: 'Rossiya', region: 'Tatariston', city: 'Qozon' },
  { country: 'Rossiya', region: 'Sverdlovsk', city: 'Yekaterinburg' },
  { country: 'Belarus', region: 'Minsk', city: 'Minsk' },
  { country: 'Ozarbayjon', region: 'Boku', city: 'Boku' },
  { country: 'Gruziya', region: 'Tbilisi', city: 'Tbilisi' },
  { country: 'Germaniya', region: 'Berlin', city: 'Berlin' },
  { country: 'Germaniya', region: 'Gamburg', city: 'Gamburg' },
  { country: 'Polsha', region: 'Mazoviya', city: 'Varshava' },
  { country: 'Litva', region: 'Vilnyus', city: 'Vilnyus' },
  { country: 'Italiya', region: 'Lombardiya', city: 'Milan' },
  { country: 'Fransiya', region: 'Il-de-Frans', city: 'Parij' },
  { country: 'Niderlandiya', region: 'Rotterdam', city: 'Rotterdam' },
  { country: 'Turkiya', region: 'Istanbul', city: 'Istanbul' },
  { country: 'Turkiya', region: 'Bursa', city: 'Bursa' },
  { country: 'Turkiya', region: 'Mersin', city: 'Mersin' },
  { country: 'BAA', region: 'Dubay', city: 'Dubay' },
  { country: 'Saudiya Arabistoni', region: 'Ar-Riyod', city: 'Ar-Riyod' },
  { country: 'Eron', region: 'Tehron', city: 'Tehron' },
  { country: 'Xitoy', region: 'Shinjon', city: 'Urumchi' },
  { country: 'Xitoy', region: 'Guandun', city: 'Guanchjou' },
  { country: 'Xitoy', region: 'Shanxay', city: 'Shanxay' },
  { country: 'Janubiy Koreya', region: 'Seul', city: 'Seul' },
  { country: 'Yaponiya', region: 'Tokio', city: 'Tokio' },
  { country: 'AQSH', region: 'Nyu-York', city: 'Nyu-York' },
  { country: 'Kanada', region: 'Ontario', city: 'Toronto' },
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
  '88', '87', '77', '71', '55', '50', '33', '20',
];

export function generateUniqueTelegramCargo(sequenceNumber, forcedChannelId = null) {
  const safeIndex = Math.max(1, Number(sequenceNumber) || 1);
  const channel =
    telegramChannels.find((c) => c.id === forcedChannelId) ||
    telegramChannels[(safeIndex - 1) % telegramChannels.length];

  const fromIdx =
    (safeIndex * 7 + Math.floor(safeIndex / 9)) % WORLD_LOCATIONS.length;
  let toIdx = (safeIndex * 13 + 4) % WORLD_LOCATIONS.length;
  if (toIdx === fromIdx) {
    toIdx = (fromIdx + 1) % WORLD_LOCATIONS.length;
  }

  const from = WORLD_LOCATIONS[fromIdx];
  const to = WORLD_LOCATIONS[toIdx];
  const cargoType = CARGO_TYPES[(safeIndex * 7) % CARGO_TYPES.length];
  const transportType = TRANSPORTS[(safeIndex * 11) % TRANSPORTS.length];
  const weightTons = 5 + ((safeIndex * 13) % 21);
  const priceValue = 1600 + ((safeIndex * 197) % 7400);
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
    priceValue,
    price: `$${priceValue.toLocaleString('en-US')}`,
    status: 'Yangi',
    timeAgo: 'Hozir (Telegram)',
    phone: `+998 ${op} ${p1} ${p2} ${p3}`,
    messages: [
      {
        id: `m-${safeIndex}-1`,
        sender: 'owner',
        text: `${channel.name} #${safeIndex}: ${from.country} (${from.city}) → ${to.country} (${to.city}). Yuk: ${cargoType}, ${weightTons}t, ${transportType}. Narx: $${priceValue.toLocaleString('en-US')}.`,
        time: 'Hozir',
      },
    ],
  };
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