import { CatalogFrameData } from '@/types';

/** Nama kategori katalog (urutan 0..5). */
export const CATALOG_CATEGORIES = [
  'Hero Comic',
  'Anime Vibes',
  'Kawaii Pastel',
  'Retro & Y2K',
  'Aesthetic',
  'Event & Seasonal',
];

type Row = [number, string, string, string, string, string, string, number, string, string, string, string, 'h' | 's' | 'm'];

// [kategori, nama, warna1, warna2, pola, warnaPola, bentukSlot, jumlahSlot, border, warnaTeks, judul, dekorasi, font]
const RAW: Row[] = [
  [0,'Crimson Web','#d7142a','#6e0a1a','dots','#ff8a95','round',4,'#111','#fff','WEB SLINGER','POW! 🕷️ 🕸️ BAM! 🕸️ 💥','h'],
  [0,'Neon City Hero','#0b1d5c','#c8102e','speed','#ffffff','rect',3,'#fff','#ffd400','CITY HERO','🦸 ZAP! 🌆 ⭐ 💫 WOW!','h'],
  [0,'Armor Gold','#8c0f1e','#e0a526','grid','#ffe58a','cut',4,'#ffd34d','#fff','POWER SUIT','🤖 ⚙️ 💥 ⚡ 🔧 BOOM!','h'],
  [0,'Thunder Realm','#16205e','#5a7bff','spark','#cfe0ff','oval',3,'#e8eeff','#ffd400','THUNDER','⚡ 🔨 ⚡ ZAP! ⚡ 🌩️','h'],
  [0,'Giant Rage','#3a1466','#38a832','dots','#9bf18d','round',4,'#1d5a18','#c6ff6b','SMASH!','💪 SMASH! 💥 🟢 💥 POW!','h'],
  [0,'Night Guardian','#0b0b10','#f2c200','stripes','#f2c200','cut',4,'#f2c200','#f2c200','DARK NIGHT','🦇 🌃 🦇 BAM! 🌙 🦇','h'],
  [0,'Star Shield','#0d2f8f','#c8102e','stars','#ffffff','circle',3,'#fff','#fff','STAR SHIELD','⭐ 🛡️ ⭐ 💥 ⭐ POW!','h'],
  [0,'Cosmic Squad','#1a0b40','#6a2bd0','stars','#ffd8ff','oval',4,'#ff9be8','#ffe14d','COSMIC SQUAD','🚀 🪐 ☄️ ✨ 🌌 ZOOM!','h'],
  [0,'Super Burst','#ffd400','#ff3b30','sun','#fff3a0','round',3,'#111','#111','SUPER STAR','WOW! ⭐ 💥 POW! ⭐ 🦸','h'],
  [1,'Hunter Corps','#14a06a','#0a2a1e','checker','#101010','torn',3,'#0b3d2a','#fff','HUNTER CORPS','🗡️ 🌊 🎭 ⚔️ 🔥 OMG!','h'],
  [1,'Cursed Energy','#0f0a24','#3b1f7a','spark','#8ea2ff','cut',4,'#7c5cff','#d8ccff','CURSED ENERGY','👁️ 🌀 ✦ 🖐️ 👹 DOMAIN!','h'],
  [1,'Pirate Crew','#f0d9a8','#3d93c9','wave','#ffffff','torn',3,'#7a4a1c','#7a1010','PIRATE CREW','☠️ ⚓ 🍖 🏴‍☠️ 🧭 YOSH!','h'],
  [1,'Ninja Way','#ff8a1f','#c24400','tri','#ffd08a','circle',3,'#222','#fff','NINJA WAY','🥷 🍥 ⭐ 🍜 💨 HYAH!','h'],
  [1,'Trainer Battle','#ee2b2b','#f8f8f8','dots','#ffffff','circle',4,'#111','#111','GOTTA WIN','🔴 ⚡ 🌟 ⚪ 🎒 GO!','h'],
  [1,'Mecha Pilot','#06121f','#0e5a6b','grid','#2ef2ff','cut',4,'#2ef2ff','#2ef2ff','MECHA PILOT','🤖 🚀 ⚙️ 🛰️ ⚡ LAUNCH!','m'],
  [1,'Spirit Forest','#b7e6a5','#2f8f6a','sakura','#ffffff','torn',3,'#1f5f45','#fff','Spirit Forest','🍃 🐉 🌿 🍄 ☁️ 🌸','s'],
  [1,'Volley Spike','#ff7a00','#111111','speed','#ffffff','rect',4,'#fff','#fff','SPIKE!','🏐 🔥 💦 🏆 🏐 GO!','h'],
  [1,'Kimono Blossom','#f9c6d3','#e8788f','wave','#ffffff','round',3,'#b84a63','#fff','Kimono Blossom','🌸 🎋 🏮 🌸 🎎 KAWAII!','s'],
  [2,'Bubblegum Hearts','#ffc2e0','#ff8fc7','hearts','#ffffff','heart',3,'#ff5fae','#fff','Bubblegum','💖 🎀 💗 🍬 🎀 💕','s'],
  [2,'Cotton Candy','#c9b6ff','#ffc6e8','dots','#ffffff','round',4,'#9b7dff','#fff','Cotton Candy','☁️ 🍭 ✨ 🌈 ☁️ 🍡','s'],
  [2,'Bunny Mochi','#fff0f5','#ffd1dc','dots','#ffb3c6','oval',3,'#ff9fb5','#e0607e','Bunny Mochi','🐰 🍡 🥕 🌸 🐰 💞','s'],
  [2,'Strawberry Milk','#ffe4ea','#ff9aa8','cross','#ffffff','round',4,'#ff6f86','#fff','Strawberry','🍓 🥛 🍓 🎀 🍓 💗','s'],
  [2,'Kitty Cafe','#fff3d6','#ffcf8a','stripes','#ffffff','round',3,'#d98a3d','#8a4a12','Kitty Cafe','🐱 ☕ 🐾 🧁 🐾 🐟','s'],
  [2,'Panda Bamboo','#e8f7e0','#9fd88f','stripes','#ffffff','circle',3,'#2d5a2a','#2d5a2a','Panda Party','🐼 🎋 🐼 🍃 🐼 🎍','s'],
  [2,'Lemon Soda','#fff7a8','#ffe14d','dots','#ffffff','round',4,'#f2b800','#c47a00','Lemon Soda','🍋 🥤 🫧 🍋 ☀️ 🍹','s'],
  [2,'Rainbow Unicorn','#e6d4ff','#bfe9ff','stars','#ffffff','arch',3,'#b07cff','#fff','Unicorn','🦄 🌈 ⭐ 🦄 💫 ✨','s'],
  [3,'Pixel Arcade','#0b0b1e','#1c1c5a','grid','#3a3aff','rect',4,'#00ff9c','#00ff9c','PLAYER 1','👾 🕹️ 👾 GAME! 🎮 👾','m'],
  [3,'Vaporwave Sunset','#2b1055','#ff6ec7','sun','#ffd1f3','cut',3,'#00f0ff','#00f0ff','VAPORWAVE','🌴 🌅 💿 ✨ 🌴 VIBE!','m'],
  [3,'Disco Fever','#2a0a4a','#c0189c','dia','#ffd8ff','circle',4,'#ffd700','#ffd700','DISCO FEVER','🪩 🕺 💃 🪩 ✨ 🎶','h'],
  [3,'Y2K Chrome','#c9d6e8','#8fa5c9','cross','#ffffff','round',3,'#6b7fa8','#2a3a66','Y2K BABY','💿 🦋 ⭐ 💿 🦋 ✨','h'],
  [3,'Polaroid Vintage','#e9dcc3','#c9b38a','dots','#b59c6a','rect',4,'#fff','#6b5430','Memories 1998','📷 🎞️ 📼 📷 🎞️ 📻','s'],
  [3,'Memphis 90s','#fff04d','#ff5fa2','zig','#1a1a1a','round',4,'#1a1a1a','#1a1a1a','TOTALLY 90s','🔺 ⚡ 🟦 ✨ 🔴 WOW!','h'],
  [3,'Neon Karaoke','#12002b','#3d0a6b','notes','#ff4fd8','round',3,'#00f0ff','#ff4fd8','KARAOKE NIGHT','🎤 🎶 🎧 🎤 ✨ 🎵','h'],
  [3,'Retro Diner','#e63946','#f1faee','checker','#ffffff','round',3,'#1d3557','#1d3557','RETRO DINER','🍔 🥤 🍟 🍒 🥤 ⭐','h'],
  [4,'Minimal Cream','#f6f1e9','#e9e0d2','none','#ffffff','rect',4,'#2b2b2b','#2b2b2b','favorite moments','🤍 ✦ 🤍 ✦ 🤍 ✦','s'],
  [4,'Film Noir','#111111','#2b2b2b','stripes','#444444','rect',4,'#fff','#fff','CINEMA','🎞️ 🎬 🎞️ 🎥 🎞️ ✦','m'],
  [4,'Soft Sage','#d9e4d0','#aebfa0','dots','#f4f9ef','round',3,'#6f8a5d','#4a6340','sage and soul','🌿 🍃 🌱 🌿 🍃 🤍','s'],
  [4,'Dark Academia','#3b2a20','#1e1410','grid','#8a6a4a','arch',3,'#c9a46a','#e8cf9f','Dark Academia','📚 🕯️ 🪶 📖 🕰️ ✦','s'],
  [4,'Coquette Ribbon','#fff0f3','#ffd6df','hearts','#ffb3c1','round',4,'#ffb3c1','#d6607a','coquette','🎀 🩰 🎀 🌹 🎀 💌','s'],
  [4,'Photo Booth Mono','#f2f2f2','#dcdcdc','none','#ffffff','rect',4,'#111','#111','PHOTO BOOTH','🖤 ✦ 🤍 ✦ 🖤 ✦','m'],
  [4,'Sunset Boho','#ffd2a1','#e07a5f','wave','#fff2e0','arch',3,'#8c4a35','#6b2f1f','golden hour','🌅 🌾 🌻 🌵 🌾 ☀️','s'],
  [4,'Ocean Breeze','#bfe9ff','#4aa3d8','wave','#ffffff','oval',3,'#1f6fa3','#fff','ocean breeze','🌊 🐚 🐠 ⛵ 🐚 🌴','s'],
  [5,'Birthday Bash','#ff4fa3','#ffd23f','tri','#ffffff','round',4,'#fff','#fff','HAPPY BIRTHDAY','🎂 🎈 🎉 🎁 🎈 🥳','h'],
  [5,'Wedding Bliss','#fff8f0','#f4e3d3','hearts','#f2c9c9','arch',3,'#c9a46a','#9b7440','just married','💍 🕊️ 💐 🤍 💒 ✨','s'],
  [5,'Graduation Day','#14213d','#3a4f8f','stars','#fca311','rect',4,'#fca311','#fca311','CLASS OF 2026','🎓 📜 🎉 🎓 ⭐ 🏆','h'],
  [5,'Ramadan Kareem','#0b3d2e','#14715a','dia','#e5c767','arch',3,'#e5c767','#f4e3a1','Ramadan Kareem','🌙 ⭐ 🕌 🏮 🌙 ✨','s'],
  [5,'Merdeka 17 Agustus','#d90429','#ffffff','stars','#ffffff','round',3,'#d90429','#d90429','DIRGAHAYU RI','🇮🇩 🎆 ⭐ 🇮🇩 🎉 MERDEKA!','h'],
  [5,'Christmas Cheer','#b3122e','#0d5c3a','snow','#ffffff','round',3,'#fff','#fff','Merry Christmas','🎄 🎅 ⛄ 🎁 ❄️ 🔔','s'],
  [5,'Halloween Night','#1a0b2e','#ff7a00','moon','#ff9d3d','cut',4,'#ff7a00','#ffb866','TRICK OR TREAT','🎃 👻 🦇 🕸️ 🍬 BOO!','h'],
  [5,'Valentine Love','#ff4d6d','#ffb3c1','hearts','#ffffff','heart',3,'#fff','#fff','Be Mine','💘 💌 🌹 💖 💘 LOVE!','s'],
];

const hexLum = (hex: string): number => {
  const h = hex.replace('#', '');
  const r = parseInt(h.substring(0, 2), 16);
  const g = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
};

export const CATALOG_FRAMES: CatalogFrameData[] = RAW.map((r) => ({
  category: r[0],
  name: r[1],
  c1: r[2],
  c2: r[3],
  pattern: r[4],
  patternColor: r[5],
  shape: r[6],
  slots: r[7],
  borderColor: r[8],
  textColor: r[9],
  title: r[10],
  decorations: r[11],
  font: r[12],
}));

/** True jika kombinasi warna frame tergolong gelap. */
export const isCatalogDark = (f: CatalogFrameData): boolean =>
  hexLum(f.c1) < 0.5 && hexLum(f.c2) < 0.5;