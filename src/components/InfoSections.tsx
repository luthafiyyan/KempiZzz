import React from 'react';

const FEATURES = [
  {
    index: '01',
    title: 'Proses lokal di perangkat Anda',
    description:
      'Semua kompresi dijalankan langsung menggunakan Web Worker browser. Foto tidak pernah dikirim atau disimpan ke server eksternal mana pun.',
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
];

export const InfoSections: React.FC = () => {
  return (
    <div className="mt-20 space-y-16 border-t border-border pt-14">
      {/* Keunggulan */}
      <section id="keunggulan" className="scroll-mt-24">
        <div className="max-w-xl">
          <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl [text-wrap:balance]">
            Dirancang untuk alur kerja cepat tanpa mengorbankan kualitas
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Ringan dibuka di perangkat apa saja, tanpa pendaftaran akun, tanpa watermark, dan tanpa batasan harian.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 border-t border-border pt-8 md:grid-cols-3">
          {FEATURES.map((item) => (
            <div key={item.index} className="space-y-2">
              <span className="font-mono text-xs font-semibold text-accent">{item.index}.</span>
              <h3 className="text-base font-semibold text-ink">{item.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Privasi */}
      <section
        id="privasi"
        className="scroll-mt-24 rounded-2xl border border-border bg-surface p-6 sm:p-8 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-ink sm:text-xl">
              Privasi bawaan sejak arsitektur pertama
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Berbeda dari layanan kompresi berbasis cloud yang mengharuskan Anda mengunggah file ke server pihak ketiga, seluruh pemrosesan gambar di KempiZzz terjadi di dalam sandbox browser Anda sendiri.
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-4 border-t border-border pt-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <dt className="text-xs text-muted">Unggahan ke server</dt>
              <dd className="mt-1 font-mono text-lg font-bold tabular-nums text-ink">0 byte</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Metadata EXIF &amp; GPS</dt>
              <dd className="mt-1 font-mono text-lg font-bold text-ink">Dihapus</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Format didukung</dt>
              <dd className="mt-1 font-mono text-sm font-semibold text-ink">JPG · PNG · WebP</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Batas ukuran per foto</dt>
              <dd className="mt-1 font-mono text-sm font-semibold tabular-nums text-ink">
                Maks. 30 MB
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24">
        <h2 className="text-xl font-bold tracking-tight text-ink sm:text-2xl">
          Pertanyaan yang sering diajukan
        </h2>
        <div className="mt-6 divide-y divide-border border-y border-border">
          {FAQS.map((item) => (
            <details key={item.q} className="group py-4">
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

      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6 pb-8 text-xs text-muted">
        <p>KempiZzz — Kompresor gambar massal langsung di browser.</p>
        <p>JPG · PNG · WebP · Tanpa unggahan server</p>
      </footer>
    </div>
  );
};
