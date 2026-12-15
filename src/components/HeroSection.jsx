import { useState } from 'react';
import { motion } from 'framer-motion';
import { HERO_DATA } from '../data/portfolioData';

export function HeroSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[88dvh] md:min-h-[100dvh] items-center justify-center overflow-hidden bg-[#141414] px-4 sm:px-6 lg:px-8 pt-20 pb-14"
    >
      {/* Hero image rendered directly in HTML with fetchPriority="high" (R-40) */}
      {!imgFailed && (
        <img
          src={HERO_DATA.backgroundImage}
          alt={HERO_DATA.backgroundAlt}
          width={1920}
          height={1280}
          fetchpriority="high"
          decoding="async"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      )}

      {/* Lighter dark scrim: background tetap terlihat jelas, teks tetap kontras */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#141414]/20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 48%, rgba(20,20,20,0.4) 0%, rgba(20,20,20,0.55) 60%, rgba(20,20,20,0.85) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="font-display text-sm sm:text-xl font-light tracking-wide text-[#CCCCCC]"
        >
          {HERO_DATA.intro}
        </motion.p>

        <motion.h1
          id="hero-heading"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
          className="mt-3 font-display text-[2.75rem] min-[380px]:text-5xl sm:text-7xl lg:text-8xl font-black uppercase tracking-[-0.02em] leading-[0.95] text-[#FFFFFF]"
        >
          {HERO_DATA.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16, ease: 'easeOut' }}
          className="mt-4 font-display text-base sm:text-2xl font-light tracking-wide text-[#CCCCCC]"
        >
          {HERO_DATA.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.24, ease: 'easeOut' }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
        >
          <a
            href="#fotografi"
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#FFFFFF] px-5 sm:px-6 py-3 text-sm font-semibold text-[#141414] hover:bg-[#E5E5E5] active:scale-[0.99] transition-all"
          >
            Lihat Karya
          </a>
          <a
            href="#kontak"
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border-2 border-white/85 bg-[#141414]/80 px-5 sm:px-6 py-3 text-sm font-semibold text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#141414] active:scale-[0.99] transition-all"
          >
            Hubungi Saya
          </a>
        </motion.div>
      </div>
    </section>
  );
}
