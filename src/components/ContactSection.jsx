import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, ExternalLink, Instagram, Mail, Phone } from 'lucide-react';
import { CONTACT_DATA } from '../data/portfolioData';
import { SectionHeader } from './SectionHeader';
import {
  EASE_OUT,
  revealContainer,
  revealFromLeft,
  revealFromRight,
  revealItem,
} from '../lib/motion';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [leftImgFailed, setLeftImgFailed] = useState(false);
  const [rightImgFailed, setRightImgFailed] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email);
      setCopyError(false);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopyError(true);
    }
  };

  return (
    <>
      <section
        id="kontak"
        aria-labelledby="kontak-heading"
        className="section-y px-4 sm:px-6 lg:px-8 border-t border-white/10"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Left column: signature horizontal 2-piece split-frame ocean boat */}
          <motion.div
            variants={revealContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="lg:col-span-5 min-w-0"
          >
            <div className="mx-auto grid max-w-md grid-cols-2 gap-3">
              <motion.div
                variants={revealFromLeft}
                className="framed-media aspect-[3/4] w-full"
              >
                {leftImgFailed ? (
                  <div className="flex h-full w-full items-center justify-center p-4 text-center text-xs text-[#CCCCCC]">
                    Foto kontak kiri belum tersedia
                  </div>
                ) : (
                  <img
                    src={CONTACT_DATA.splitSeaLeftImage}
                    alt={CONTACT_DATA.splitSeaLeftAlt}
                    width={600}
                    height={800}
                    loading="lazy"
                    onError={() => setLeftImgFailed(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
                  />
                )}
              </motion.div>

              <motion.div
                variants={revealFromRight}
                className="framed-media aspect-[3/4] w-full sm:mt-6"
              >
                {rightImgFailed ? (
                  <div className="flex h-full w-full items-center justify-center p-4 text-center text-xs text-[#CCCCCC]">
                    Foto kontak kanan belum tersedia
                  </div>
                ) : (
                  <img
                    src={CONTACT_DATA.splitSeaRightImage}
                    alt={CONTACT_DATA.splitSeaRightAlt}
                    width={600}
                    height={800}
                    loading="lazy"
                    onError={() => setRightImgFailed(true)}
                    className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
                  />
                )}
              </motion.div>
            </div>
          </motion.div>

          {/* Right column: interactive contact channels */}
          <motion.div
            variants={revealContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="lg:col-span-7 min-w-0"
          >
            <SectionHeader headingId="kontak-heading" title={CONTACT_DATA.title} />

            <motion.p
              variants={revealItem}
              className="mt-4 max-w-xl font-sans text-base sm:mt-5 sm:text-lg leading-relaxed text-[#CCCCCC]"
            >
              {CONTACT_DATA.lead}
            </motion.p>

            <div className="mt-7 space-y-3 sm:mt-8 sm:space-y-4">
              {/* Email row with mailto link and Copy button */}
              <motion.div
                variants={revealItem}
                className="flex flex-col gap-3 rounded-2xl border border-white/20 bg-[#1E1E1E] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
              >
                <a
                  href={`mailto:${CONTACT_DATA.email}`}
                  className="group inline-flex min-h-[44px] min-w-0 items-center gap-3 text-[#FFFFFF] hover:text-[#3B82F6] transition-colors"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-[#141414] transition-transform duration-300 group-hover:scale-105">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-wider text-[#9A9A9A]">
                      Email
                    </span>
                    <span className="block truncate font-sans text-sm sm:text-base font-medium">
                      {CONTACT_DATA.email}
                    </span>
                  </span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={copied ? 'Tersalin, email berhasil disalin' : 'Salin Email'}
                  className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl border border-white/30 bg-[#141414] px-4 py-2 text-xs sm:text-sm font-medium text-[#FFFFFF] hover:border-white hover:bg-[#262626] transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Salin Email</span>
                    </>
                  )}
                </button>
              </motion.div>

              <div aria-live="polite" className="sr-only">
                {copied ? 'Alamat email berhasil disalin.' : ''}
                {copyError ? 'Gagal menyalin otomatis. Silakan salin alamat email secara manual.' : ''}
              </div>
              {copyError && (
                <p className="text-xs text-[#CCCCCC]" role="status">
                  Browser memblokir salin otomatis. Silakan salin langsung: {CONTACT_DATA.email}
                </p>
              )}

              {/* WhatsApp row */}
              <motion.a
                variants={revealItem}
                href={CONTACT_DATA.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[44px] items-center justify-between gap-4 rounded-2xl border border-white/20 bg-[#1E1E1E] p-4 sm:p-5 text-[#FFFFFF] hover:border-white/75 hover:text-[#3B82F6] transition-colors"
              >
                <span className="inline-flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-[#141414] text-[#FFFFFF] transition-transform duration-300 group-hover:scale-105">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-wider text-[#9A9A9A]">
                      No. HP / WhatsApp
                    </span>
                    <span className="block font-sans text-sm sm:text-base font-medium">
                      {CONTACT_DATA.whatsappDisplay}
                    </span>
                  </span>
                </span>
                <ExternalLink className="h-4 w-4 shrink-0 text-[#CCCCCC]" aria-hidden="true" />
              </motion.a>

              {/* Instagram row */}
              <motion.a
                variants={revealItem}
                href={CONTACT_DATA.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[44px] items-center justify-between gap-4 rounded-2xl border border-white/20 bg-[#1E1E1E] p-4 sm:p-5 text-[#FFFFFF] hover:border-white/75 hover:text-[#3B82F6] transition-colors"
              >
                <span className="inline-flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-[#141414] text-[#FFFFFF] transition-transform duration-300 group-hover:scale-105">
                    <Instagram className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs uppercase tracking-wider text-[#9A9A9A]">
                      Instagram
                    </span>
                    <span className="block font-sans text-sm sm:text-base font-medium">
                      {CONTACT_DATA.instagramHandle}
                    </span>
                  </span>
                </span>
                <ExternalLink className="h-4 w-4 shrink-0 text-[#CCCCCC]" aria-hidden="true" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5, ease: EASE_OUT }}
        className="border-t border-white/15 bg-[#141414] px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs sm:text-sm text-[#9A9A9A]">
          <p>
            <span className="font-display font-bold text-[#FFFFFF]">Portofolio.</span>{' '}
            <span>Anindya Riza Al-Fath</span>
          </p>
          <p>Photographer &amp; Videographer, Institut Teknologi Kalimantan</p>
        </div>
      </motion.footer>
    </>
  );
}
