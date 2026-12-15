import { useState } from 'react';
import { motion } from 'framer-motion';
import { ABOUT_DATA } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function AboutSection() {
  const [topImgFailed, setTopImgFailed] = useState(false);
  const [bottomImgFailed, setBottomImgFailed] = useState(false);

  return (
    <section
      id="tentang"
      aria-labelledby="tentang-heading"
      className="py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/10"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
        {/* Left column: signature 2-piece split-frame portrait */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="lg:col-span-5 min-w-0"
        >
          <div className="mx-auto grid max-w-sm grid-cols-1 gap-3">
            {/* Top frame: foto utama (me.jpg) */}
            <div className="framed-media aspect-[16/10] w-full shadow-lg">
              {topImgFailed ? (
                <div className="flex h-full w-full items-center justify-center p-4 text-center text-sm text-[#CCCCCC]">
                  Foto profil belum tersedia (me.jpg)
                </div>
              ) : (
                <img
                  src={ABOUT_DATA.splitPortraitTopImage}
                  alt={ABOUT_DATA.splitPortraitTopAlt}
                  width={1000}
                  height={625}
                  loading="lazy"
                  onError={() => setTopImgFailed(true)}
                  className="h-full w-full object-cover object-[50%_20%] transition-transform duration-500 hover:scale-105"
                />
              )}
            </div>

            {/* Bottom frame: foto kedua (me1.jpg), offset only on desktop for split-card feel */}
            <div className="framed-media aspect-[16/11] w-full lg:w-[92%] lg:justify-self-end shadow-lg">
              {bottomImgFailed ? (
                <div className="flex h-full w-full items-center justify-center p-4 text-center text-sm text-[#CCCCCC]">
                  Foto kedua belum tersedia (me1.jpg)
                </div>
              ) : (
                <img
                  src={ABOUT_DATA.splitPortraitBottomImage}
                  alt={ABOUT_DATA.splitPortraitBottomAlt}
                  width={1000}
                  height={688}
                  loading="lazy"
                  onError={() => setBottomImgFailed(true)}
                  className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
                />
              )}
            </div>
          </div>
        </motion.div>

        {/* Right column: editorial biography */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, delay: 0.08, ease: 'easeOut' }}
          className="lg:col-span-7 min-w-0"
        >
          <SectionHeader
            headingId="tentang-heading"
            title={ABOUT_DATA.title}
            watermark={ABOUT_DATA.watermark}
          />

          <h3 className="mt-8 font-display text-xl sm:text-2xl font-semibold text-[#FFFFFF]">
            {ABOUT_DATA.subtitle}
          </h3>

          <p className="mt-4 max-w-2xl font-sans text-base sm:text-lg leading-[1.7] text-[#CCCCCC]">
            {ABOUT_DATA.description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
