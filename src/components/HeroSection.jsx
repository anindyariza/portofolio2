import { useState } from 'react';
import { motion } from 'framer-motion';
import { HERO_DATA } from '../data/portfolioData';
import { EASE_OUT } from '../lib/motion';
import { Link } from '../lib/router';

const heroTextContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.12 },
  },
};

const heroTextItem = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT },
  },
};

export function HeroSection() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100dvh] snap-start items-center justify-center overflow-hidden bg-[#141414] px-4 sm:px-6 lg:px-8 pt-20 pb-10 sm:pb-14"
    >
      {/* Hero image rendered directly in HTML with fetchPriority="high" (R-40) */}
      {!imgFailed && (
        <motion.img
          src={HERO_DATA.backgroundImage}
          alt={HERO_DATA.backgroundAlt}
          width={1920}
          height={1280}
          fetchpriority="high"
          decoding="async"
          onError={() => setImgFailed(true)}
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            opacity: { duration: 1.1, ease: 'easeOut' },
            scale: { duration: 1.6, ease: EASE_OUT },
          }}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      )}

      {/* Lighter dark scrim: background tetap terlihat jelas, teks tetap kontras */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="absolute inset-0 bg-[#141414]/20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 48%, rgba(20,20,20,0.4) 0%, rgba(20,20,20,0.55) 60%, rgba(20,20,20,0.85) 100%)',
        }}
      />

      <motion.div
        className="relative z-10 mx-auto max-w-4xl text-center"
        variants={heroTextContainer}
        initial="hidden"
        animate="show"
      >
        <motion.p
          variants={heroTextItem}
          className="font-display text-sm sm:text-xl font-light tracking-wide text-[#CCCCCC]"
        >
          {HERO_DATA.intro}
        </motion.p>

        <motion.h1
          id="hero-heading"
          variants={heroTextItem}
          className="mt-3 font-display text-[clamp(2.5rem,11vw,3rem)] sm:text-7xl lg:text-8xl font-black uppercase tracking-[-0.02em] leading-[0.95] text-[#FFFFFF]"
        >
          {HERO_DATA.title}
        </motion.h1>

        <motion.p
          variants={heroTextItem}
          className="mt-4 font-display text-base sm:text-2xl font-light tracking-wide text-[#CCCCCC]"
        >
          {HERO_DATA.subtitle}
        </motion.p>

        <motion.div
          variants={heroTextItem}
          className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:mt-10 sm:gap-4"
        >
          <Link
            to="/album/fotografi"
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#FFFFFF] px-5 sm:px-6 py-3 text-sm font-semibold text-[#141414] hover:bg-[#E5E5E5] hover:-translate-y-0.5 active:scale-[0.99] transition-all duration-200"
          >
            Lihat Karya
          </Link>
          <a
            href="#kontak"
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border-2 border-white/85 bg-[#141414]/80 px-5 sm:px-6 py-3 text-sm font-semibold text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#141414] hover:-translate-y-0.5 active:scale-[0.99] transition-all duration-200"
          >
            Hubungi Saya
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
