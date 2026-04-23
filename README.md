# 📸 SnapStrip - Aesthetic Digital Photobooth

**SnapStrip** adalah platform digital photobooth premium yang memungkinkan pengguna membuat foto strip estetik secara instan langsung dari browser. Dirancang untuk memberikan pengalaman studio profesional dengan kemudahan akses tanpa perlu mengunduh aplikasi.

![SnapStrip Banner](/public/og-image.png)

## ✨ Fitur Unggulan

- **🚀 Instant Studio:** Editor drag-and-drop yang intuitif untuk menyusun memori kamu.
- **📷 Camera Mode:** Ambil foto langsung menggunakan webcam dengan fitur *countdown* otomatis.
- **🎨 Filter Kekinian:** Pilihan filter estetik mulai dari *Vintage, Kodak Chrome, Moody Blue,* hingga *Noir Cyan*.
- **🖼️ Bingkai Variatif:** Berbagai pilihan kategori bingkai (Minimalist, Cute, Retro, Gradient, dan Polaroid).
- **📝 Text & Sticker:** Personalisasi foto strip kamu dengan teks kustom dan koleksi stiker emoji yang lucu.
- **⚡ Super Responsive:** Pengalaman mulus baik di desktop maupun perangkat mobile.
- **💾 High Quality Export:** Unduh hasil akhir dalam resolusi tinggi yang siap cetak.

## 🛠️ Tech Stack

### Frontend & Core
- **[Next.js 16.2.4](https://nextjs.org/) (App Router):** Framework React terbaru untuk performa dan SEO maksimal.
- **[React 19](https://react.dev/):** Kecepatan rendering dan pengelolaan komponen modern.
- **[Tailwind CSS 4](https://tailwindcss.com/):** Utility-first CSS untuk desain UI yang presisi dan responsif.
- **[Zustand](https://github.com/pmndrs/zustand):** State management yang ringan dan efisien untuk mengelola data editor.
- **[Framer Motion](https://www.framer.com/motion/):** Engine animasi untuk transisi halaman dan interaksi UI yang mulus.

### Icons & Typography
- **[React Icons](https://react-icons.github.io/react-icons/):** Integrasi koleksi ikon dari Feather dan HeroIcons.
- **[Google Fonts](https://fonts.google.com/):** Menggunakan Plus Jakarta Sans untuk tipografi yang modern.

### APIs & Capabilities
- **HTML5 Canvas API:** Digunakan untuk me-render hasil akhir photostrip dengan watermark secara dinamis.
- **WebRTC / MediaDevices API:** Akses kamera webcam secara real-time langsung di browser.
- **LocalStorage API:** Menyimpan preferensi sesi pengguna untuk pengalaman yang berkelanjutan.

### Development & Deployment
- **TypeScript:** Menjamin integritas kode dengan sistem pengetikan (static typing) yang kuat.
- **Turbopack:** Incremental bundler untuk pengalaman development yang sangat cepat.
- **Vercel:** Platform deployment dengan optimasi otomatis untuk aplikasi Next.js.

## 🚀 Memulai Project

### Prasyarat

- Node.js 18.x atau versi yang lebih baru
- npm / yarn / pnpm

### Instalasi

1. Clone repository:
   ```bash
   git clone https://github.com/muhammadfaiz19/snapstrip.git
   ```

2. Masuk ke direktori project:
   ```bash
   cd snapstrip
   ```

3. Install dependensi:
   ```bash
   npm install
   ```

4. Jalankan aplikasi dalam mode development:
   ```bash
   npm run dev
   ```

5. Buka [http://localhost:3000](http://localhost:3000) di browser kamu.

## 👤 Kreator

Dibuat oleh **Muhammad Faiz (empaiss)**

- **Portfolio:** [empaiss.my.id](https://empaiss.my.id/)
- **Instagram:** [@empaiss_](https://www.instagram.com/empaiss_)
- **TikTok:** [@empaisssssss](https://www.tiktok.com/@empaisssssss)
- **GitHub:** [muhammadfaiz19](https://github.com/muhammadfaiz19)

---

Developed for **SnapStrip** - *Snap It. Style It. Strip It.*
