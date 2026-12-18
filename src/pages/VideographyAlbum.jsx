import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Film, Play } from 'lucide-react';
import { ALBUM_VIDEOGRAPHY } from '../data/portfolioData';
import { AlbumHero } from '../components/AlbumHero';
import { AlbumOutro } from '../components/AlbumOutro';
import { VideoModal } from '../components/VideoModal';
import { EASE_OUT } from '../lib/motion';

const VIDEO_WORKS = ALBUM_VIDEOGRAPHY;

const OTHER_ALBUM = {
  to: '/album/fotografi',
  title: 'FOTOGRAFI.',
  description:
    'Lihat koleksi foto pilihan — dari potret arsitektur dan detail alam hingga momen manusia di tepian air.',
  cta: 'Buka Album Fotografi',
};

function AlbumVideoCard({ project, index, onOpen }) {
  const [thumbState, setThumbState] = useState('primary');
  const thumbnail =
    thumbState === 'primary' ? project.thumbnailSrc : project.thumbnailFallbackSrc;

  const handleThumbError = () => {
    setThumbState((current) => (current === 'primary' ? 'fallback' : 'failed'));
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay: Math.min(index, 5) * 0.07,
        ease: EASE_OUT,
      }}
      className="group flex min-w-0 flex-col"
    >
      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-label={`Putar video ${project.title}`}
        className="framed-media relative block aspect-video w-full text-left"
      >
        {thumbState === 'failed' ? (
          <div className="flex h-full w-full items-center justify-center bg-[#1E1E1E]">
            <Film className="h-10 w-10 text-[#6F6F6F]" aria-hidden="true" />
          </div>
        ) : (
          <img
            src={thumbnail}
            alt={project.thumbnailAlt}
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={handleThumbError}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}

        <span
          aria-hidden="true"
          className={`absolute inset-0 bg-gradient-to-t ${project.accentTint}`}
        />
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#141414]/80 to-transparent"
        />

        <span
          aria-hidden="true"
          className="absolute left-3 top-3 rounded-lg border border-white/25 bg-[#141414]/80 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] backdrop-blur-sm sm:left-4 sm:top-4"
        >
          {project.slot}
        </span>

        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-[#141414]/85 text-[#FFFFFF] transition-transform duration-300 group-hover:scale-110 group-hover:border-[#3B82F6] sm:h-16 sm:w-16">
            <Play className="ml-0.5 h-6 w-6 fill-current sm:h-7 sm:w-7" aria-hidden="true" />
          </span>
        </span>

        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5"
        >
          <span className="block font-display text-xs font-semibold tracking-wide text-[#FFFFFF] sm:text-sm">
            {project.thumbnailCaption}
          </span>
        </span>
      </button>

      <div className="mt-4 flex flex-1 flex-col sm:mt-5">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#9A9A9A]">
          {project.subtitle}
        </p>
        <h3 className="mt-1.5 break-words font-display text-lg font-extrabold uppercase tracking-tight text-[#FFFFFF] sm:text-2xl">
          {project.title}
        </h3>
        <p className="mt-2 font-sans text-sm leading-relaxed text-[#CCCCCC] sm:text-base">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border-2 border-white/85 bg-[#1E1E1E] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#FFFFFF] hover:text-[#141414]"
          >
            <Play className="h-4 w-4" aria-hidden="true" />
            <span>Tonton Video</span>
          </button>
          {project.youtubeUrl && (
            <a
              href={project.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-sm font-medium text-[#CCCCCC] transition-colors hover:border-white/60 hover:text-[#FFFFFF]"
            >
              <span>Buka di YouTube</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function VideographyAlbum() {
  const [selectedProject, setSelectedProject] = useState(null);

  const videoMeta = [
    { label: 'Karya', value: `${VIDEO_WORKS.length} video` },
    { label: 'Platform', value: 'YouTube' },
    { label: 'Slot Album', value: 'alvd01–alvd20' },
  ];

  const gridClass =
    VIDEO_WORKS.length === 1
      ? 'mx-auto grid max-w-3xl grid-cols-1 gap-8 sm:gap-10'
      : 'grid grid-cols-1 gap-8 sm:gap-10 lg:grid-cols-2';

  return (
    <>
      <AlbumHero
        index="02"
        category="Videografi"
        title="VIDEOGRAFI."
        description="Kumpulan karya videografi Anindya Riza Al-Fath — mulai dari film pendek hingga video dokumenter yang dapat diputar langsung di halaman ini melalui embed YouTube."
        meta={videoMeta}
        otherAlbum={{ to: OTHER_ALBUM.to, label: 'Lihat Album Fotografi' }}
      />

      <section
        aria-labelledby="koleksi-videografi-heading"
        className="px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8"
      >
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-4 border-t border-white/10 pt-8 sm:pt-10 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
            <div className="min-w-0">
              <p className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-[#9A9A9A] sm:text-xs">
                Galeri Album{' '}
                <span aria-hidden="true">·</span>{' '}
                {String(VIDEO_WORKS.length).padStart(2, '0')} Karya
              </p>
              <h2
                id="koleksi-videografi-heading"
                className="mt-1.5 font-display text-2xl font-extrabold uppercase tracking-tight text-[#FFFFFF] sm:text-3xl"
              >
                Koleksi Video
              </h2>
            </div>
            <p className="max-w-md font-sans text-sm leading-relaxed text-[#CCCCCC]">
              Pilih thumbnail atau tombol tonton untuk membuka pemutar video di halaman ini.
            </p>
          </div>

          {VIDEO_WORKS.length === 0 ? (
            <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/20 bg-[#1E1E1E]/60 px-6 py-14 text-center sm:mt-10">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-[#141414] text-[#CCCCCC]">
                <Film className="h-6 w-6" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-[#FFFFFF]">
                Belum ada video di album ini
              </h3>
              <p className="mt-2 max-w-md font-sans text-sm leading-relaxed text-[#CCCCCC]">
                Karya videografi akan segera hadir di album ini. Sementara itu, jelajahi album
                lainnya atau kembali ke portofolio.
              </p>
            </div>
          ) : (
            <div className={`mt-8 sm:mt-10 ${gridClass}`}>
              {VIDEO_WORKS.map((project, index) => (
                <AlbumVideoCard
                  key={project.id}
                  project={project}
                  index={index}
                  onOpen={setSelectedProject}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <AlbumOutro otherAlbum={OTHER_ALBUM} />

      <VideoModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
