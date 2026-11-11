# DESIGN.md — KempiZzz Studio

## 1. Direction & Style Archetype
- **Aesthetic**: Swiss Minimalist Utility (International Typographic Style + Digital Darkroom Instrument).
- **Core Feeling**: Fast, reliable, utilitarian, tactile, zero fluff. Feels like an essential desktop utility ported cleanly to the web.
- **Audience**: Developers, designers, photographers, and daily users who need images compressed to exact targets without sending data to unknown servers.

---

## 2. Anti-Slop Hard Gates & Enforcement Rules
*Berdasarkan framework anti-slop (miqdadbadjuber/anti-slop)*:

1. **R-01 [Color]**: Dilarang keras memakai gradient generic ungu-ke-biru/pink (purple gradient tropes). Gunakan palet monokromatik terstruktur dengan satu aksen tegas (Swiss Precision Blue / #0052FF).
2. **R-02 [Typography/Copy]**: Dilarang menggunakan karakter em dash (`—`) di judul, deskripsi, atau placeholder kosong. Gunakan pemisah teknis seperti `/`, `·`, atau `-`. Tulis teks padat dan fungsional tanpa marketing fluff khas AI.
3. **R-03 [Borders & Surfaces]**: Hindari `glassmorphism` mengambang berlebihan dengan `backdrop-blur` tebal tanpa alasan fungsional. Gunakan hairline border 1px yang tegas (`#E4E4E2` / `#28292D`). Radius sudut terukur (6px - 8px), bukan `rounded-3xl` gelembung.
4. **R-04 [Data Display]**: Metrik hasil kompresi harus menampilkan **Visual Delta** (bar perbandingan ukuran sebelum vs sesudah yang proporsional), bukan hanya 4 kotak angka statis terpisah.
5. **R-05 [Tactile Controls]**: Tab, slider, dan input harus memiliki keyboard focus state yang jelas (`focus-visible:ring-2`), feedback aktif yang responsif, dan font monospace (`JetBrains Mono`) untuk nilai ukuran dan dimensi.
6. **R-06 [CSS Integrity]**: Zero `!important` war di file CSS. Gunakan token Tailwind v4 secara semantik dan konsisten.

---

## 3. Design Tokens

### Colors
| Token | Light Mode | Dark Mode | Fungsi |
|---|---|---|---|
| `bg-canvas` | `#F9F9F8` (Warm Paper) | `#101113` (Deep Carbon) | Latar belakang utama |
| `surface-base` | `#FFFFFF` | `#18191C` | Kontainer utama & panel kerja |
| `surface-subtle` | `#F2F2F0` | `#202124` | Input, segmented control background |
| `border-hairline` | `#E4E4E1` | `#282A2E` | Garis batas 1px presisi |
| `text-primary` | `#111214` | `#F4F4F6` | Heading & teks utama |
| `text-secondary` | `#585A5E` | `#96989E` | Keterangan & label |
| `accent-primary` | `#0052FF` | `#3B82F6` | Aksen aksi primer, slider, toggle |
| `accent-success` | `#059669` | `#10B981` | Indikator penghematan byte |

### Typography
- **Primary Body & UI**: `Plus Jakarta Sans`, sans-serif (tracking-tight, berat 500-700 untuk hierarki tegas).
- **Data & Telemetry**: `JetBrains Mono`, monospace tabular-nums untuk ukuran byte, resolusi piksel, persentase, dan waktu proses.

### Layout & Spacing
- Container maksimal `max-w-6xl` (1152px) agar fokus kerja tidak menyebar terlalu lebar di monitor ultra-wide.
- Grid dua kolom asimetris: Area Dropzone & Antrean File di sisi utama (lebar), Panel Pengaturan Kompresi di sisi pendukung (ringkas & sticky).
