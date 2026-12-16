import { useState } from 'react';
import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { PHOTOGRAPHY_WORKS } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { LightboxModal } from './LightboxModal';
import { EASE_OUT } from '../lib/motion';

function PhotoCard({ work, index, onOpen }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 26, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: EASE_OUT }}
      style={{ order: index + 1 }}
      className="group min-w-0"
    >
      <button
        type="button"
        onClick={() => onOpen(index)}
        aria-label={`${work.category} ${work.title}. Lihat foto dalam ukuran penuh`}
        className="framed-media relative block w-full text-left transition-transform duration-300 hover:-translate-y-1 active:translate-y-0"
      >
        <div className={`photo-frame relative w-full overflow-hidden ${work.aspectClass}`}>
          {imgFailed ? (
            <div className="flex h-full w-full items-center justify-center bg-[#1E1E1E] p-6 text-center text-sm text-[#CCCCCC]">
              {work.title}
            </div>
          ) : (
            <img
              src={work.src}
              alt={work.alt}
              width={work.width}
              height={work.height}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          )}

          {/* Scrim + always-accessible label and expand indicator */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141414]/95 via-[#141414]/70 to-transparent p-3 sm:p-5">
            <div className="flex items-end justify-between gap-2 sm:gap-3">
              <div className="min-w-0">
                <p className="text-[0.65rem] font-medium uppercase tracking-wider text-[#CCCCCC] sm:text-xs">
                  {work.category}
                </p>
                <h3 className="mt-0.5 break-words font-display text-[0.9rem] leading-tight sm:text-lg font-bold text-[#FFFFFF]">
                  {work.title}
                </h3>
              </div>
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/60 bg-[#141414]/85 text-[#FFFFFF] transition-colors group-hover:border-[#3B82F6] group-hover:text-[#3B82F6] sm:h-10 sm:w-10 sm:rounded-xl">
                <Expand className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>
      </button>
    </motion.article>
  );
}

export function PhotographyGallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  const leftColumnWorks = [PHOTOGRAPHY_WORKS[0], PHOTOGRAPHY_WORKS[2]];
  const rightColumnWorks = [PHOTOGRAPHY_WORKS[1], PHOTOGRAPHY_WORKS[3]];

  return (
    <section
      id="fotografi"
      aria-labelledby="fotografi-heading"
      className="section-y px-4 sm:px-6 lg:px-8 border-t border-white/10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader headingId="fotografi-heading" title="FOTOGRAFI." />
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE_OUT }}
            className="max-w-md font-sans text-sm sm:text-base text-[#CCCCCC]"
          >
            Empat karya pilihan yang menyoroti potret arsitektur, detail alam, dan kisah manusia di tepian air. Klik foto untuk membuka tampilan penuh.
          </motion.p>
        </div>

        {/* Galeri ringkas: 2 kolom di ponsel, masonry bertingkat di tablet/desktop */}
        <div className="mt-8 flex flex-col gap-3 min-[360px]:grid min-[360px]:grid-cols-2 sm:mt-10 sm:gap-5 md:grid-cols-2 md:gap-6 lg:gap-8">
          <div className="contents md:flex md:min-w-0 md:flex-col md:gap-6 lg:gap-8">
            {leftColumnWorks.map((work) => {
              const workIndex = PHOTOGRAPHY_WORKS.findIndex((item) => item.id === work.id);
              return (
                <PhotoCard
                  key={work.id}
                  work={work}
                  index={workIndex}
                  onOpen={setActiveIndex}
                />
              );
            })}
          </div>

          <div className="contents md:flex md:min-w-0 md:flex-col md:gap-6 md:pt-12 lg:gap-8">
            {rightColumnWorks.map((work) => {
              const workIndex = PHOTOGRAPHY_WORKS.findIndex((item) => item.id === work.id);
              return (
                <PhotoCard
                  key={work.id}
                  work={work}
                  index={workIndex}
                  onOpen={setActiveIndex}
                />
              );
            })}
          </div>
        </div>
      </div>

      <LightboxModal
        works={PHOTOGRAPHY_WORKS}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onSelectIndex={setActiveIndex}
      />
    </section>
  );
}
