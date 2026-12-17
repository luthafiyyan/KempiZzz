import React, { useState } from 'react';
import studioSpecimenUrl from '../assets/images/studio_specimen_architecture_1797410613748.jpg';
import { useReveal } from '../hooks/useReveal';
import { Dropzone } from './Dropzone';
import type { AppView } from './Header';

interface LandingPageProps {
  onFilesSelected: (files: FileList | File[]) => void;
  onPickFiles: () => void;
  onNavigate: (view: AppView) => void;
}

const COMPARISON_ROWS = [
  {
    aspect: 'Pemrosesan & Privasi',
    kempizzz: '100% lokal di memori browser (0 byte diunggah)',
    cloud: 'File dikirim dan diproses di server pihak ketiga',
  },
  {
    aspect: 'Metadata EXIF & GPS',
    kempizzz: 'Otomatis dibersihkan saat pengkodean ulang',
    cloud: 'Bergantung pada konfigurasi layanan',
  },
  {
    aspect: 'Batas Antrian Harian',
    kempizzz: 'Tanpa batas jumlah foto per sesi',
    cloud: 'Umumnya dibatasi untuk pengguna gratis',
  },
  {
    aspect: 'Inspeksi Kualitas',
    kempizzz: 'Split slider, berdampingan, dan 3 latar pratinjau',
    cloud: 'Sering kali langsung unduh tanpa pratinjau detail',
  },
  {
    aspect: 'Ketersediaan Offline',
    kempizzz: 'Berjalan normal setelah halaman termuat',
    cloud: 'Memerlukan koneksi internet penuh untuk unggah',
  },
];

const LANDING_FAQS = [
  {
    q: 'Apakah foto benar-benar tidak dikirim ke server?',
    a: 'Benar. KempiZzz memproses seluruh gambar di browser Anda menggunakan Web Worker. Anda dapat memutus koneksi internet setelah halaman dimuat dan kompresi tetap berjalan normal.',
  },
  {
    q: 'Mengapa metadata EXIF dihapus secara otomatis?',
    a: 'Foto dari ponsel atau kamera umumnya menyimpan lokasi GPS, seri perangkat, dan tanggal pemotretan. Menghapus EXIF melindungi privasi sekaligus mengurangi ukuran file.',
  },
  {
    q: 'Format apa yang paling hemat untuk foto website?',
    a: 'Pilih format keluaran WebP pada panel pengaturan saat mengompres foto JPG atau PNG. Rata-rata ukuran file turun 25% hingga 70% dengan ketajaman visual yang tetap terjaga.',
  },
  {
    q: 'Bagaimana jika hasil kompresi ternyata lebih besar dari file asli?',
    a: 'KempiZzz otomatis memeriksa ukuran hasil. Jika foto sudah optimal sebelumnya, berkas asli dipertahankan agar kualitas visual tidak turun sia-sia.',
  },
];

