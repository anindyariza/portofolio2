import { motion } from 'framer-motion';
import { ArrowUpRight, Camera, Film } from 'lucide-react';
import { SKILLS_DATA } from '../data/portfolioData';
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

export function SkillsSection() {
  return (
    <section
      id="keahlian"
      aria-labelledby="keahlian-heading"
      className="section-y px-4 sm:px-6 lg:px-8 border-t border-white/10"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
        {/* Left column: custom illustration of vintage camera, film roll, and clapperboard */}
        <motion.div
          variants={revealScale}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="lg:col-span-5 min-w-0"
        >
          <VintageGearIllustration />
        </motion.div>

        {/* Right column: gear + 2 varied capability cards */}
        <motion.div
          variants={revealContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="lg:col-span-7 min-w-0"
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
    </section>
  );
}
