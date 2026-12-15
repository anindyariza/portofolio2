import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { motion } from 'framer-motion';

export function LightboxModal({ works, activeIndex, onClose, onSelectIndex }) {
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);
  const [imgFailed, setImgFailed] = useState(false);

  const currentWork = activeIndex !== null ? works[activeIndex] : null;

  useEffect(() => {
    setImgFailed(false);
  }, [activeIndex]);

  useEffect(() => {
    if (!currentWork) return undefined;

    const previouslyFocused = document.activeElement;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        onSelectIndex((activeIndex - 1 + works.length) % works.length);
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        onSelectIndex((activeIndex + 1) % works.length);
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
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
  }, [activeIndex, currentWork, onClose, onSelectIndex, works.length]);

  if (!currentWork) return null;

  return (
    <div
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
        aria-labelledby="lightbox-title"
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        className="relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border-2 border-white/90 bg-[#141414]"
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/15 px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <p className="text-xs font-medium uppercase tracking-wider text-[#9A9A9A]">
              {currentWork.category} ({activeIndex + 1} / {works.length})
            </p>
            <h3
              id="lightbox-title"
              className="truncate font-display text-base sm:text-lg font-bold text-[#FFFFFF]"
            >
              {currentWork.title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau foto"
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl border border-white/25 bg-[#1E1E1E] text-[#FFFFFF] hover:border-white hover:bg-[#2A2A2A] transition-colors"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-[#0C0C0C] p-3 sm:p-6">
          {imgFailed ? (
            <div className="flex min-h-[260px] w-full items-center justify-center rounded-xl border border-white/15 bg-[#1E1E1E] p-6 text-center text-sm text-[#CCCCCC]">
              Gambar tidak dapat dimuat saat ini. ({currentWork.title})
            </div>
          ) : (
            <img
              src={currentWork.src}
              alt={currentWork.alt}
              width={currentWork.width}
              height={currentWork.height}
              onError={() => setImgFailed(true)}
              className="max-h-[62dvh] w-auto max-w-full rounded-xl object-contain"
            />
          )}
        </div>

        <div className="flex flex-col gap-3 border-t border-white/15 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p className="font-sans text-sm text-[#CCCCCC]">{currentWork.description}</p>

          <div className="flex shrink-0 items-center gap-2 self-end sm:self-auto">
            <button
              type="button"
              onClick={() => onSelectIndex((activeIndex - 1 + works.length) % works.length)}
              aria-label="Foto sebelumnya"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1 rounded-xl border border-white/25 bg-[#1E1E1E] px-3 text-sm font-medium text-[#FFFFFF] hover:border-white hover:bg-[#2A2A2A] transition-colors"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Sebelumnya</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectIndex((activeIndex + 1) % works.length)}
              aria-label="Foto berikutnya"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1 rounded-xl border border-white/25 bg-[#1E1E1E] px-3 text-sm font-medium text-[#FFFFFF] hover:border-white hover:bg-[#2A2A2A] transition-colors"
            >
              <span>Berikutnya</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
