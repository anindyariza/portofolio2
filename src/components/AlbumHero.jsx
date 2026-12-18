import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from '../lib/router';
import { EASE_OUT } from '../lib/motion';

const heroContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_OUT },
  },
};

export function AlbumHero({ index, category, title, description, meta, otherAlbum }) {
  return (
    <section className="relative overflow-hidden px-4 pb-10 pt-24 sm:px-6 sm:pb-14 sm:pt-28 lg:px-8 lg:pb-16 lg:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#3B82F6]/10 blur-3xl sm:h-96 sm:w-96"
      />

      <div className="relative mx-auto max-w-6xl">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-[#9A9A9A] sm:text-sm"
        >
          <Link
            to="/"
            className="font-semibold text-[#CCCCCC] transition-colors hover:text-[#FFFFFF]"
          >
            Portofolio.
          </Link>
          <span aria-hidden="true">/</span>
          <span>Album</span>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-[#FFFFFF]">
            {category}
          </span>
        </nav>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:mt-10 lg:grid-cols-12 lg:items-end lg:gap-10">
          <motion.div
            variants={heroContainer}
            initial="hidden"
            animate="show"
            className="min-w-0 lg:col-span-8"
          >
            <motion.p
              variants={heroItem}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#1E1E1E] px-3.5 py-1.5 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-[#CCCCCC] sm:text-xs"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#3B82F6]" aria-hidden="true" />
              Album {index} — {category}
            </motion.p>

            <motion.h1
              variants={heroItem}
              className="mt-4 font-display text-[clamp(2.75rem,9vw,5.5rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.03em] text-[#FFFFFF]"
            >
              {title}
            </motion.h1>

            <motion.span
              aria-hidden="true"
              variants={heroItem}
              className="mt-5 block h-[3px] w-16 rounded-full bg-[#3B82F6]"
            />

            <motion.p
              variants={heroItem}
              className="mt-5 max-w-2xl font-sans text-sm leading-relaxed text-[#CCCCCC] sm:text-base lg:text-lg"
            >
              {description}
            </motion.p>

            <motion.div variants={heroItem} className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/#keahlian"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-[#1E1E1E] px-4 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:border-white hover:bg-[#2A2A2A] min-[420px]:w-auto"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Kembali ke Keahlian
              </Link>
              <Link
                to={otherAlbum.to}
                className="group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border-2 border-white/90 bg-[#FFFFFF] px-4 py-2.5 text-sm font-semibold text-[#141414] transition-colors hover:bg-[#E5E5E5] min-[420px]:w-auto"
              >
                {otherAlbum.label}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </motion.div>
          </motion.div>

          <motion.dl
            variants={heroContainer}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1"
          >
            {meta.map((item) => (
              <motion.div
                key={item.label}
                variants={heroItem}
                className="flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-[#1E1E1E]/85 px-4 py-3 backdrop-blur-sm sm:block lg:px-5 lg:py-4"
              >
                <dt className="text-[0.65rem] font-medium uppercase tracking-[0.18em] text-[#9A9A9A] sm:text-xs">
                  {item.label}
                </dt>
                <dd className="text-right font-display text-sm font-bold text-[#FFFFFF] sm:mt-1 sm:text-left sm:text-base lg:text-lg">
                  {item.value}
                </dd>
              </motion.div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  );
}
