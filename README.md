<p align="center">
  <a href="https://github.com/luthafiyyan/KempiZzz">
    <img src="public/logo.png" alt="KempiZzz Logo" width="96" height="96" />
  </a>
</p>

<h1 align="center">KempiZzz</h1>

<p align="center">
  <strong>Kompresor gambar massal 100% cepat, presisi, dan privat langsung di browser.</strong><br />
  Perkecil ukuran JPG, PNG, dan WebP tanpa mengunggah satu byte pun ke server, lengkap dengan kontrol kualitas, batas sisi terpanjang, dan target ukuran KB.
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
  <a href="#struktur-proyek">Struktur</a> •
  <a href="#menjalankan-secara-lokal">Instalasi</a> •
  <a href="#identitas-visual--aset-merek">Identitas Visual</a>
</p>

---

## Ringkasan

Banyak layanan kompresi gambar mengharuskan Anda mengunggah foto ke server pihak ketiga, membatasi antrian harian, atau diam-diam menurunkan kualitas dan dimensi foto tanpa kendali penuh. **KempiZzz** memindahkan seluruh pipeline dekode, orientasi EXIF, penskalaan, hingga pengkodean ulang langsung ke memori browser Anda—artinya **0 byte dikirim ke server**, aman untuk dokumen sensitif, dan tetap berjalan normal bahkan saat offline.

> [!TIP]
> Tekan **`Ctrl + V`** (atau **`Cmd + V`** di macOS) di mana saja pada halaman KempiZzz untuk menempel tangkapan layar (*screenshot*) langsung dari clipboard dan masuk ke lembar kerja kompresi seketika.

---

## Fitur Unggulan

- **Alur Kerja Fokus Tanpa Gangguan** — Halaman depan menampilkan ringkasan dan zona unggah. Begitu foto dipilih, tampilan otomatis beralih ke **lembar kerja fokus** (ringkasan hemat, pratinjau pembanding, daftar hasil, dan panel pengaturan), sementara halaman *Keunggulan*, *Privasi*, dan *FAQ* diakses rapi lewat bilah navigasi.
- **Mesin Kompresi Deterministik (Single-Pass)** — Mengolah gambar langsung dari sumber asli berorientasi EXIF tanpa kompresi ganda, sehingga slider **Kualitas gambar (`10%–100%`)** dan batas **Sisi terpanjang** (`Asli`, `3840px`, `1920px`, `1280px`, `800px`) menghasilkan ukuran dan resolusi sesuai pengaturan.
- **Mode Batas Ukuran Target (`KB`) Otomatis** — Cukup isi target KB (misalnya `231 KB`), KempiZzz otomatis mencari kombinasi kualitas tertinggi (via *binary search*) dan penyesuaian skala dimensi bila diperlukan agar hasil akhir selalu `<= target KB` tanpa kehilangan ketajaman berlebih.
- **Konversi Format & Proteksi Transparansi** — Mendukung keluaran `Sama`, `JPEG`, dan `WebP`. Saat mengonversi PNG/WebP transparan ke `JPEG`, latar belakang otomatis diisi putih (`#FFFFFF`) agar tidak berubah menjadi hitam.
- **Privasi Mutlak & Hapus EXIF Otomatis** — Seluruh pemrosesan berlangsung di perangkat. Metadata sensitif seperti koordinat GPS, model kamera, dan stempel waktu otomatis dibersihkan saat pengkodean kanvas.
- **Pratinjau Perbandingan Interaktif** — Inspeksi detail sebelum-sesudah lewat mode **Geser (Split)** atau **Berdampingan (Side-by-Side)** dengan pilihan latar **Terang**, **Pola (Checkerboard)**, dan **Gelap** yang responsif di desktop, tablet, maupun ponsel.
- **Smart Optimal Detection** — Jika foto berformat dan berdimensi sama ternyata sudah lebih kecil dari hasil kompresi ulang (atau sudah memenuhi target KB), berkas asli dipertahankan; namun perubahan dimensi maupun konversi format tetap diterapkan sesuai permintaan.
- **Ekspor Satuan & Arsip ZIP** — Unduh satu per satu dengan penamaan otomatis (`nama_KempiZzzin.ext`) atau kemas seluruh antrian menjadi satu berkas `kempizzz-hasil.zip` dengan deduplikasi nama otomatis.

---

## Perbandingan

| Kemampuan | KempiZzz | Kompresor Cloud Umum |
| :--- | :--- | :--- |
| **Privasi Berkas** | **100% lokal di browser (0 upload)** | Berkas dikirim ke server eksternal |
| **Penghapusan EXIF / GPS** | **Otomatis saat pengkodean** | Bergantung kebijakan server |
| **Kontrol Kualitas & Target KB** | **Presisi (*binary search* + skala otomatis)** | Sering dikompres sepihak tanpa target pasti |
| **Inspeksi Visual** | **Split slider + Side-by-side + 3 latar** | Umumnya tidak tersedia / terbatas |
| **Responsif Mobile & Tablet** | **Kartu seluler, pengaturan lipat, slider sentuh** | Banyak kontrol desktop yang sempit di ponsel |
| **Dukungan Offline (PWA)** | **Ya** (Service Worker & Web Manifest) | Tidak (wajib koneksi internet penuh) |
| **Biaya & Akun** | **Gratis, tanpa login** | Freemium / batas harian |

---

## Cara Kerja & Arsitektur

