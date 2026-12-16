<p align="center">
  <a href="https://github.com/luthafiyyan/KempiZzz">
    <img src="public/logo.png" alt="KempiZzz Logo" width="96" height="96" />
  </a>
</p>

<h1 align="center">KempiZzz</h1>

<p align="center">
  <strong>Kompresor gambar massal 100% cepat, ringan, dan privat langsung di browser.</strong><br />
  Perkecil ukuran JPG, PNG, dan WebP tanpa mengunggah file ke server dan tanpa menurunkan ketajaman visual.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-18.3-2563EB?style=for-the-badge&logo=react&logoColor=white" alt="React 18" />
  <img src="https://img.shields.io/badge/TypeScript-5.6-1D4ED8?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/100%25_Client--Side-Zero_Upload-059669?style=for-the-badge" alt="100% Client-Side" />
</p>

<p align="center">
  <a href="#fitur-unggulan">Fitur</a> •
  <a href="#perbandingan">Perbandingan</a> •
  <a href="#cara-kerja--arsitektur">Arsitektur</a> •
  <a href="#menjalankan-secara-lokal">Instalasi</a> •
  <a href="#identitas-visual--aset-merek">Identitas Visual</a>
</p>

---

## Ringkasan

Banyak layanan kompresi gambar populer mengharuskan Anda mengunggah foto ke server pihak ketiga, membatasi jumlah berkas per hari, atau memaksa antrean berbayar. **KempiZzz** memindahkan seluruh proses kompresi langsung ke perangkat Anda menggunakan **Web Workers**—artinya **0 byte dikirim ke server**, aman untuk dokumen sensitif, dan tetap berjalan cepat bahkan saat offline.

> [!TIP]
> Cukup tekan **`Ctrl + V`** (atau **`Cmd + V`** di macOS) di mana saja pada halaman KempiZzz untuk langsung menempelkan tangkapan layar (*screenshot*) dari clipboard dan mengompresnya seketika.

---

## Fitur Unggulan

- **Kompresi Massal Paralel** — Jatuhkan puluhan gambar sekaligus dan proses hingga **3 file secara bersamaan** lewat Web Worker tanpa membuat tab browser lemot.
- **Privasi Mutlak & Hapus EXIF Otomatis** — Seluruh pemrosesan berlangsung di memori lokal. Metadata sensitif seperti koordinat GPS, model kamera, dan stempel waktu otomatis dibersihkan.
- **Pratinjau Perbandingan Interaktif** — Inspeksi detail sebelum dan sesudah kompresi lewat mode **Geser (Split)** atau **Berdampingan (Side-by-Side)**, dilengkapi pilihan latar **Terang**, **Pola Transparan (Checkerboard)**, dan **Gelap**.
- **Kontrol Kompresi Presisi** — Atur kualitas (`10%–100%`), batas sisi terpanjang (`Asli`, `3840px`, `1920px`, `1280px`, `800px`), konversi format (`Sama`, `JPEG`, `WebP`), hingga target ukuran file maksimal (`KB`).
- **Smart Optimal Detection** — Jika hasil kompresi tidak lebih hemat dibandingkan file asli, KempiZzz otomatis mempertahankan file asli agar kualitas visual tidak terbuang sia-sia.
- **Ekspor Satuan & Arsip ZIP** — Unduh satu per satu dengan penamaan otomatis (`nama-kempi.ext`) atau kemas seluruh antrian menjadi satu berkas `.zip` dengan deduplikasi nama otomatis.

---

## Perbandingan

| Kemampuan | KempiZzz | Kompresor Cloud Umum |
| :--- | :--- | :--- |
| **Privasi File** | **100% lokal di browser (0 upload)** | File diunggah ke server eksternal |
| **Penghapusan EXIF / GPS** | **Otomatis sejak awal** | Bergantung kebijakan server |
| **Batas Jumlah Antrian** | **Tanpa batas** | Umumnya dibatasi per sesi / hari |
| **Inspeksi Visual** | **Split slider + Side-by-side + 3 latar** | Umumnya tidak tersedia / terbatas |
| **Dukungan Offline (PWA)** | **Ya** (Service Worker & Manifest) | Tidak (butuh koneksi internet) |
| **Biaya & Akun** | **Gratis, tanpa login** | Freemium / butuh langganan |

