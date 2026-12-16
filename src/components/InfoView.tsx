import React from 'react';
import type { AppView } from './Header';

interface InfoViewProps {
  view: Exclude<AppView, 'kompresor'>;
  hasActiveItems: boolean;
  onBackToWorkspace: () => void;
  onPickFiles: () => void;
}

const FEATURES = [
  {
    index: '01',
    title: 'Proses lokal di perangkat Anda',
    description:
      'Seluruh kompresi dijalankan langsung menggunakan Web Worker browser. Foto tidak pernah dikirim atau disimpan ke server eksternal mana pun.',
  },
  {
    index: '02',
    title: 'Kompresi massal tanpa batas antrian',
    description:
      'Jatuhkan puluhan foto sekaligus, pantau progres tiap berkas secara real-time, lalu unduh satu per satu atau kemas otomatis menjadi arsip ZIP.',
  },
  {
    index: '03',
    title: 'Kontrol presisi & pratinjau langsung',
    description:
      'Atur kualitas, dimensi maksimum, konversi ke WebP atau JPEG, hingga batas ukuran KB target, lalu periksa detailnya dengan slider sebelum-sesudah.',
  },
  {
    index: '04',
    title: 'Deteksi hasil optimal otomatis',
    description:
      'Apabila file hasil kompresi tidak jauh lebih kecil dari aslinya, KempiZzz mempertahankan berkas asli agar kualitas tidak turun sia-sia.',
  },
  {
    index: '05',
    title: 'Tempel gambar instan dari clipboard',
    description:
      'Tekan Ctrl+V atau Cmd+V di mana saja untuk langsung memasukkan tangkapan layar ke antrian kompresi tanpa perlu menyimpannya terlebih dahulu.',
  },
  {
    index: '06',
    title: 'Bekerja ringan bahkan saat offline',
    description:
      'Setelah halaman dimuat sekali, KempiZzz tetap siap digunakan tanpa memerlukan koneksi server untuk mengolah foto Anda.',
  },
];

const FAQS = [
  {
    q: 'Apakah foto saya aman dan benar-benar tidak diunggah?',
    a: 'Ya. KempiZzz memproses seluruh gambar di memori browser Anda secara lokal. Anda bahkan tetap bisa mengompres foto setelah halaman dimuat meskipun koneksi internet terputus.',
  },
  {
    q: 'Mengapa metadata EXIF dihapus secara otomatis?',
    a: 'Foto dari ponsel atau kamera sering menyimpan koordinat GPS, tipe perangkat, dan waktu pengambilan. Menghapus EXIF menjaga privasi Anda sekaligus memangkas ukuran file.',
  },
  {
    q: 'Kapan sebaiknya mengubah format keluaran ke WebP?',
    a: 'Jika Anda mengompres gambar PNG atau foto untuk kebutuhan website, format WebP dapat menghasilkan ukuran 25% hingga 70% lebih kecil dibandingkan PNG atau JPEG dengan kualitas visual yang setara.',
  },
  {
    q: 'Mengapa beberapa foto berstatus "Optimal"?',
    a: 'Jika hasil kompresi berukuran hampir sama atau lebih besar dari file asli (misalnya foto yang sudah dikompres sebelumnya), KempiZzz mempertahankan file asli agar kualitas tidak turun sia-sia.',
  },
  {
    q: 'Apakah mengubah pengaturan akan memproses ulang foto yang sudah masuk?',
    a: 'Ya. Setiap kali Anda mengubah kualitas, dimensi maksimal, format keluaran, atau target KB, seluruh antrian foto otomatis diproses ulang dari file asli.',
  },
];

