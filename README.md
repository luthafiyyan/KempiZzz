<div align="center">

  <img src="./public/logo.png" alt="KempiZzz Logo" width="280" />

  <br />

  **Kompresor gambar massal 100% di browser. Cepat, privat, tanpa upload server, dan hemat memori.**

  <p align="center">
    <a href="https://github.com/luthafiyyan/KempiZzz"><img src="https://img.shields.io/badge/Status-Active-success.svg?style=for-the-badge" alt="Status Active" /></a>
    <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" /></a>
    <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" /></a>
    <a href="https://vitejs.dev/"><img src="https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" /></a>
    <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS v4" /></a>
    <a href="#-privasi--keamanan"><img src="https://img.shields.io/badge/Privacy-100%25%20Client--Side-10B981?style=for-the-badge&logo=shield&logoColor=white" alt="Privacy First" /></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-amber.svg?style=for-the-badge" alt="License MIT" /></a>
  </p>

  <p align="center">
    <a href="#-tentang-kempizzz">Tentang</a> •
    <a href="#-fitur-utama">Fitur Utama</a> •
    <a href="#-desain-swiss-minimalist--anti-slop">Desain &amp; Anti-Slop</a> •
    <a href="#-arsitektur--alur-kerja">Arsitektur</a> •
    <a href="#-cara-kerja-algoritma-kompresi">Algoritma</a> •
    <a href="#-memulai-quick-start">Panduan Instalasi</a> •
    <a href="#-format-yang-didukung">Format Didukung</a> •
    <a href="#-struktur-proyek">Struktur Proyek</a>
  </p>

</div>

---

## 📖 Tentang KempiZzz

**KempiZzz** adalah utilitas web modern untuk mengompresi gambar dalam jumlah banyak (*batch image compression*) secara instan, presisi, dan aman. Berbeda dengan layanan kompresi konvensional yang mengunggah foto Anda ke server cloud pihak ketiga, **KempiZzz memproses 100% data langsung di dalam browser pengguna (client-side)** menggunakan teknologi **HTML5 Canvas**, **Web Workers**, dan **OffscreenCanvas**.

Foto identitas penting, scan dokumen rahasia, portofolio desain, maupun dokumentasi berukuran raksasa dapat dikompresi tanpa rasa cemas akan kebocoran data privasi.

---

## ✨ Fitur Utama

### 🔒 1. 100% Client-Side & Privasi Penuh (*Zero Server Upload*)
- Tidak ada file yang pernah meninggalkan perangkat Anda.
- Semua pemrosesan piksel, resolusi, dan kompresi berlangsung di memori RAM browser lokal.
- Bekerja secara *offline-ready* setelah halaman selesai dimuat.

### ⚡ 2. Kompresi Massal Berkecepatan Tinggi (*Batch Processing*)
- Mampu memproses antrean hingga **200 gambar** atau total kapasitas **500 MB** dalam satu sesi.
- Didukung arsitektur **Web Worker Pool Paralel** (`navigator.hardwareConcurrency`, 2-4 worker thread) sehingga pemrosesan batch tidak membuat antarmuka (UI) lag atau *freeze*.

### 🎯 3. Dua Mode Kompresi Cerdas
1. **Mode Target Ukuran (Smart Size Target)**:
   - Tentukan batas ukuran maksimal per file (contoh: `200 KB` untuk berkas administrasi/CPNS, `1 MB`, atau `500 KB`).
   - Algoritma pencarian biner (*Binary Search Quality*) akan secara otomatis menemukan rasio kualitas dan resolusi terbaik agar file berada tepat di bawah batas target tanpa merusak ketajaman visual.
2. **Mode Kualitas Manual (Manual Quality)**:
   - Kendali slider taktil fleksibel mulai dari **10% (paling ringkas)** hingga **100% (kualitas maksimal)** sesuai preferensi.

### 🍏 4. Dukungan Format Luas & Auto-Konversi Apple HEIC/HEIF
- Mendukung format umum web: **JPG/JPEG**, **PNG**, dan **WebP**.
- **Konversi Otomatis HEIC/HEIF**: Langsung membaca dan mengonversi format foto bawaan iPhone (Apple iOS) menjadi JPEG standar tanpa memerlukan aplikasi pihak ketiga.
- Opsi ekspor output: **Sama seperti format asli**, **Paksa JPEG**, atau **Paksa WebP** (paling hemat ukuran).

