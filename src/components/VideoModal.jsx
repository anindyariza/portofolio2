import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Film, X } from 'lucide-react';
import { EASE_OUT } from '../lib/motion';

export function VideoModal({ project, onClose }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const [mediaFailed, setMediaFailed] = useState(false);

  useEffect(() => {
    setMediaFailed(false);
  }, [project]);

  useEffect(() => {
    if (!project) return undefined;

    const previouslyFocused = document.activeElement;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll(
          'button:not([disabled]), [href], video[controls], [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused instanceof HTMLElement) {
        previouslyFocused.focus();
      }
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="video-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-6"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="video-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: 0.22, ease: EASE_OUT }}
            className="relative flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-y-auto rounded-2xl border-2 border-white/90 bg-[#141414]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/15 px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wider text-[#9A9A9A]">
                  {project.subtitle}
                </p>
                <h3
                  id="video-modal-title"
                  className="truncate font-display text-base sm:text-lg font-bold text-[#FFFFFF]"
                >
                  {project.title}
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Tutup modal video"
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl border border-white/25 bg-[#1E1E1E] text-[#FFFFFF] hover:border-white hover:bg-[#2A2A2A] transition-colors"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-4 sm:p-6">
              {project.videoSrc && !mediaFailed ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3, delay: 0.08, ease: 'easeOut' }}
                  className="aspect-video w-full overflow-hidden rounded-xl border border-white/20 bg-black"
                >
                  <video
                    key={project.videoSrc}
                    src={project.videoSrc}
                    controls
                    autoPlay
                    playsInline
                    preload="metadata"
                    aria-label={`Video ${project.title}`}
                    onError={() => setMediaFailed(true)}
                    className="h-full w-full object-contain"
                  >
                    Browser Anda tidak mendukung pemutaran video.
                  </video>
                </motion.div>
              ) : (
                <div className="flex aspect-video w-full flex-col items-center justify-center rounded-xl border border-white/20 bg-[#1E1E1E] p-6 text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-[#141414] text-[#FFFFFF]">
                    <Film className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="mt-4 font-display text-base sm:text-lg font-bold text-[#FFFFFF]">
                    Video belum tersedia saat ini
                  </p>
                  <p className="mt-2 max-w-md font-sans text-sm text-[#CCCCCC]">
                    Video <span className="font-semibold text-[#FFFFFF]">{project.title}</span> belum dapat diputar. Silakan coba lagi nanti.
                  </p>
                </div>
              )}

              <p className="mt-4 font-sans text-sm leading-relaxed text-[#CCCCCC]">
                {project.description}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