export const LandingPage: React.FC<LandingPageProps> = ({
  onFilesSelected,
  onPickFiles,
  onNavigate,
}) => {
  const [isLoadingSample, setIsLoadingSample] = useState(false);
  const [sampleImgError, setSampleImgError] = useState(false);

  const specimenReveal = useReveal<HTMLElement>();
  const bentoReveal = useReveal<HTMLElement>();
  const compareReveal = useReveal<HTMLElement>();
  const faqReveal = useReveal<HTMLElement>();
  const ctaReveal = useReveal<HTMLElement>();

  const handleLoadSample = async () => {
    if (isLoadingSample) return;
    setIsLoadingSample(true);
    try {
      const response = await fetch(studioSpecimenUrl);
      const blob = await response.blob();
      const file = new File([blob], 'paviliun-arsitektur.jpg', {
        type: blob.type || 'image/jpeg',
      });
      onFilesSelected([file]);
    } finally {
      setIsLoadingSample(false);
    }
  };

  return (
    <div className="space-y-11 sm:space-y-20 pb-8 sm:pb-12">
      {/* 1. Hero Section: Immediately visible (zero scroll-gate latency) */}
      <section aria-labelledby="hero-heading" className="animate-enter pt-1 sm:pt-4">
        <div className="grid grid-cols-1 gap-6 sm:gap-7 lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch lg:gap-12">
          <div className="flex flex-col justify-center">
            <p className="text-xs font-medium leading-relaxed text-muted">
              100% di browser · Tanpa unggahan server · Hapus EXIF otomatis
            </p>

            <h1
              id="hero-heading"
              className="mt-2.5 sm:mt-4 max-w-xl text-[clamp(1.75rem,4.8vw,3.35rem)] font-bold leading-[1.12] tracking-[-0.03em] text-ink [text-wrap:balance]"
            >
              Kompres foto massal tanpa mengirim satu byte pun ke server.
            </h1>

            <p className="mt-3.5 sm:mt-5 max-w-lg text-sm sm:text-base leading-relaxed text-muted">
              Jatuhkan puluhan foto JPG, PNG, atau WebP sekaligus. Seluruh pemrosesan berjalan paralel di perangkat Anda—cepat, tajam, dan siap diunduh satuan atau dalam satu arsip ZIP.
            </p>

            <div className="mt-5 sm:mt-8 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={onPickFiles}
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white shadow-sm transition-[transform,background-color,box-shadow] duration-150 hover:bg-accent-hover active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                Pilih Foto Sekarang
              </button>

              <button
                type="button"
                onClick={handleLoadSample}
                disabled={isLoadingSample}
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-ink transition-[transform,background-color,border-color] duration-150 hover:bg-subtle active:scale-[0.98] disabled:opacity-50 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {isLoadingSample ? 'Memuat contoh…' : 'Uji dengan Foto Contoh'}
              </button>
            </div>
          </div>

          <Dropzone onFilesSelected={onFilesSelected} className="h-full" />
        </div>

        {/* Full-width 4-column specifications strip (pixel-perfect 2x2 mobile, 4x1 tablet/desktop) */}
        <dl className="mt-7 sm:mt-10 grid grid-cols-2 sm:grid-cols-4 gap-px overflow-hidden rounded-2xl border border-border bg-border shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
          <div className="bg-surface px-4 py-3.5 sm:px-6 sm:py-4">
            <dt className="text-[11px] sm:text-xs text-muted">Unggahan ke server</dt>
            <dd className="mt-1 font-mono text-base sm:text-xl font-bold tabular-nums text-ink">
              0 byte
            </dd>
          </div>
          <div className="bg-surface px-4 py-3.5 sm:px-6 sm:py-4">
            <dt className="text-[11px] sm:text-xs text-muted">Eksekusi antrian</dt>
            <dd className="mt-1 font-mono text-base sm:text-xl font-bold tabular-nums text-ink">
              3× paralel
            </dd>
          </div>
          <div className="bg-surface px-4 py-3.5 sm:px-6 sm:py-4">
            <dt className="text-[11px] sm:text-xs text-muted">Metadata EXIF &amp; GPS</dt>
            <dd className="mt-1 font-mono text-base sm:text-xl font-bold text-ink">Dihapus</dd>
          </div>
          <div className="bg-surface px-4 py-3.5 sm:px-6 sm:py-4">
            <dt className="text-[11px] sm:text-xs text-muted">Format keluaran</dt>
            <dd className="mt-1 font-mono text-sm sm:text-xl font-bold leading-snug text-ink">
              JPG · PNG · WebP
            </dd>
          </div>
        </dl>
      </section>

      {/* 2. Mechanism & Proof Showcase with Real Specimen */}
      <section
        ref={specimenReveal.ref}
        aria-labelledby="specimen-heading"
        className={`reveal-base ${specimenReveal.visible ? 'reveal-visible' : ''} rounded-2xl border border-border bg-surface p-5 sm:p-8 shadow-[0_1px_2px_rgba(15,23,42,0.04)]`}
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:gap-8">
          <div className="group overflow-hidden rounded-xl border border-border bg-subtle">
            {!sampleImgError ? (
              <img
                src={studioSpecimenUrl}
                alt="Contoh foto arsitektur paviliun pesisir untuk pengujian kompresi"
                referrerPolicy="no-referrer"
                onError={() => setSampleImgError(true)}
                className="aspect-[16/9] w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
              />
            ) : (
              <div className="flex aspect-[16/9] w-full flex-col items-center justify-center bg-subtle p-6 text-center">
                <p className="text-sm font-semibold text-ink">Foto Uji Arsitektur</p>
                <p className="mt-1 text-xs text-muted">Siap diuji langsung di lembar kerja</p>
              </div>
            )}
          </div>

          <div>
            <p className="font-mono text-xs font-semibold text-accent">Uji Kualitas Nyata</p>
            <h2
              id="specimen-heading"
              className="mt-2 text-xl font-bold tracking-tight text-ink sm:text-2xl [text-wrap:balance]"
            >
              Periksa ketajaman detail sebelum mengunduh hasilnya
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Kompresi agresif sering merusak gradasi langit dan tekstur kayu halus. Di lembar kerja KempiZzz, Anda dapat menggeser pembanding visual secara langsung atau menaruh gambar berdampingan pada resolusi asli sebelum menyimpan berkas.
            </p>

            <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row sm:flex-wrap items-center gap-2.5 sm:gap-3 border-t border-border pt-5">
              <button
                type="button"
                onClick={handleLoadSample}
                disabled={isLoadingSample}
                className="inline-flex min-h-[42px] w-full sm:w-auto items-center justify-center rounded-lg bg-ink px-4 py-2.5 text-xs font-semibold text-white transition-[transform,background-color] duration-150 hover:bg-slate-800 active:scale-[0.98] disabled:opacity-50 whitespace-nowrap"
              >
                {isLoadingSample ? 'Memuat…' : 'Uji Foto Ini di Lembar Kerja'}
              </button>
              <span className="text-center sm:text-left text-xs text-muted">
                Otomatis membuka ruang kerja fokus
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Asymmetric Bento Capabilities (responsive 1-col mobile, 2-col tablet, 3-col desktop) */}
      <section
        id="keunggulan"
        ref={bentoReveal.ref}
        aria-labelledby="capabilities-heading"
        className={`reveal-base ${bentoReveal.visible ? 'reveal-visible' : ''} scroll-mt-24`}
      >
        <div className="max-w-xl">
          <h2
            id="capabilities-heading"
            className="text-2xl font-bold tracking-tight text-ink sm:text-3xl [text-wrap:balance]"
          >
            Dibangun untuk alur kerja cepat dan terkontrol
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Setiap kontrol dirancang untuk memberi kendali penuh atas ukuran berkas akhir tanpa kerumitan teknis.
          </p>
        </div>

        <div className="mt-6 sm:mt-8 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Marquee Card 01 */}
          <div className="rounded-2xl border border-border bg-surface p-5 sm:p-7 md:col-span-2 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-slate-300">
            <span className="font-mono text-xs font-semibold text-accent">01.</span>
            <h3 className="mt-2 text-lg font-semibold text-ink">
              Antrian massal paralel dengan Web Worker
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              Jatuhkan puluhan foto sekaligus atau tempel tangkapan layar via Ctrl+V. KempiZzz mengolah hingga 3 berkas secara paralel di thread terpisah sehingga antarmuka tetap responsif tanpa jeda.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-5 sm:grid-cols-4 text-xs">
              <div>
                <p className="font-semibold text-ink">Validasi Lokal</p>
                <p className="mt-0.5 text-muted">JPG, PNG, WebP · 30 MB</p>
              </div>
              <div>
                <p className="font-semibold text-ink">Kontrol Antrian</p>
                <p className="mt-0.5 text-muted">Batal &amp; ulangi per file</p>
              </div>
              <div>
                <p className="font-semibold text-ink">Deteksi Optimal</p>
                <p className="mt-0.5 text-muted">Jaga berkas jika sudah hemat</p>
              </div>
              <div>
                <p className="font-semibold text-ink">Ekspor Fleksibel</p>
                <p className="mt-0.5 text-muted">Satuan atau 1 arsip ZIP</p>
              </div>
            </div>
          </div>

          {/* Card 02 */}
          <div
            id="privasi"
            className="scroll-mt-24 rounded-2xl border border-border bg-surface p-5 sm:p-7 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-slate-300"
          >
            <span className="font-mono text-xs font-semibold text-accent">02.</span>
            <h3 className="mt-2 text-lg font-semibold text-ink">
              Privasi bawaan &amp; bersih dari EXIF
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Koordinat GPS, model kamera, hingga stempel waktu otomatis dihapus saat pengkodean ulang. Object URL dibersihkan dari memori begitu berkas dihapus.
            </p>
          </div>

          {/* Card 03 */}
          <div className="rounded-2xl border border-border bg-surface p-5 sm:p-7 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-slate-300">
            <span className="font-mono text-xs font-semibold text-accent">03.</span>
            <h3 className="mt-2 text-lg font-semibold text-ink">
              Target ukuran KB &amp; konversi WebP
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Tentukan slider kualitas sendiri, ubah ukuran sisi terpanjang hingga 800px, atau isi batas KB target untuk kebutuhan formulir dan unggahan web.
            </p>
          </div>

          {/* Marquee Card 04 */}
          <div className="rounded-2xl border border-border bg-surface p-5 sm:p-7 md:col-span-2 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-[transform,border-color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-slate-300">
            <span className="font-mono text-xs font-semibold text-accent">04.</span>
            <h3 className="mt-2 text-lg font-semibold text-ink">
              Lembar kerja fokus bebas gangguan begitu foto diunggah
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              Begitu Anda memilih foto, halaman informasi otomatis disembunyikan agar seluruh ruang layar berfokus pada ringkasan penghematan, pembanding visual (Terang, Pola Transparan, Gelap), tabel hasil, dan panel pengaturan tetap di sisi kanan.
            </p>
          </div>
        </div>
      </section>

      {/* 4. Comparison Table (Stacked on mobile, full table on tablet & desktop) */}
      <section
        ref={compareReveal.ref}
        aria-labelledby="comparison-heading"
        className={`reveal-base ${compareReveal.visible ? 'reveal-visible' : ''}`}
      >
        <div className="max-w-xl">
          <h2
            id="comparison-heading"
            className="text-2xl font-bold tracking-tight text-ink sm:text-3xl"
          >
            KempiZzz dibanding kompresor berbasis cloud
          </h2>
          <p className="mt-2 text-sm text-muted">
            Perbandingan langsung arsitektur pemrosesan lokal dengan layanan pengunggahan tradisional.
          </p>
        </div>

        {/* Mobile stacked comparison (< 640px, zero horizontal overflow) */}
        <div className="mt-5 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface sm:hidden">
          {COMPARISON_ROWS.map((row) => (
            <div key={row.aspect} className="space-y-2 p-4">
              <p className="text-xs font-semibold text-ink">{row.aspect}</p>
              <dl className="space-y-1.5 text-xs">
                <div className="grid grid-cols-[72px_1fr] gap-2">
                  <dt className="font-medium text-accent">KempiZzz</dt>
                  <dd className="font-medium text-ink">{row.kempizzz}</dd>
                </div>
                <div className="grid grid-cols-[72px_1fr] gap-2">
                  <dt className="text-muted">Cloud</dt>
                  <dd className="text-muted">{row.cloud}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>

        {/* Tablet & Desktop comparison table (>= 640px) */}
        <div className="mt-6 hidden overflow-x-auto rounded-2xl border border-border bg-surface shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-canvas/70 text-xs font-semibold text-muted">
                <th className="px-5 py-3.5">Aspek</th>
                <th className="px-5 py-3.5 text-ink">KempiZzz</th>
                <th className="px-5 py-3.5">Kompresor Cloud Umum</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.aspect} className="transition-colors hover:bg-subtle/40">
                  <td className="px-5 py-3.5 font-medium text-ink">{row.aspect}</td>
                  <td className="px-5 py-3.5 font-medium text-accent">{row.kempizzz}</td>
                  <td className="px-5 py-3.5 text-muted">{row.cloud}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 5. FAQ Section */}
      <section
        id="faq"
        ref={faqReveal.ref}
        aria-labelledby="faq-heading"
        className={`reveal-base ${faqReveal.visible ? 'reveal-visible' : ''} scroll-mt-24`}
      >
        <h2 id="faq-heading" className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
          Pertanyaan yang sering diajukan
        </h2>
        <div className="mt-6 divide-y divide-border border-y border-border">
          {LANDING_FAQS.map((item, idx) => (
            <details key={item.q} className="group py-4" open={idx === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-ink marker:hidden">
                <span>{item.q}</span>
                <svg
                  className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-open:rotate-180"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </summary>
              <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* 6. Conversion Strip */}
      <section
        ref={ctaReveal.ref}
        className={`reveal-base ${ctaReveal.visible ? 'reveal-visible' : ''} rounded-2xl border border-border bg-surface p-5 sm:p-10 shadow-[0_1px_2px_rgba(15,23,42,0.04)]`}
      >
        <div className="flex flex-col justify-between gap-5 sm:gap-6 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="text-lg font-bold tracking-tight text-ink sm:text-2xl [text-wrap:balance]">
              Siap mengecilkan foto Anda tanpa mengunggah ke server?
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-muted">
              Pilih berkas dari perangkat atau uji langsung dengan foto contoh sekarang.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={onPickFiles}
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-[transform,background-color] duration-150 hover:bg-accent-hover active:scale-[0.98] whitespace-nowrap"
            >
              Pilih Foto
            </button>
            <button
              type="button"
              onClick={handleLoadSample}
              disabled={isLoadingSample}
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-[transform,background-color] duration-150 hover:bg-subtle active:scale-[0.98] disabled:opacity-50 whitespace-nowrap"
            >
              Uji Foto Contoh
            </button>
          </div>
        </div>
      </section>

      {/* 7. Quiet Footer */}
      <footer className="flex flex-col items-center gap-3.5 border-t border-border pt-6 text-center text-xs text-muted sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4 sm:text-left">
        <div className="order-1 flex flex-wrap items-center justify-center gap-2 sm:order-2 sm:gap-5">
          <button
            type="button"
            onClick={() => onNavigate('keunggulan')}
            className="min-h-[36px] px-1.5 py-1.5 font-medium text-ink transition-colors hover:text-accent sm:px-0 sm:font-normal sm:text-muted sm:hover:text-ink"
          >
            Keunggulan
          </button>
          <span aria-hidden="true" className="text-border sm:hidden">
            ·
          </span>
          <button
            type="button"
            onClick={() => onNavigate('privasi')}
            className="min-h-[36px] px-1.5 py-1.5 font-medium text-ink transition-colors hover:text-accent sm:px-0 sm:font-normal sm:text-muted sm:hover:text-ink"
          >
            Privasi
          </button>
          <span aria-hidden="true" className="text-border sm:hidden">
            ·
          </span>
          <button
            type="button"
            onClick={() => onNavigate('faq')}
            className="min-h-[36px] px-1.5 py-1.5 font-medium text-ink transition-colors hover:text-accent sm:px-0 sm:font-normal sm:text-muted sm:hover:text-ink"
          >
            FAQ
          </button>
        </div>

        <p className="order-2 leading-relaxed text-ink sm:order-1">
          <span className="font-medium">© 2026 KempiZzzin.</span> Developed by{' '}
          <a
            href="https://www.threads.com/@luthafiyyan_"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-ink underline decoration-border underline-offset-2 transition-colors hover:text-accent hover:decoration-accent"
          >
            Luthafiyyan
          </a>
          <span className="hidden text-muted sm:inline" aria-hidden="true">
            {' '}
            —{' '}
          </span>
          <span className="mt-0.5 block text-muted sm:mt-0 sm:inline">
            Kompresor gambar massal di browser.
          </span>
        </p>
      </footer>
    </div>
  );
};
