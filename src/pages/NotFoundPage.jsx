import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { Link } from '../lib/router';

export function NotFoundPage() {
  return (
    <section className="flex min-h-[100dvh] flex-col items-center justify-center px-4 py-24 text-center sm:px-6 lg:px-8">
      <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#9A9A9A]">
        Error 404
      </p>
      <h1 className="mt-4 max-w-3xl font-display text-3xl font-extrabold uppercase leading-[1.05] tracking-tight text-[#FFFFFF] sm:text-5xl lg:text-6xl">
        Halaman Tidak Ditemukan.
      </h1>
      <span aria-hidden="true" className="mt-5 block h-[3px] w-12 rounded-full bg-[#3B82F6]" />
      <p className="mt-5 max-w-md font-sans text-sm leading-relaxed text-[#CCCCCC] sm:text-base">
        Album atau halaman yang Anda cari tidak tersedia. Kembali ke portofolio untuk melihat
        karya lainnya.
      </p>

      <div className="mt-8 flex w-full max-w-md flex-col justify-center gap-3 min-[420px]:max-w-none min-[420px]:flex-row min-[420px]:flex-wrap">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#FFFFFF] px-5 py-3 text-sm font-semibold text-[#141414] transition-colors hover:bg-[#E5E5E5]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Kembali ke Beranda
        </Link>
        <Link
          to="/album/fotografi"
          className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-[#1E1E1E] px-5 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:border-white hover:bg-[#2A2A2A]"
        >
          Album Fotografi
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
        <Link
          to="/album/videografi"
          className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/25 bg-[#1E1E1E] px-5 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:border-white hover:bg-[#2A2A2A]"
        >
          Album Videografi
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </section>
  );
}