---

## Cara Kerja & Arsitektur

```text
  [Drop / Picker / Ctrl+V]
             │
             ▼
  ┌─────────────────────────┐
  │  Validasi Berkas Lokal  │  ──► Format: JPG, PNG, WebP · Maks. 30 MB/foto
  └──────────┬──────────────┘
             │
             ▼
  ┌─────────────────────────┐
  │  Antrian Paralel (×3)   │  ──► Diproses di Web Worker (non-blocking UI)
  │  EXIF Strip + Encode    │      Dukungan Batal (AbortController) & Ulangi
  └──────────┬──────────────┘
             │
             ▼
  ┌─────────────────────────┐
  │   Smart Optimal Check   │  ──► Simpan hasil lebih kecil atau pertahankan asli
  └──────────┬──────────────┘
             │
             ├──► [Pratinjau Split / Side-by-Side]
             └──► [Unduh Satuan / Kemas Arsip ZIP]
```

### Pintasan & Tips Penggunaan

| Aksi / Kondisi | Cara Cepat |
| :--- | :--- |
| **Tempel screenshot langsung** | Tekan `Ctrl + V` / `Cmd + V` di mana saja pada halaman |
| **Geser pembanding presisi** | Klik & seret langsung pada gambar atau tekan tombol panah `←` / `→` |
| **Kompresi file PNG lebih maksimal** | Klik saran **"Pakai WebP"** pada panel pengaturan (hemat 25%–70% lebih besar) |
| **Batasi ukuran file spesifik** | Isi kolom **Batas ukuran target (KB)** untuk menyesuaikan kualitas otomatis |

---

## Teknologi Inti

| Lapisan | Teknologi | Kegunaan |
| :--- | :--- | :--- |
| **UI & State** | React 18, TypeScript 5.6 | Komponen modular, hooks terisolasi, type-safe |
| **Desain & Styling** | Tailwind CSS 3.4 | Tata letak studio ringan & responsif |
| **Kompresi Gambar** | `browser-image-compression` | Resizing, re-encoding, dan penghapusan EXIF via Web Worker |
| **Bundling ZIP** | `jszip` | Pengemasan banyak gambar menjadi `.zip` di sisi klien |
| **Build & Bundler** | Vite 6 | HMR instan dan output produksi yang ringkas |

---

## Struktur Proyek

