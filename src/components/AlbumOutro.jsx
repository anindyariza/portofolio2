import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from '../lib/router';
import { EASE_OUT } from '../lib/motion';

export function AlbumOutro({ otherAlbum }) {
  return (
    <footer className="border-t border-white/10 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="flex flex-col gap-7 rounded-2xl border-2 border-white/90 bg-[#1E1E1E] p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:gap-10"
        >
          <div className="min-w-0 max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#9A9A9A]">
              Album Lainnya
            </p>
            <h2 className="mt-2 font-display text-2xl font-extrabold uppercase tracking-tight text-[#FFFFFF] sm:text-3xl">
              {otherAlbum.title}
            </h2>
            <p className="mt-2 font-sans text-sm leading-relaxed text-[#CCCCCC] sm:text-base">
              {otherAlbum.description}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:shrink-0">
            <Link
              to={otherAlbum.to}
              className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#FFFFFF] px-5 py-3 text-sm font-semibold text-[#141414] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E5E5E5] active:scale-[0.99]"
            >
              {otherAlbum.cta}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
            <Link
              to="/#keahlian"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/30 bg-[#141414] px-5 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:border-white hover:bg-[#262626]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Kembali ke Keahlian
            </Link>
          </div>
        </motion.div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-[#9A9A9A] sm:flex-row sm:items-center sm:justify-between sm:text-sm">
          <p>
            <span className="font-display font-bold text-[#FFFFFF]">Portofolio.</span>{' '}
            <span>Anindya Riza Al-Fath</span>
          </p>
          <p>Photographer &amp; Videographer, Institut Teknologi Kalimantan</p>
        </div>
      </div>
    </footer>
  );
}