### 🔍 5. Slider Perbandingan Interaktif (*Before & After Split View*)
- Periksa hasil kompresi sebelum mengunduh dengan visual modal slider berdampingan (*split-screen viewer*).
- Mendukung kontrol mouse dan *touch gesture* untuk perangkat layar sentuh (smartphone/tablet).
- Menampilkan resolusi asli vs akhir, selisih ukuran byte, dan persentase penghematan ukuran.

### 📋 6. Fleksibilitas Pengunggahan Berkas
- **Drag & Drop Layar Penuh**: Cukup seret gambar ke bagian mana saja pada jendela peramban.
- **Dukungan Drop Folder Rekursif**: Tarik langsung seluruh folder; KempiZzz akan membaca semua gambar di dalamnya secara otomatis.
- **Clipboard Paste (`Ctrl + V` / `Cmd + V`)**: Salin tangkapan layar (*screenshot*) dan langsung tempelkan ke aplikasi.
- **File Picker Tradisional**: Tombol unggah dengan filter tipe file gambar.

### 📦 7. Pengarsipan ZIP Instan & Cerdas
- Unduh semua hasil kompresi dalam satu paket arsip `.zip` berkecepatan tinggi berkat integrasi pustaka `fflate`.
- Dilengkapi mekanisme **Auto-Deduplikasi Nama**: Mencegah tabrakan nama file identik di dalam file ZIP (`foto-1.jpg`, `foto-2.jpg`).

### ⚙️ 8. Pengaturan Lanjutan (*Advanced Customization*)
- **Batasi Lebar Maksimal (*Max Width Resize*)**: Turunkan resolusi gambar raksasa (preset 1080p, 1280p, 1920p, 2560p) dengan rasio aspek yang tetap proporsional.
- **Pola Nama File Dinamis**: Kustomisasi nama file unduhan menggunakan placeholder (misal: `{name}_kempiZzz` atau `kempis_{name}`).
- **Privasi Metadata EXIF**: Opsi untuk membersihkan data sensitif (titik koordinat GPS lokasi, tanggal pengambilan, tipe kamera) atau mempertahankannya jika dibutuhkan.
- **Auto-Rotasi EXIF Orientation**: Otomatis mendeteksi rotasi orientasi kamera smartphone (orientasi EXIF 1-8) agar foto potret tidak terbalik.

---

## 📐 Desain Swiss Minimalist & Anti-Slop

