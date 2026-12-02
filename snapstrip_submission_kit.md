# 📸 SnapStrip - Project Submission & Media Kit

Dokumen ini berisi dua bagian:
1. **Data Isian Form:** Untuk *copy-paste* ke Google Form pendaftaran Dies Natalis.
2. **Konteks & Narasi Project:** Materi deskriptif yang dirancang khusus untuk di-feed ke **NotebookLM** agar AI bisa membuat *script* video, *voice over*, atau *podcast* yang menarik dan natural.

---

## 📝 BAGIAN 1: Data Isian Form Pameran
*(Copy-paste teks di bawah ini ke Google Form)*

- **Nama Tim atau Individu:** Muhammad Faiz
- **Judul Karya:** SnapStrip - Online Photobooth Berbasis Web
- **Kategori Karya:** WEB
- **Deskripsi Singkat Max 300 Karakter:** 
  SnapStrip adalah platform online photobooth yang memungkinkan kamu berfoto dan membuat photo strip estetik layaknya di studio sungguhan. Cukup buka lewat browser, siapapun bisa langsung foto, pakai filter seru, dan simpan kenangan dalam detik!
- **Teknologi yang Digunakan:** Next.js, React, Zustand, Framer Motion, HTML5 Canvas API.
---

## 🎙️ BAGIAN 2: Materi Prompting untuk NotebookLM / Video Creator
*(Gunakan teks narasi di bawah ini sebagai sumber data / source di NotebookLM. Bahasa yang digunakan sengaja dibuat bercerita dan tidak terlalu teknis, agar AI bisa memahami "nyawa" dari project ini).*

### 1. Apa itu SnapStrip? (Elevator Pitch)
SnapStrip adalah inovasi yang membawa keseruan **"Photobooth ke dalam Genggamanmu"**. 
Kalau biasanya kita harus pergi ke mall, mengantri panjang, dan membayar untuk berfoto di kotak *photo booth* fisik, SnapStrip memindahkan pengalaman itu sepenuhnya ke layar HP atau laptop kamu. Ini adalah *Web App* (aplikasi berbasis web) yang sangat praktis; pengguna tidak perlu repot men-download atau meng-install aplikasi. Cukup klik link, beri izin akses kamera, dan mulai berpose!

### 2. Kenapa SnapStrip Dibuat? (Masalah & Solusi)
- **Masalah:** Saat ini, tren foto *photo strip* (foto cetak memanjang berisi 3-4 *frame*) sedang sangat digandrungi anak muda. Sayangnya, tidak semua tempat ada *photo booth*. Terkadang mesinnya penuh, harganya lumayan mahal untuk pelajar/mahasiswa, dan kalau posenya gagal, tidak bisa diulang.
- **Solusi:** SnapStrip hadir sebagai alternatif digital yang *fun* dan fleksibel. Kita bisa membuat *photo strip* estetik bersama teman-teman kapan saja, di mana saja (di kampus, tempat nongkrong, atau saat *event*). Kamu bebas berfoto berkali-kali sampai mendapatkan hasil terbaik, lalu mengunduh *file* digitalnya yang siap dipamerkan ke Instagram Story atau TikTok.

### 3. Apa Saja Fitur Unggulannya?
Tidak perlu pakai bahasa *coding* untuk menjelaskannya, inilah yang bikin SnapStrip keren di mata pengguna:
- **Sekali Klik Langsung Jalan (Frictionless):** Karena berbasis web modern, aplikasinya terasa sangat ringan dan mulus, bisa dibuka dari *browser* apa saja tanpa *lag*.
- **Desain Premium ala Startup (Visual Excellence):** Tampilannya tidak kaku seperti *software* lawas. Desain antarmukanya (*User Interface*) kekinian, menggunakan animasi transisi yang halus, efek *glassmorphism* (kaca transparan), dan pilihan warna yang memanjakan mata. Ini bukan sekadar tugas kuliah biasa, tapi terasa seperti produk komersial premium.
- **Pemrosesan Gambar Super Cepat:** Setelah kamu mengambil 3 atau 4 foto, aplikasi ini secara otomatis dan instan akan menyusunnya ke dalam bingkai (*frame*) *photo strip* beresolusi tinggi yang siap diunduh, tanpa butuh *loading* yang lama.

