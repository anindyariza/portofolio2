import { useState } from 'react';
import { motion } from 'framer-motion';
import { ABOUT_DATA } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';

export function AboutSection() {
  const [imgFailed, setImgFailed] = useState(false);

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
            {/* Top half frame: face / upper portrait */}
            <div className="framed-media aspect-[16/10] w-full shadow-lg">
              {imgFailed ? (
                <div className="flex h-full w-full items-center justify-center p-4 text-center text-sm text-[#CCCCCC]">
                  Placeholder potret bagian atas (Anindya)
                </div>
              ) : (
                <img
                  src={ABOUT_DATA.splitPortraitImage}
                  alt={ABOUT_DATA.splitPortraitTopAlt}
                  width={1000}
                  height={625}
                  loading="lazy"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-[50%_18%] transition-transform duration-500 hover:scale-105"
                />
              )}
            </div>

            {/* Bottom half frame: holding microphone, offset slightly for split-card feel */}
            <div className="framed-media aspect-[16/11] w-[92%] justify-self-end shadow-lg">
              {imgFailed ? (
                <div className="flex h-full w-full items-center justify-center p-4 text-center text-sm text-[#CCCCCC]">
                  Placeholder potret memegang mikrofon
                </div>
              ) : (
                <img
                  src={ABOUT_DATA.splitPortraitImage}
                  alt={ABOUT_DATA.splitPortraitBottomAlt}
                  width={1000}
                  height={688}
                  loading="lazy"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover object-[50%_72%] transition-transform duration-500 hover:scale-105"
                />
              )}
            </div>
          </div>
          <p className="mt-3 text-center text-xs text-[#9A9A9A]">
            Visual placeholder (Unsplash), siap diganti foto profil asli
          </p>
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