KempiZzz dibangun mengikuti standar guardrail desain **[Anti-Slop](https://github.com/miqdadbadjuber/anti-slop)** untuk mencegah template generik dan klise bawaan AI:

* **Palet Warna Monokromatik & Aksen Presisi**: Latar *Warm Paper* (`#f9f9f8`) dan *Deep Carbon* (`#101113`) dengan aksen **Swiss Precision Blue** (`#0052ff` / `#3b82f6`). Tanpa gradasi ungu/indigo generik.
* **Tata Letak Instrumen Dua Kolom**: Area dropzone & antrean di sisi utama berdampingan dengan panel parameter kompresi yang selalu siap diakses bahkan sebelum berkas diunggah.
* **Visual Delta Telemetry**: Menggantikan kartu statis angka standar dengan **grafik batang proporsional** yang memperlihatkan perbandingan jejak ukuran awal vs hasil kompresi beserta ruang byte yang dihemat.
* **Bebas Em Dash (R-02 Compliance)**: Semua copywriting, placeholder data, dan judul menggunakan pemisah teknis (`/`, `·`, `-`) tanpa tanda baca em dash klise.
* **100% Responsif & Touch-Friendly (≥ 44px)**: Dioptimalkan dari layar ponsel sempit (320px) hingga monitor ultra-wide tanpa horizontal scroll, dengan target sentuh tombol minimal 44px (mematuhi *antislop-layoutmobile*).
* **Aksesibilitas Penuh (WCAG AA & Keyboard Ready)**: Navigasi keyboard penuh dengan ring fokus `:focus-visible`, kepatuhan `prefers-reduced-motion`, dan semantik ARIA yang valid.
* **Bebas Aset Pemblokir Rendering**: Nol render-blocking external stylesheets/scripts pada dokumen HTML demi performa muat instan.
* **Zero `!important` War**: Kode CSS berbasis Tailwind v4 murni dengan CSS custom properties semantik.

Panduan lengkap desain dapat dibaca pada berkas [DESIGN.md](./DESIGN.md).

---

## 🏗️ Arsitektur & Alur Kerja

Berikut adalah alur pemrosesan gambar di dalam KempiZzz:

```mermaid
flowchart TD
    A["Input Gambar: Drag & Drop / Folder / Clipboard / Picker"] --> B[File Loader & Validator]
    B -->|Cek Batasan 200 File / 500 MB| C{Format HEIC?}
    C -->|Ya| D["heic2any: Konversi ke JPEG Blob"]
    C -->|Tidak| E[Baca EXIF Orientation & Ekstrak Dimensi]
    D --> E
    E --> F[Antrean Batch Compression Manager]
    F --> G["Worker Pool Dispatcher: Concurrency 2-4 Threads"]
    
    subgraph Engine Kompresi Per-Item
        G --> H{Pilihan Mode}
        H -->|Target Ukuran| I["Binary Search Quality: 0.40 - 0.92"]
        I -->|Melebihi Target di Kualitas Minimum?| J[Downscale Dimensi 10% Bertahap]
        J --> I
        H -->|Manual Quality| K[Canvas Render pada Kualitas Tetap]
        I --> L[Inject / Strip Metadata EXIF]
        K --> L
    end

    L --> M[Blob Hasil Kompresi]
    M --> N[Tinjau via Before/After Split Viewer]
    M --> O[Download Satuan atau Batch ZIP via fflate]
```

---

## 🔬 Cara Kerja Algoritma Kompresi

1. **Resolusi Output Awal**: Dimensi awal dihitung berdasarkan orientasi EXIF dan batas lebar maksimal (*Max Width*) jika opsi resize aktif.
2. **Pengecekan Kualitas Atas (`quality = 0.92`)**: Jika ukuran file pada kualitas tinggi sudah memenuhi target, proses selesai seketika (*lossless-like quality*).
3. **Pengecekan Kualitas Bawah (`quality = 0.40`)**: Jika pada batas kualitas minimum file masih melampaui target ukuran, sistem akan melakukan **penurunan dimensi proporsional bertahap sebesar 10%** per iterasi sebelum mengulang pencarian kualitas.
4. **Pencarian Biner (*Binary Search*)**: Mencari nilai kualitas optimal di antara `0.40` dan `0.92` dengan toleransi selisih `≤ 0.02` (maksimal 7 iterasi) untuk mendapatkan hasil terbaik tepat di bawah target bytes yang diminta.
5. **Penanganan Format PNG**: Mengingat kompresi canvas PNG di browser bersifat *lossless*, sistem akan menurunkan resolusi secara bertahap atau merekomendasikan konversi ke format WebP/JPEG melalui notifikasi pintar di UI.

---

## 📊 Format yang Didukung

| Format Input | Ekstensi | Konversi Otomatis? | Opsi Output |
| :--- | :--- | :--- | :--- |
| **JPEG / JPG** | `.jpg`, `.jpeg` | Langsung diproses | JPEG, WebP, Asli |
| **PNG** | `.png` | Langsung diproses | PNG (Lossless), WebP, JPEG |
| **WebP** | `.webp` | Langsung diproses | WebP, JPEG, Asli |
| **Apple HEIC / HEIF** | `.heic`, `.heif` | Otomatis didecode via `heic2any` | JPEG, WebP |

---

## 💻 Teknologi yang Digunakan

- **Frontend Core**: [React 19](https://react.dev/)
- **Bahasa**: [TypeScript 5.x](https://www.typescriptlang.org/)
- **Build Tool & Dev Server**: [Vite 8](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) dengan `@tailwindcss/vite`
- **Tipografi**: *Plus Jakarta Sans* & *JetBrains Mono*
- **Ikon**: Geometric SVG Icons mandiri & [Lucide](https://lucide.dev/)
- **Kompresi Arsip**: [fflate](https://github.com/101arrowz/fflate)
- **Decoder HEIC**: [heic2any](https://github.com/alexcorvi/heic2any)
- **Animasi**: [Motion](https://motion.dev/)

---

## 🚀 Memulai (Quick Start)

### Prasyarat
Pastikan Anda telah menginstal runtime/package manager berikut:
- **Node.js** (versi 18.0.0 atau lebih baru) dan **npm** / **pnpm** / **yarn**, ATAU
- **Bun** (disarankan untuk performa instalasi cepat)

### 1. Clone Repositori
```bash
git clone https://github.com/luthafiyyan/KempiZzz.git
cd KempiZzz
```

### 2. Instal Dependensi
Menggunakan **Bun**:
```bash
bun install
```
*atau menggunakan npm:*
```bash
npm install
```
*(Catatan: `package-lock.json` disertakan untuk memastikan resolusi dependensi yang identik dan stabil).*

### 3. Jalankan Server Pengembangan (Dev Server)
```bash
bun run dev
# atau: npm run dev
```
Buka peramban dan akses alamat lokal:
```text
http://localhost:3000
```

### 4. Build untuk Produksi
```bash
bun run build
# atau: npm run build
```

---

## 📁 Struktur Proyek

```text
KempiZzz/
├── anti-slop/                     # Dokumen audit Anti-Slop dan kepatuhan UI
│   └── audit-001-2026-11-16.md    # Laporan audit desain Swiss Minimalist & Anti-Slop
├── security/                      # Dokumen audit keamanan & assessment penetrasi
│   └── pentest-audit-2026-11-16.md# Laporan whitebox penetration testing (OWASP Top 10)
├── DESIGN.md                      # Panduan sistem desain Swiss Minimalist & Anti-Slop
├── public/
│   ├── favicon.ico                # Favicon multi-resolusi
│   ├── favicon.png                # Favicon resolusi tinggi (512x512)
│   ├── logo.png                   # Brand logo resmi (Light Mode)
│   ├── logo-dark.png              # Brand logo resmi (Dark Mode)
│   └── kempizzz.svg               # Aset vektor fallback
├── src/
│   ├── components/                # Komponen antarmuka React
│   │   ├── BeforeAfterViewer.tsx  # Modal slider perbandingan sebelum & sesudah
│   │   ├── Dropzone.tsx           # Area unggah berkas (drag, drop, paste)
│   │   ├── FileItem.tsx           # Kartu baris item dalam daftar antrean
│   │   ├── FileList.tsx           # Kontainer antrean berkas dengan filter & pencarian
│   │   ├── FullPageDropOverlay.tsx# Overlay visual saat drag over ke jendela browser
│   │   ├── Header.tsx             # Bilah navigasi atas (branding & theme switch)
│   │   ├── Icons.tsx              # Kumpulan ikon vektor geometris mandiri
│   │   ├── Logo.tsx               # Komponen logo responsif adaptif tema
│   │   ├── ResultSummary.tsx      # Panel Visual Delta bar & batch ZIP downloader
│   │   ├── SettingsPanel.tsx      # Panel konfigurasi (mode, kualitas, format, resize)
│   │   └── Toast.tsx              # Notifikasi pop-up status
│   ├── lib/                       # Modul utilitas & engine kompresi
│   │   ├── compressionWorker.ts   # Web Worker script kompresi di latar belakang
│   │   ├── compressToTarget.ts    # Algoritma kompresi biner & canvas rendering
│   │   ├── exifOrientation.ts     # Parser dan penyesuaian rotasi EXIF
│   │   ├── fileLoader.ts          # Validasi berkas, ekstraksi folder, & heic2any
│   │   ├── formatBytes.ts         # Formatter ukuran data (KB/MB) & persentase
│   │   ├── workerPool.ts          # Pengelola konkurensi Worker Pool
│   │   └── zipBuilder.ts          # Builder arsip ZIP otomatis via fflate
│   ├── types/
│   │   └── index.ts               # Definisi tipe data TypeScript
│   ├── App.tsx                    # Komponen induk & alur kerja workspace
│   ├── index.css                  # Tema Tailwind CSS v4 & custom slider taktil
│   └── main.tsx                   # Entry point aplikasi React
├── index.html                     # Dokumen HTML dasar & metadata SEO
├── package.json                   # Definisi paket, skrip, dan dependensi
├── tsconfig.json                  # Konfigurasi kompilasi TypeScript
└── vite.config.ts                 # Konfigurasi bundler Vite
```

---

## 🔒 Privasi & Keamanan

KempiZzz dirancang dengan filosofi **Privacy-First & Zero-Trust Client-Side**:

1. **Nol Pengiriman Data**: KempiZzz tidak memiliki endpoint backend penampung file gambar. Semua kompresi berjalan di memori lokal peramban.
2. **Nol Pelacakan Sensitif**: Foto tidak disimpan di server, database, maupun cloud storage pihak ketiga.
3. **Pembersihan Memori Otomatis**: Semua URL objek lokal (`blob:`) yang dibuat selama sesi secara aktif dibersihkan (*revoked*) dari memori peramban saat item dihapus atau jendela ditutup untuk mencegah kebocoran memori (*memory leaks*).

### 🛡️ Audit Keamanan & Hardening (Penetration Testing Verified)
Aplikasi telah melalui proses audit keamanan komprehensif berbasis metodologi **Whitebox Penetration Testing & Threat Modeling (OWASP Top 10 Client-Side)**:

* **Mitigasi Zip Slip / Path Traversal (SEC-01)**: Penamaan arsip ZIP disanitasi secara ketat terhadap urutan traversal (`../`, `..\`) dan karakter reserved sistem operasi pada pustaka `fflate`.
* **Proteksi Pixel Flood / Decompression Bomb DoS (SEC-02)**: Validasi batas maksimum dimensi gambar (maksimal 16.384px per sisi atau total 64 Megapiksel) untuk mencegah crash memori RAM peramban akibat *image decompression bomb*.
* **Kebijakan Keamanan Konten / CSP & Aset Lokal (SEC-03)**: Integrasi Content Security Policy (`default-src 'self'`) pada dokumen HTML serta isolasi ikon mandiri tanpa CDN eksternal yang rentan manipulasi supply chain.
* **Advisory Retensi Metadata Lokasi GPS (SEC-04)**: Peringatan visual transparan di antarmuka pengguna saat opsi pertahankan metadata EXIF diaktifkan agar privasi koordinat geotag tetap terjaga.
* **Higienitas Dependensi (SEC-05)**: Eliminasi paket server berlebih (`express`, `@google/genai`) demi memastikan basis kode murni aplikasi statis tanpa celah dependensi tidak terpakai.

Laporan audit lengkap dapat dibaca pada:
- [Laporan Audit Keamanan & Penetration Testing](./security/pentest-audit-2026-11-16.md)
- [Laporan Audit Desain & Kepatuhan Anti-Slop](./anti-slop/audit-001-2026-11-16.md)

---

## 🤝 Berkontribusi

Kontribusi dari komunitas selalu terbuka dan sangat diapresiasi! Jika Anda menemukan bug atau memiliki ide perbaikan fitur:

1. **Fork** repositori ini.
2. Buat branch fitur baru Anda:
   ```bash
   git checkout -b feature/fitur-keren-anda
   ```
3. Commit perubahan Anda:
   ```bash
   git commit -m "feat: Menambahkan fitur keren"
   ```
4. Push ke branch Anda:
   ```bash
   git push origin feature/fitur-keren-anda
   ```
5. Buat **Pull Request** baru di GitHub.

---

## 📜 Lisensi

Proyek ini didistribusikan di bawah lisensi **MIT**. Lihat berkas [LICENSE](./LICENSE) untuk informasi selengkapnya. Bebas digunakan untuk keperluan personal maupun komersial.

---

<div align="center">

  Dibuat dengan dedikasi oleh **[Lutfi Hafiyyan](https://github.com/luthafiyyan)**

  *Jika KempiZzz membantu pekerjaan Anda, jangan lupa beri bintang ⭐ di repositori ini!*

</div>
