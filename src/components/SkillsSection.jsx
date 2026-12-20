import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Camera, Film, Globe } from 'lucide-react';
import { PROGRAMMING_PROJECTS, SKILLS_DATA } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import { revealContainer, revealItem, revealScale } from '../lib/motion';
import { Link } from '../lib/router';

function VintageGearIllustration() {
  return (
    <div
      className="framed-media mx-auto flex max-w-[20rem] items-center justify-center bg-[#1E1E1E] p-5 sm:max-w-md sm:p-10"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 360 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full max-w-[220px] sm:max-w-[300px]"
      >
        {/* Clapperboard angled behind */}
        <g transform="translate(175 28) rotate(12)">
          <rect
            x="0"
            y="24"
            width="136"
            height="96"
            rx="8"
            fill="#141414"
            stroke="#FFFFFF"
            strokeWidth="2.5"
          />
          <rect
            x="0"
            y="0"
            width="136"
            height="24"
            rx="5"
            fill="#2A2A2A"
            stroke="#FFFFFF"
            strokeWidth="2.5"
          />
          <path d="M22 0L38 24M56 0L72 24M90 0L106 24" stroke="#FFFFFF" strokeWidth="2.5" />
          <line x1="20" y1="54" x2="116" y2="54" stroke="#9A9A9A" strokeWidth="2" />
          <line x1="20" y1="74" x2="92" y2="74" stroke="#9A9A9A" strokeWidth="2" />
          <line x1="20" y1="94" x2="72" y2="94" stroke="#3B82F6" strokeWidth="2.5" />
        </g>

        {/* Vintage 35mm film roll canister */}
        <g transform="translate(26 142)">
          <rect
            x="0"
            y="14"
            width="58"
            height="86"
            rx="6"
            fill="#242424"
            stroke="#FFFFFF"
            strokeWidth="2.5"
          />
          <rect
            x="16"
            y="0"
            width="26"
            height="14"
            rx="3"
            fill="#141414"
            stroke="#FFFFFF"
            strokeWidth="2.5"
          />
          <path
            d="M58 34H88V76H58"
            fill="#141414"
            stroke="#FFFFFF"
            strokeWidth="2.5"
          />
          <rect x="64" y="42" width="12" height="8" rx="1.5" fill="#CCCCCC" />
          <rect x="64" y="60" width="12" height="8" rx="1.5" fill="#CCCCCC" />
          <text
            x="29"
            y="64"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="11"
            fontFamily="Plus Jakarta Sans, sans-serif"
            fontWeight="700"
          >
            35MM
          </text>
        </g>

        {/* Classic rangefinder / DSLR film camera foreground */}
        <g transform="translate(88 106)">
          <rect
            x="24"
            y="0"
            width="58"
            height="18"
            rx="4"
            fill="#1E1E1E"
            stroke="#FFFFFF"
            strokeWidth="2.5"
          />
          <rect
            x="138"
            y="6"
            width="24"
            height="12"
            rx="3"
            fill="#3B82F6"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
          <rect
            x="0"
            y="18"
            width="184"
            height="112"
            rx="14"
            fill="#141414"
            stroke="#FFFFFF"
            strokeWidth="3"
          />
          <rect x="0" y="18" width="184" height="32" rx="10" fill="#222222" />
          <line x1="2" y1="50" x2="182" y2="50" stroke="#FFFFFF" strokeWidth="2" />
          {/* Lens rings */}
          <circle cx="96" cy="82" r="40" fill="#1E1E1E" stroke="#FFFFFF" strokeWidth="3" />
          <circle cx="96" cy="82" r="28" fill="#141414" stroke="#CCCCCC" strokeWidth="2" />
          <circle cx="96" cy="82" r="14" fill="#1E1E1E" stroke="#3B82F6" strokeWidth="2.5" />
          <circle cx="88" cy="74" r="4" fill="#FFFFFF" opacity="0.7" />
          {/* Viewfinder */}
          <rect
            x="18"
            y="25"
            width="24"
            height="16"
            rx="3"
            fill="#141414"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
        </g>
      </svg>
    </div>
  );
}

