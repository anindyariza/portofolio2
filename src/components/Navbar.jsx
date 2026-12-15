import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/portfolioData';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleBtnRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled || menuOpen
          ? 'bg-[#141414]/95 border-b border-white/15 backdrop-blur-sm'
          : 'bg-gradient-to-b from-[#141414]/85 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 py-3">
        <a
          href="#home"
          onClick={handleLinkClick}
          className="inline-flex min-h-[44px] min-w-0 items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-[#FFFFFF] hover:text-[#CCCCCC] transition-colors"
        >
          <span className="shrink-0 font-display font-extrabold tracking-tight text-sm sm:text-base">
            Portofolio.
          </span>
          <span className="shrink-0 text-[#9A9A9A]" aria-hidden="true">
            /
          </span>
          <span className="truncate font-normal text-[#CCCCCC]">Anindya Riza Al-Fath</span>
        </a>

        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-1 lg:gap-2">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[44px] items-center px-3 py-2 text-sm font-medium text-[#CCCCCC] hover:text-[#FFFFFF] active:text-[#3B82F6] transition-colors rounded-lg"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          ref={toggleBtnRef}
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          className="lg:hidden inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center gap-2 rounded-lg border border-white/25 bg-[#1E1E1E] px-3 text-sm font-medium text-[#FFFFFF] hover:border-white/60 active:bg-[#2A2A2A] transition-colors"
        >
          {menuOpen ? (
            <X className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Menu className="h-4 w-4" aria-hidden="true" />
          )}
          <span>Menu</span>
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Navigasi seluler"
          className="lg:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-white/15 bg-[#141414] px-4 py-4"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={handleLinkClick}
                  className="flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-base font-medium text-[#CCCCCC] hover:bg-[#1E1E1E] hover:text-[#FFFFFF] active:bg-[#262626] transition-colors"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
