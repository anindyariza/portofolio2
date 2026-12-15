import { motion } from 'framer-motion';

export function SectionHeader({
  title,
  watermark = 'Portofolio. / Anindya Riza Al-Fath',
  align = 'left',
  headingId,
}) {
  const alignmentClass = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={`max-w-2xl ${alignmentClass}`}
    >
      <p className="font-sans text-xs sm:text-sm tracking-wide text-[#9A9A9A]">
        <span className="font-semibold text-[#FFFFFF]">Portofolio.</span>{' '}
        <span aria-hidden="true">/</span>{' '}
        <span>{watermark.replace(/^Portofolio\.\s*[—/]\s*/, '')}</span>
      </p>
      <h2
        id={headingId}
        className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-[-0.02em] text-[#FFFFFF]"
      >
        {title}
      </h2>
    </motion.div>
  );
}