function ProjectCard({ project }) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <article className="project-card group relative flex h-full flex-col overflow-hidden rounded-2xl border-2 border-white/90 bg-[#1E1E1E] transition-colors duration-300 hover:border-[#3B82F6] hover:bg-[#222222] focus-within:border-[#3B82F6]">
      <div className="relative aspect-video w-full overflow-hidden border-b border-white/10 bg-[#141414]">
        {imageFailed ? (
          <div className="flex h-full w-full items-center justify-center p-4 text-center font-sans text-sm text-[#CCCCCC]">
            Tangkapan layar {project.title} belum tersedia
          </div>
        ) : (
          <img
            src={project.screenshot}
            alt={project.screenshotAlt}
            width={project.screenshotWidth}
            height={project.screenshotHeight}
            loading="lazy"
            decoding="async"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover object-top"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9A9A9A] sm:text-xs">
          <span className="text-[#60A5FA]">{project.index}</span>
          <span aria-hidden="true"> / </span>
          {project.category}
        </p>
        <h4 className="mt-2 font-display text-lg font-extrabold uppercase tracking-tight text-[#FFFFFF] sm:text-xl">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-describedby={`project-action-${project.id}`}
            className="after:absolute after:inset-0 after:z-10 after:content-[''] focus-visible:outline-none"
          >
            {project.title}
          </a>
        </h4>
        <span id={`project-action-${project.id}`} className="sr-only">
          Lihat repositori di GitHub (membuka tab baru)
        </span>
        <p className="mt-2 font-sans text-sm leading-[1.65] text-[#CCCCCC]">
          {project.description}
        </p>
        <ul
          role="list"
          aria-label={`Teknologi dan topik ${project.title}`}
          className="mt-4 flex flex-wrap gap-2"
        >
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-white/15 bg-[#141414] px-2.5 py-1 font-sans text-[11px] font-medium text-[#CCCCCC]"
            >
              {tag}
            </li>
          ))}
        </ul>
        {project.siteUrl && (
          <div className="relative z-20 mt-4 flex">
            <a
              href={project.siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-project-site={project.id}
              className="group/site inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#3B82F6] bg-[#3B82F6]/15 px-3.5 py-2.5 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-[#FFFFFF] transition-colors duration-300 hover:bg-[#3B82F6]/25"
            >
              <Globe className="h-4 w-4 text-[#93C5FD]" aria-hidden="true" />
              Buka Situs
              <span className="sr-only"> {project.title} (membuka tab baru)</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover/site:translate-x-0.5 group-hover/site:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        )}
        <div className="mt-auto pt-5" aria-hidden="true">
          <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-4">
            <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#CCCCCC] transition-colors group-hover:text-[#FFFFFF] sm:text-sm">
              Lihat di GitHub
            </span>
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/25 bg-[#141414] text-[#FFFFFF] transition-colors duration-300 group-hover:border-[#3B82F6] group-hover:text-[#3B82F6]">
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export function SkillsSection() {
  return (
    <section
      id="keahlian"
      aria-labelledby="keahlian-heading"
      className="section-y px-4 sm:px-6 lg:px-8 border-t border-white/10"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Left column: custom illustration of vintage camera, film roll, and clapperboard */}
          <motion.div
            variants={revealScale}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="min-w-0 lg:col-span-5"
          >
            <VintageGearIllustration />
          </motion.div>

          {/* Right column: gear + 2 varied capability cards */}
          <motion.div
            variants={revealContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="min-w-0 lg:col-span-7"
          >
            <SectionHeader headingId="keahlian-heading" title={SKILLS_DATA.title} />

            {/* Gear identifier */}
            <motion.div
              variants={revealItem}
              className="mt-6 inline-flex flex-wrap items-center gap-3 rounded-xl border border-white/25 bg-[#1E1E1E] px-4 py-2.5"
            >
              <Camera className="h-5 w-5 text-[#3B82F6]" aria-hidden="true" />
              <span className="font-display text-sm font-extrabold uppercase tracking-wider text-[#FFFFFF]">
                {SKILLS_DATA.gearBrand}
              </span>
              <span className="text-xs text-[#CCCCCC]">{SKILLS_DATA.gearNote}</span>
            </motion.div>

            {/* Dua kartu keahlian dengan bingkai putih seragam, masing-masing membuka album */}
            <div className="mt-7 space-y-4 sm:mt-8 sm:space-y-5">
              {SKILLS_DATA.items.map((skill) => {
                const Icon = skill.id === 'fotografi' ? Camera : Film;

                return (
                  <motion.div key={skill.id} variants={revealItem} className="min-w-0">
                    <Link
                      to={skill.albumPath}
                      className="group flex h-full flex-col rounded-2xl border-2 border-white/90 bg-[#1E1E1E] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#3B82F6] hover:bg-[#222222] active:translate-y-0 sm:p-6"
                    >
                      <div className="flex items-start gap-4">
                        <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/20 bg-[#141414] text-[#FFFFFF] transition-all duration-300 group-hover:scale-105 group-hover:border-white/50">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-display text-lg font-extrabold uppercase tracking-tight text-[#FFFFFF] sm:text-xl">
                            {skill.title}
                          </h3>
                          <p className="mt-2 font-sans text-sm leading-[1.65] text-[#CCCCCC] sm:text-base">
                            {skill.description}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                        <span className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-[#CCCCCC] transition-colors group-hover:text-[#FFFFFF] sm:text-sm">
                          Buka Album {skill.title}
                        </span>
                        <span
                          aria-hidden="true"
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/25 bg-[#141414] text-[#FFFFFF] transition-colors duration-300 group-hover:border-[#3B82F6] group-hover:text-[#3B82F6]"
                        >
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Tiga kartu proyek pemrograman, masing-masing membuka repositori GitHub */}
        <motion.div
          variants={revealContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-12 border-t border-white/10 pt-10 sm:mt-16 sm:pt-12"
        >
          <motion.div
            variants={revealItem}
            className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-10"
          >
            <div className="max-w-2xl">
              <p className="font-sans text-xs tracking-wide text-[#9A9A9A] sm:text-sm">
                <span className="font-semibold text-[#FFFFFF]">Portofolio.</span>{' '}
                <span aria-hidden="true">/</span>{' '}
                <span>{PROGRAMMING_PROJECTS.eyebrow}</span>
              </p>
              <h3
                id="proyek-pemrograman-heading"
                className="mt-2 font-display text-2xl font-extrabold uppercase tracking-[-0.02em] text-[#FFFFFF] sm:text-3xl"
              >
                {PROGRAMMING_PROJECTS.title}
              </h3>
              <span
                aria-hidden="true"
                className="mt-3 block h-[3px] w-10 rounded-full bg-[#3B82F6]"
              />
            </div>
            <p className="max-w-md font-sans text-sm leading-[1.7] text-[#CCCCCC] sm:text-base lg:text-right">
              {PROGRAMMING_PROJECTS.intro}
            </p>
          </motion.div>

          <ul role="list" className="mt-6 grid grid-cols-1 gap-5 sm:mt-8 lg:grid-cols-3">
            {PROGRAMMING_PROJECTS.items.map((project) => (
              <motion.li key={project.id} variants={revealItem} className="min-w-0">
                <ProjectCard project={project} />
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