### 4. Visi Saat Pameran Dies Natalis Nanti
SnapStrip bukanlah aplikasi yang cuma bisa "dilihat". Saat pameran nanti, ini adalah karya yang sangat interaktif. Pengunjung pameran bisa langsung mendatangi *booth*, melihat wajah mereka di layar monitor, menekan tombol *shutter*, tertawa bersama teman-temannya saat berpose, dan langsung mendapatkan hasil foto digital mereka. Ini adalah perpaduan antara teknologi web modern dan pengalaman hiburan yang interaktif.

---

## 🖼️ BAGIAN 3: Alur Visual Video Demo (Berdasarkan Screenshot)
*(Bagian ini khusus untuk menjelaskan alur visual dari screenshot yang ada di folder `public/screenshots`. NotebookLM akan membaca urutan ini untuk merancang script video demo yang akurat).*

Berikut adalah daftar aset visual (screenshot) yang menunjukkan perjalanan (*user journey*) dalam menggunakan SnapStrip, dari awal sampai selesai:

1. **`homepage-snapstrip.png` (Halaman Utama):** Kesan pertama yang sangat modern dan estetik. Pengguna disambut dengan landing page yang *eye-catching*, memberikan kesan bahwa ini adalah aplikasi premium, bukan sekadar tugas biasa.
2. **`halaman-layout.jpg` (Memilih Layout):** Pengguna bisa memilih bentuk dan jumlah frame foto (misalnya strip panjang atau kotak grid). Sangat fleksibel!
3. **`halaman-camera.png` (Pengambilan Foto Real-time):** Layar kamera yang jernih. Di sini user berpose seru secara *live* bersama teman-teman layaknya di dalam photobooth sungguhan.
4. **`halaman-unggah-foto.jpg` (Opsi Upload):** Selain pakai kamera langsung, pengguna ternyata juga punya kebebasan untuk mengunggah stok foto-foto lama yang sudah ada di galeri *device* mereka.
5. **`halaman-memilih-filter.jpg` (Custom Filter):** Tahap *magic* terjadi. Foto yang sudah masuk bisa dipakaikan filter-filter keren supaya *vibe*-nya makin estetik atau *vintage*.
6. **`halaman-menambahkan-teks.jpg` (Kustomisasi):** Pengguna bisa menambahkan teks, nama acara, tanggal, atau ornamen lucu di dalam kanvas photo strip-nya agar lebih personal.
7. **`halaman-hasil.jpg` & `halaman-hasil-2.jpg` (Preview Akhir):** Tampilan layar yang menunjukkan hasil akhir dari *photo strip* sebelum di-download. Layoutnya presisi dan siap dipamerkan.
8. **`hasil-download-gambar-snapstrip.jpg` (Hasil Akhir):** File gambar berkualitas tinggi yang otomatis tersimpan ke perangkat pengguna. Inilah *souvenir* digital yang siap mereka pamerkan ke sosial media.

---

## 🤖 BAGIAN 4: Prompt Khusus untuk NotebookLM

Gunakan salah satu *prompt* di bawah ini dan paste ke **NotebookLM**, agar AI bisa membuatkan *script* video yang memanfaatkan screenshot di atas sebagai *timeline* visualnya.

### Prompt 1: Script Video Demo (Gaya Cinematic / Showreel)
> *"Tolong buatkan script video demo produk berdurasi 1 - 1.5 menit untuk web app 'SnapStrip' berdasarkan dokumen ini. Target penontonnya adalah pengunjung pameran Dies Natalis Himasantika. 
> 
> Gunakan 8 tahapan screenshot di Bagian 3 (mulai dari homepage sampai hasil download) sebagai panduan visual secara berurutan. Untuk setiap adegan (scene), tolong tuliskan format berikut:
> 1. Visual/B-Roll: (Screenshot mana yang ditampilkan dan ide animasinya, misal: zoom in perlahan).
> 2. Voice Over (VO): (Teks narasi bahasa Indonesia yang santai, fun, tapi tetap terdengar canggih).
> 3. Teks di Layar (Caption)."*

### Prompt 2: Script TikTok / Instagram Reels (Gaya POV / Rekomendasi)
> *"Tolong buatkan script konten TikTok/Reels berdurasi 45-60 detik dengan konsep 'POV: Nemu website photobooth gratis yang estetik parah'. 
> 
> Susun alur ceritanya mengikuti urutan screenshot di dokumen ini (masuk ke homepage -> pilih layout -> foto/upload -> edit filter/teks -> download hasil). Buat Voice Over-nya senatural mungkin, kekinian, dan seakan-akan si kreator sedang merekomendasikan *hidden gem*. Arahkan audiens di akhir video untuk datang mencoba SnapStrip secara langsung di booth Pameran Dies Natalis Himasantika ke-14!"*
