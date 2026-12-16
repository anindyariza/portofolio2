import { useState } from 'react';
import { motion } from 'framer-motion';
import { ABOUT_DATA } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import {
  revealContainer,
  revealFromLeft,
  revealFromRight,
  revealItem,
} from '../lib/motion';

export function AboutSection() {
  const [topImgFailed, setTopImgFailed] = useState(false);
  const [bottomImgFailed, setBottomImgFailed] = useState(false);

  return (
    <section
      id="tentang"
      aria-labelledby="tentang-heading"
      className="section-y px-4 sm:px-6 lg:px-8 border-t border-white/10"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
        {/* Left column: signature 2-piece split-frame portrait */}
        <motion.div
          variants={revealContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="lg:col-span-5 min-w-0"
        >
          <div className="mx-auto grid max-w-sm grid-cols-1 gap-3 min-[360px]:grid-cols-2 lg:grid-cols-1">
            {/* Top frame: foto utama (me.jpg) */}
            <motion.div
              variants={revealFromLeft}
              className="framed-media aspect-[16/10] w-full shadow-lg min-[360px]:aspect-[3/4] lg:aspect-[16/10]"
            >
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
            </motion.div>

            {/* Bottom frame: foto kedua (me1.jpg), offset untuk split-card feel */}
            <motion.div
              variants={revealFromRight}
              className="framed-media aspect-[16/11] w-full shadow-lg min-[360px]:mt-6 min-[360px]:aspect-[3/4] lg:mt-0 lg:w-[92%] lg:justify-self-end lg:aspect-[16/11]"
            >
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
            </motion.div>
          </div>
        </motion.div>

        {/* Right column: editorial biography */}
        <motion.div
          variants={revealContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="lg:col-span-7 min-w-0"
        >
          <SectionHeader
            headingId="tentang-heading"
            title={ABOUT_DATA.title}
            watermark={ABOUT_DATA.watermark}
          />

          <motion.h3
            variants={revealItem}
            className="mt-6 font-display text-xl sm:mt-8 sm:text-2xl font-semibold text-[#FFFFFF]"
          >
            {ABOUT_DATA.subtitle}
          </motion.h3>

          <motion.p
            variants={revealItem}
            className="mt-3 max-w-2xl font-sans text-base sm:mt-4 sm:text-lg leading-[1.7] text-[#CCCCCC]"
          >
            {ABOUT_DATA.description}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