export const InfoView: React.FC<InfoViewProps> = ({
  view,
  hasActiveItems,
  onBackToWorkspace,
  onPickFiles,
}) => {
  return (
    <div key={view} className="animate-enter mx-auto max-w-4xl py-2 sm:py-4">
      <div className="mb-6 sm:mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4 sm:pb-5">
        <button
          type="button"
          onClick={onBackToWorkspace}
          className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-accent"
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="m15 18-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>{hasActiveItems ? 'Kembali ke lembar kerja' : 'Kembali ke kompresor'}</span>
        </button>

        {!hasActiveItems && (
          <button
            type="button"
            onClick={onPickFiles}
            className="inline-flex min-h-[40px] items-center rounded-lg bg-ink px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap"
          >
            Mulai Kompres Foto
          </button>
        )}
      </div>

      {view === 'keunggulan' && (
        <section aria-labelledby="heading-keunggulan">
          <div className="max-w-2xl">
            <h1
              id="heading-keunggulan"
              className="text-2xl font-bold tracking-tight text-ink sm:text-3xl [text-wrap:balance]"
            >
              Dirancang untuk alur kerja cepat tanpa mengorbankan kualitas
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Ringan dibuka di perangkat apa saja, tanpa pendaftaran akun, tanpa watermark, dan tanpa batasan harian.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 border-t border-border pt-8 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((item) => (
              <div key={item.index} className="space-y-2">
                <span className="font-mono text-xs font-semibold text-accent">{item.index}.</span>
                <h2 className="text-base font-semibold text-ink">{item.title}</h2>
                <p className="text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {view === 'privasi' && (
        <section aria-labelledby="heading-privasi" className="space-y-8">
          <div className="max-w-2xl">
            <h1
              id="heading-privasi"
              className="text-2xl font-bold tracking-tight text-ink sm:text-3xl [text-wrap:balance]"
            >
              Privasi bawaan sejak arsitektur pertama
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted">
              Berbeda dari layanan kompresi berbasis cloud yang mengharuskan Anda mengunggah file ke server pihak ketiga, seluruh pemrosesan gambar di KempiZzz terjadi di dalam sandbox browser Anda sendiri.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-5 sm:p-8 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
            <dl className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              <div>
                <dt className="text-xs text-muted">Unggahan ke server</dt>
                <dd className="mt-1.5 font-mono text-xl sm:text-2xl font-bold tabular-nums text-ink">
                  0 byte
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Metadata EXIF &amp; GPS</dt>
                <dd className="mt-1.5 font-mono text-xl sm:text-2xl font-bold text-ink">Dihapus</dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Format didukung</dt>
                <dd className="mt-1.5 font-mono text-sm sm:text-base font-semibold text-ink">
                  JPG · PNG · WebP
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted">Batas ukuran per foto</dt>
                <dd className="mt-1.5 font-mono text-sm sm:text-base font-semibold tabular-nums text-ink">
                  Maks. 30 MB
                </dd>
              </div>
            </dl>
          </div>

          <div className="grid grid-cols-1 gap-6 border-t border-border pt-8 sm:grid-cols-2">
            <div>
              <h2 className="text-sm font-semibold text-ink">Apa saja yang dibersihkan?</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Data lokasi GPS, merek dan seri kamera, parameter lensa, tanggal pemotretan, serta thumbnail tersembunyi di dalam header EXIF otomatis dihapus saat gambar dikodekan ulang.
              </p>
            </div>
            <div>
              <h2 className="text-sm font-semibold text-ink">Bagaimana memori dikelola?</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Object URL sementara dicabut otomatis saat foto dihapus dari antrian atau ketika tab ditutup, memastikan penggunaan RAM tetap ringan meskipun mengolah banyak gambar.
              </p>
            </div>
          </div>
        </section>
      )}

      {view === 'faq' && (
        <section aria-labelledby="heading-faq">
          <div className="max-w-2xl">
            <h1
              id="heading-faq"
              className="text-2xl font-bold tracking-tight text-ink sm:text-3xl"
            >
              Pertanyaan yang sering diajukan
            </h1>
            <p className="mt-2 text-sm text-muted">
              Jawaban singkat seputar cara kerja, keamanan berkas, dan format gambar di KempiZzz.
            </p>
          </div>

          <div className="mt-8 divide-y divide-border border-y border-border">
            {FAQS.map((item) => (
              <details key={item.q} className="group py-4" open={item === FAQS[0]}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-ink marker:hidden">
                  <span>{item.q}</span>
                  <svg
                    className="h-4 w-4 shrink-0 text-muted transition-transform duration-150 group-open:rotate-180"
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
      )}
    </div>
  );
};