```text
KempiZzz/
├── public/
│   ├── logo.svg                # Logo vektor utama KempiZzz
│   ├── logo.png                # Logo raster 192×192
│   ├── logo-512.png            # Logo raster 512×512
│   ├── favicon.svg             # Favicon SVG adaptif untuk browser modern
│   ├── favicon.ico             # Favicon multi-ukuran (16–64px)
│   ├── apple-touch-icon.png    # Ikon home screen iOS / macOS (180×180)
│   ├── manifest.json           # Konfigurasi Web App Manifest (PWA)
│   └── sw.js                   # Service Worker untuk dukungan offline
├── src/
│   ├── components/
│   │   ├── ActionBar.tsx       # Tombol unduh ZIP, tambah foto, dan bersihkan antrian
│   │   ├── CompareSlider.tsx   # Pembanding interaktif Split & Side-by-Side
│   │   ├── Dropzone.tsx        # Zona tarik-lepas dan pemicu unggah
│   │   ├── Header.tsx          # Bilah navigasi studio dan logo
│   │   ├── InfoSections.tsx    # Bagian keunggulan, privasi, dan FAQ
│   │   ├── ResultCard.tsx      # Tampilan kartu responsif untuk mobile
│   │   ├── ResultSummary.tsx   # Ringkasan total penghematan ukuran
│   │   ├── ResultTable.tsx     # Tabel detail berkas untuk desktop
│   │   ├── Segmented.tsx       # Kontrol opsi segmen (resolusi & format)
│   │   └── SettingsPanel.tsx   # Panel pengaturan kualitas, dimensi, format, & target KB
│   ├── hooks/
│   │   ├── useCompressor.ts    # Orkestrasi antrian, Web Worker, pembatalan, & ulangi
│   │   ├── useObjectUrls.ts    # Pembersihan otomatis Object URL (anti memory leak)
│   │   └── useSettings.ts      # Penyimpanan preferensi pengaturan ke localStorage
│   ├── utils/
│   │   ├── buildZip.ts         # Generator arsip ZIP di browser
│   │   ├── fileChecks.ts       # Validasi MIME/ekstensi & batas 30 MB
│   │   ├── formatBytes.ts      # Pemformatan ukuran byte & persentase hemat
│   │   └── outputName.ts       # Penamaan keluaran & deduplikasi nama berkas
│   ├── App.tsx                 # Tata letak utama studio & listener clipboard/drag
│   ├── index.css               # Konfigurasi Tailwind, checkerboard, & slider
│   ├── main.tsx                # Entry point aplikasi
│   └── types.ts                # Definisi tipe data TypeScript
├── index.html
├── tailwind.config.ts
└── package.json
```

---

## Menjalankan Secara Lokal

### Prasyarat

- **Node.js 18+** (direkomendasikan **Node.js 22**)
- **npm**

### Langkah Instalasi

```bash
# 1. Kloning repositori
git clone https://github.com/luthafiyyan/KempiZzz.git
cd KempiZzz

# 2. Pasang dependensi
npm install

# 3. Jalankan server pengembangan (http://localhost:3000)
npm run dev
```

### Skrip Tambahan

```bash
npm run lint     # Pemeriksaan tipe TypeScript tanpa emit
npm run build    # Build produksi ke direktori dist/
npm run preview  # Pratinjau hasil build produksi secara lokal
```

---

## Identitas Visual & Aset Merek

Logo **KempiZzz** memadukan kanvas studio berwarna **Cobalt Blue (`#2563EB`)** dengan dua panah kompresi diagonal yang mengapit ikon gambar di bagian tengah—melambangkan pemangkasan ukuran berkas secara presisi tanpa mengorbankan kejernihan visual.

| Aset | Lokasi Berkas | Ukuran / Format | Kegunaan |
| :--- | :--- | :--- | :--- |
| **Logo Utama (PNG)** | `public/logo.png` | `192×192` PNG | README, ikon PWA, pratinjau merek |
| **Logo Resolusi Tinggi** | `public/logo-512.png` | `512×512` PNG | Splash screen PWA & media cetak |
| **Logo Vektor** | `public/logo.svg` | Scalable SVG | Header aplikasi & aset vektor |
| **Favicon Modern** | `public/favicon.svg` | Scalable SVG | Tab browser modern (Retina/HiDPI) |
| **Favicon Universal** | `public/favicon.ico` | `16–64px` ICO | Kompatibilitas browser lama |
| **Ikon Apple** | `public/apple-touch-icon.png` | `180×180` PNG | Bookmark & layar utama iOS/macOS |

---

## Kontribusi

Kontribusi sangat terbuka! Jika Anda menemukan bug atau memiliki ide peningkatan performa/UX:

1. *Fork* repositori ini
2. Buat *branch* fitur baru (`git checkout -b fitur/nama-fitur`)
3. *Commit* perubahan Anda (`git commit -m "Menambahkan fitur baru"`)
4. *Push* ke *branch* (`git push origin fitur/nama-fitur`)
5. Buat *Pull Request*

---

<p align="center">
  <sub>Dibangun dengan fokus pada kecepatan, kejelasan desain, dan privasi pengguna sepenuhnya di browser.</sub>
</p>
