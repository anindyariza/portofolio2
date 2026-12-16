import { motion } from 'framer-motion';
import { EASE_OUT } from '../lib/motion';

const headerContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
};

const headerEyebrow = {
  hidden: { opacity: 0, y: 10 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: EASE_OUT },
  },
};

const headerTitle = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: EASE_OUT },
  },
};

const headerAccent = {
  hidden: { opacity: 0, scaleX: 0 },
  show: {
    opacity: 1,
    scaleX: 1,
    transition: { duration: 0.55, ease: EASE_OUT },
  },
};

export function SectionHeader({
  title,
  watermark = 'Portofolio. / Anindya Riza Al-Fath',
  align = 'left',
  headingId,
}) {
  const isCentered = align === 'center';
  const alignmentClass = isCentered ? 'text-center mx-auto' : 'text-left';

  return (
    <motion.div
      variants={headerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      className={`max-w-2xl ${alignmentClass}`}
    >
      <motion.p
        variants={headerEyebrow}
        className="font-sans text-xs sm:text-sm tracking-wide text-[#9A9A9A]"
      >
        <span className="font-semibold text-[#FFFFFF]">Portofolio.</span>{' '}
        <span aria-hidden="true">/</span>{' '}
        <span>{watermark.replace(/^Portofolio\.\s*[—/]\s*/, '')}</span>
      </motion.p>
      <motion.h2
        id={headingId}
        variants={headerTitle}
        className="mt-2 font-display text-[1.75rem] sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-[-0.02em] text-[#FFFFFF]"
      >
        {title}
      </motion.h2>
      <motion.span
        aria-hidden="true"
        variants={headerAccent}
        className={`mt-3 block h-[3px] w-12 origin-left rounded-full bg-[#3B82F6] ${
          isCentered ? 'mx-auto origin-center' : ''
        }`}
      />
    </motion.div>
  );
}