```text
  [Drop / Picker / Ctrl+V / Foto Contoh]
                   │
                   ▼
  ┌───────────────────────────────────┐
  │  Validasi Berkas & Tipe MIME      │  ──► JPG, PNG, WebP · Maks. 30 MB/foto
  └────────────────┬──────────────────┘
                   │
                   ▼
  ┌───────────────────────────────────┐
  │  Antrian Paralel Terkendali (×3)  │  ──► AbortController per tugas & debounce 300ms
  │  Decode EXIF + Sisi Terpanjang    │      Isi latar #FFFFFF saat konversi ke JPEG
  └────────────────┬──────────────────┘
                   │
         ┌─────────┴─────────┐
         ▼                   ▼
  [Mode Kualitas]     [Mode Target KB]
  Canvas toBlob       Binary search kualitas
  sesuai slider       (0.08–0.95) + skala aman
         └─────────┬─────────┘
                   │
                   ▼
  ┌───────────────────────────────────┐
  │  Optimal & Dimension Guard        │  ──► Hormati resize/konversi format & target KB
  └────────────────┬──────────────────┘
                   │
                   ├──► [Pratinjau Split / Berdampingan]
                   └──► [Unduh Satuan / Kemas Arsip ZIP]
```

### Pintasan & Tips Penggunaan

| Aksi / Kondisi | Cara Cepat |
| :--- | :--- |
| **Tempel screenshot langsung** | Tekan `Ctrl + V` / `Cmd + V` di mana saja pada halaman |
| **Geser pembanding presisi** | Seret langsung di area gambar, gunakan slider bawah, atau tekan `←` / `→` |
| **Kompresi file PNG lebih maksimal** | Klik saran **"Pakai WebP"** di panel pengaturan untuk memangkas ukuran jauh lebih besar |
| **Penuhi batas ukuran formulir** | Isi kolom **Batas ukuran target (KB)** agar kualitas dioptimalkan otomatis di bawah batas tersebut |

---

## Teknologi Inti

| Lapisan | Teknologi | Kegunaan |
| :--- | :--- | :--- |
| **UI & State** | React 18, TypeScript 5.6 | Komponen modular, hooks terisolasi, *type-safe* |
| **Desain & Styling** | Tailwind CSS 3.4 | Kontras teks WCAG AA, garis batas bersih, animasi GPU, responsif di semua layar |
| **Pipeline Gambar** | HTML5 Canvas, `createImageBitmap`, EXIF Helper | Dekode tunggal berorientasi EXIF, pembatasan sisi terpanjang, *binary search* target KB |
| **Bundling ZIP** | `jszip` | Pengemasan banyak gambar menjadi satu arsip `.zip` di browser |
| **Build & Bundler** | Vite 6 | Build produksi ringkas dan pengembangan instan |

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
│   └── sw.js                   # Service Worker PWA (precache aset inti & fallback navigasi)
├── src/
│   ├── assets/images/          # Aset foto uji arsitektur untuk demo instan
│   ├── components/
│   │   ├── ActionBar.tsx       # Tombol unduh ZIP, tambah foto, dan bersihkan antrian
│   │   ├── CompareSlider.tsx   # Pembanding interaktif Split & Berdampingan
│   │   ├── Dropzone.tsx        # Zona tarik-lepas desktop & pemilih sentuh mobile
│   │   ├── Header.tsx          # Bilah navigasi studio, menu mobile, & logo
│   │   ├── InfoView.tsx        # Tampilan terpisah untuk Keunggulan, Privasi, dan FAQ
│   │   ├── LandingPage.tsx     # Halaman utama editorial, tabel banding, & uji foto contoh
│   │   ├── ResultCard.tsx      # Kartu hasil responsif dengan kontrol aksi untuk mobile
│   │   ├── ResultSummary.tsx   # Ringkasan total penghematan ukuran & rasio kompresi
│   │   ├── ResultTable.tsx     # Tabel hasil detail untuk tablet & desktop
│   │   ├── Segmented.tsx       # Kontrol opsi segmen (sisi terpanjang & format)
│   │   └── SettingsPanel.tsx   # Panel kualitas, sisi terpanjang, format, & target KB
│   ├── hooks/
│   │   ├── useCompressor.ts    # Orkestrasi antrian paralel, pembatalan, ulangi, & state
│   │   ├── useObjectUrls.ts    # Pencabutan otomatis Object URL (anti memory leak)
│   │   ├── useReveal.ts        # Observer animasi scroll-reveal ringan berbasis viewport
│   │   └── useSettings.ts      # Penyimpanan preferensi pengaturan ke localStorage
│   ├── utils/
│   │   ├── buildZip.ts         # Generator arsip ZIP di sisi klien
│   │   ├── compressImage.ts    # Mesin kompresi kanvas deterministik & binary search target KB
│   │   ├── fileChecks.ts       # Validasi MIME/ekstensi & batas 30 MB per berkas
│   │   ├── formatBytes.ts      # Pemformatan ukuran byte & persentase hemat
│   │   └── outputName.ts       # Penamaan keluaran & deduplikasi nama berkas
│   ├── App.tsx                 # Tata letak halaman awal, lembar kerja fokus, & clipboard/drag
│   ├── index.css               # Konfigurasi Tailwind, checkerboard, animasi, & slider sentuh
│   ├── main.tsx                # Entry point aplikasi & registrasi Service Worker produksi
│   ├── types.ts                # Definisi tipe TypeScript
│   └── vite-env.d.ts           # Deklarasi tipe aset Vite
├── index.html
├── metadata.json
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
  <sub>© 2026 KempiZzzin · Developed by <a href="https://www.threads.com/@luthafiyyan_">Luthafiyyan</a> — Kompresor gambar massal di browser dengan fokus pada kecepatan, akurasi, dan privasi.</sub>
</p>
