import { useState } from 'react';
import { motion } from 'framer-motion';
import { BACKGROUND_DATA } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import {
  revealContainer,
  revealFromLeft,
  revealFromRight,
  revealItem,
} from '../lib/motion';

function FramedCollageItem({ item, className = '', variants }) {
  const [failed, setFailed] = useState(false);

  return (
    <motion.figure variants={variants} className={`framed-media ${className}`}>
      {failed ? (
        <div className="flex h-full min-h-[180px] w-full items-center justify-center p-4 text-center text-sm text-[#CCCCCC]">
          {item.caption}
        </div>
      ) : (
        <img
          src={item.src}
          alt={item.alt}
          width={item.width}
          height={item.height}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
        />
      )}
    </motion.figure>
  );
}

export function BackgroundSection() {
  return (
    <section
      id="latar-belakang"
      aria-labelledby="latar-belakang-heading"
      className="section-y px-4 sm:px-6 lg:px-8 border-t border-white/10"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
        {/* Left column: 2-photo framed collage */}
        <motion.div
          variants={revealContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="lg:col-span-5 min-w-0 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-1"
        >
          <FramedCollageItem
            item={BACKGROUND_DATA.collageImages[0]}
            variants={revealFromLeft}
            className="aspect-[4/3] lg:w-[88%]"
          />
          <FramedCollageItem
            item={BACKGROUND_DATA.collageImages[1]}
            variants={revealFromRight}
            className="aspect-[4/3] lg:w-[88%] lg:justify-self-end"
          />
        </motion.div>

        {/* Right column: narrative + Pendidikan & Pengalaman */}
        <motion.div
          variants={revealContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="lg:col-span-7 min-w-0"
        >
          <SectionHeader headingId="latar-belakang-heading" title={BACKGROUND_DATA.title} />

          <motion.p
            variants={revealItem}
            className="mt-5 max-w-2xl font-sans text-base sm:mt-6 sm:text-lg leading-[1.7] text-[#CCCCCC]"
          >
            {BACKGROUND_DATA.intro}
          </motion.p>

          <div className="mt-8 grid grid-cols-1 gap-7 sm:mt-10 sm:grid-cols-2 sm:gap-8">
            <motion.div variants={revealItem}>
              <h3 className="border-b border-white/20 pb-2 font-display text-lg font-bold uppercase tracking-wide text-[#FFFFFF]">
                Pendidikan
              </h3>
              <ul className="mt-4 space-y-4 sm:space-y-5">
                {BACKGROUND_DATA.education.map((edu) => (
                  <li key={edu.institution} className="space-y-1">
                    <p className="font-display text-base font-semibold text-[#FFFFFF]">
                      {edu.institution}
                    </p>
                    <p className="font-sans text-sm leading-relaxed text-[#CCCCCC]">
                      {edu.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div variants={revealItem}>
              <h3 className="border-b border-white/20 pb-2 font-display text-lg font-bold uppercase tracking-wide text-[#FFFFFF]">
                Pengalaman
              </h3>
              <ul className="mt-4 space-y-4 sm:space-y-5">
                {BACKGROUND_DATA.experience.map((exp) => (
                  <li key={exp.role} className="space-y-1">
                    <p className="font-display text-base font-semibold text-[#FFFFFF]">
                      {exp.role}
                    </p>
                    <p className="font-sans text-sm leading-relaxed text-[#CCCCCC]">
                      {exp.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
