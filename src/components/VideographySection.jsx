import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Play } from 'lucide-react';
import { VIDEOGRAPHY_WORKS } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { VideoModal } from './VideoModal';

function VideoCard({ project, index, onOpen }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, delay: index * 0.08, ease: 'easeOut' }}
      className="flex flex-col"
    >
      {/* Framed video thumbnail with interactive play trigger */}
      <button
        type="button"
        onClick={() => onOpen(project)}
        aria-label={`${project.thumbnailCaption}. Buka pratinjau video ${project.title}`}
        className="framed-media group relative aspect-video w-full text-left"
      >
        {imgFailed ? (
          <div className="flex h-full w-full items-center justify-center bg-[#1E1E1E] p-6 text-center text-sm text-[#CCCCCC]">
            {project.thumbnailCaption}
          </div>
        ) : (
          <img
            src={project.thumbnailSrc}
            alt={project.thumbnailAlt}
            width={1200}
            height={675}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}

        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-gradient-to-t ${project.accentTint}`}
        />

        {/* Centered Play icon */}
        <span className="absolute inset-0 flex items-center justify-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-white bg-[#141414]/85 text-[#FFFFFF] transition-transform duration-300 group-hover:scale-110 group-hover:border-[#3B82F6]">
            <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
          </span>
        </span>

        {/* Thumbnail bottom label */}
        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
          <p className="font-display text-xs sm:text-sm font-semibold tracking-wide text-[#CCCCCC]">
            {project.thumbnailCaption}
          </p>
        </div>
      </button>

      {/* Project info & interactive CTA */}
      <div className="mt-5 flex flex-1 flex-col justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-[#9A9A9A]">
            {project.subtitle}
          </p>
          <h3 className="mt-1 break-words font-display text-lg sm:text-2xl font-extrabold uppercase tracking-tight text-[#FFFFFF]">
            {project.title}
          </h3>
          <p className="mt-2 font-sans text-sm sm:text-base leading-relaxed text-[#CCCCCC]">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {project.videoUrl ? (
            <a
              href={project.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border-2 border-white/85 bg-[#1E1E1E] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#141414] transition-colors sm:w-auto"
            >
              <span>Tonton Video / Link Video</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onOpen(project)}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border-2 border-white/85 bg-[#1E1E1E] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#141414] transition-colors sm:w-auto"
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>Tonton Video / Link Video</span>
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export function VideographySection() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section
      id="videografi"
      aria-labelledby="videografi-heading"
      className="py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader headingId="videografi-heading" title="VIDEOGRAFI." />
          <p className="max-w-md font-sans text-sm sm:text-base text-[#CCCCCC]">
            Proyek video dokumenter dan karya cerita visual yang dikerjakan dari tahap perencanaan hingga penyuntingan.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 lg:gap-12">
          {VIDEOGRAPHY_WORKS.map((project, index) => (
            <VideoCard
              key={project.id}
              project={project}
              index={index}
              onOpen={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <VideoModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
