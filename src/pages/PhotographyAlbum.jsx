import { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, Expand } from 'lucide-react';
import { ALBUM_PHOTOGRAPHY } from '../data/portfolioData';
import { AlbumHero } from '../components/AlbumHero';
import { AlbumOutro } from '../components/AlbumOutro';
import { LightboxModal } from '../components/LightboxModal';
import { EASE_OUT } from '../lib/motion';

const PHOTO_WORKS = ALBUM_PHOTOGRAPHY;
const PHOTO_CATEGORIES = ['Semua', ...new Set(PHOTO_WORKS.map((work) => work.category))];
const PHOTO_CATEGORY_COUNT = new Set(PHOTO_WORKS.map((work) => work.category)).size;

const OTHER_ALBUM = {
  to: '/album/videografi',
  title: 'VIDEOGRAFI.',
  description:
    'Jelajahi karya film pendek dan video dokumenter yang diputar langsung lewat YouTube.',
  cta: 'Buka Album Videografi',
};

function getGridClass(totalWorks) {
  if (totalWorks <= 4) {
    return 'mx-auto grid max-w-5xl grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-5 lg:gap-6';
  }
  if (totalWorks <= 9) {
    return 'grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6';
  }
  return 'grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4';
}

function AlbumPhotoCard({ work, index, onOpen }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.5,
        delay: Math.min(index, 7) * 0.05,
        ease: EASE_OUT,
      }}
      className="group min-w-0"
    >
      <button
        type="button"
        onClick={() => onOpen(index)}
        aria-label={`Lihat foto ${work.title} (${work.category}) dalam ukuran penuh`}
        className="framed-media relative block w-full text-left transition-transform duration-300 hover:-translate-y-1 active:translate-y-0"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1E1E1E]">
          {imgFailed ? (
            <div className="flex h-full w-full items-center justify-center p-6 text-center text-sm text-[#CCCCCC]">
              {work.title}
            </div>
          ) : (
            <img
              src={work.src}
              alt={work.alt}
              width={work.width}
              height={work.height}
              loading="lazy"
              decoding="async"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          )}

          <span
            aria-hidden="true"
            className="absolute left-3 top-3 rounded-lg border border-white/25 bg-[#141414]/80 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] backdrop-blur-sm sm:left-4 sm:top-4"
          >
            {work.slot}
          </span>

          <span
            aria-hidden="true"
            className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/50 bg-[#141414]/80 text-[#FFFFFF] backdrop-blur-sm transition-colors duration-300 group-hover:border-[#3B82F6] group-hover:text-[#3B82F6] sm:right-4 sm:top-4 sm:h-10 sm:w-10 sm:rounded-xl"
          >
            <Expand className="h-4 w-4" />
          </span>

          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#141414]/95 via-[#141414]/65 to-transparent p-3.5 sm:p-5">
            <p className="text-[0.65rem] font-medium uppercase tracking-[0.16em] text-[#CCCCCC] sm:text-xs">
              {work.category}
            </p>
            <h3 className="mt-1 break-words font-display text-base font-bold leading-snug text-[#FFFFFF] sm:text-xl">
              {work.title}
            </h3>
          </div>
        </div>
      </button>
    </motion.article>
  );
}

export function PhotographyAlbum() {
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [activeIndex, setActiveIndex] = useState(null);

  const visibleWorks =
    activeCategory === 'Semua'
      ? PHOTO_WORKS
      : PHOTO_WORKS.filter((work) => work.category === activeCategory);

  const gridClass = getGridClass(PHOTO_WORKS.length);
  const photoMeta = [
    { label: 'Karya', value: `${PHOTO_WORKS.length} foto` },
    { label: 'Kategori', value: `${PHOTO_CATEGORY_COUNT} kategori` },
    { label: 'Slot Album', value: 'alfg01–alfg36' },
  ];

  return (
    <>
      <AlbumHero
        index="01"
        category="Fotografi"
        title="FOTOGRAFI."
        description="Kumpulan karya fotografi pilihan Anindya Riza Al-Fath — dari potret arsitektur, detail alam, lanskap danau dan pantai, satwa, human interest, hingga momen aviasi dan langit malam. Klik salah satu foto untuk melihatnya dalam ukuran penuh."
        meta={photoMeta}
        otherAlbum={{ to: OTHER_ALBUM.to, label: 'Lihat Album Videografi' }}
      />

      <section
        aria-labelledby="koleksi-fotografi-heading"
        className="px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8"
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-5 border-t border-white/10 pt-8 sm:pt-10 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
            <div className="min-w-0">
              <p className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-[#9A9A9A] sm:text-xs">
                Galeri Album{' '}
                <span aria-hidden="true">·</span>{' '}
                {String(visibleWorks.length).padStart(2, '0')} Karya
              </p>
              <h2
                id="koleksi-fotografi-heading"
                className="mt-1.5 font-display text-2xl font-extrabold uppercase tracking-tight text-[#FFFFFF] sm:text-3xl"
              >
                Koleksi Karya
              </h2>
            </div>

            {PHOTO_CATEGORIES.length > 1 && (
              <div
                role="group"
                aria-label="Filter kategori karya fotografi"
                className="flex flex-wrap gap-2"
              >
                {PHOTO_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;

                  return (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => {
                        setActiveCategory(category);
                        setActiveIndex(null);
                      }}
                      className={`inline-flex min-h-[44px] items-center rounded-full border px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                        isActive
                          ? 'border-[#FFFFFF] bg-[#FFFFFF] text-[#141414]'
                          : 'border-white/20 bg-[#1E1E1E] text-[#CCCCCC] hover:border-white/60 hover:text-[#FFFFFF]'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {visibleWorks.length === 0 ? (
            <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/20 bg-[#1E1E1E]/60 px-6 py-14 text-center sm:mt-10">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-[#141414] text-[#CCCCCC]">
                <Camera className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-[#FFFFFF]">
                Belum ada foto di album ini
              </h3>
              <p className="mt-2 max-w-md font-sans text-sm leading-relaxed text-[#CCCCCC]">
                Karya fotografi akan segera hadir di album ini. Sementara itu, jelajahi album
                lainnya atau kembali ke portofolio.
              </p>
            </div>
          ) : (
            <div className={`mt-8 sm:mt-10 ${gridClass}`}>
              {visibleWorks.map((work, index) => (
                <AlbumPhotoCard
                  key={`${activeCategory}-${work.id}`}
                  work={work}
                  index={index}
                  onOpen={setActiveIndex}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <AlbumOutro otherAlbum={OTHER_ALBUM} />

      <LightboxModal
        works={visibleWorks}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onSelectIndex={setActiveIndex}
      />
    </>
  );
}
