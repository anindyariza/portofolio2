import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/portfolioData';
import { EASE_OUT } from '../lib/motion';
import { navigate, resolveRoute, useLocation } from '../lib/router';

const ALBUM_NAV_LINKS = [
  { label: 'Beranda', to: '/', match: 'home' },
  { label: 'Fotografi', to: '/album/fotografi', match: 'album-fotografi' },
  { label: 'Videografi', to: '/album/videografi', match: 'album-videografi' },
];

const BACK_TO_SKILLS = '/#keahlian';

export function Navbar() {
  const location = useLocation();
  const route = resolveRoute(location.pathname);
  const isHome = route.name === 'home';
  const isAlbum = route.name === 'album-fotografi' || route.name === 'album-videografi';

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');
  const toggleBtnRef = useRef(null);
  const pendingHashRef = useRef(null);
  const pendingRouteRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Tutup menu saat rute berubah (mis. tombol back browser).
  useEffect(() => {
    pendingHashRef.current = null;
    pendingRouteRef.current = null;
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isHome) {
      setActiveHref('#home');
      return undefined;
    }

    const sectionIds = ['home', ...NAV_LINKS.map((item) => item.href.replace('#', ''))];
    let frame = null;

    const updateActive = () => {
      frame = null;
      const marker = window.innerHeight * 0.45;
      let current = '#home';

      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (!section) continue;
        const rect = section.getBoundingClientRect();
        if (rect.top <= marker && rect.bottom > marker) {
          current = `#${id}`;
          break;
        }
      }

      setActiveHref(current);
    };

    const onScroll = () => {
      if (frame === null) {
        frame = window.requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        pendingHashRef.current = null;
        pendingRouteRef.current = null;
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleToggleMenu = () => {
    if (!menuOpen) {
      pendingHashRef.current = null;
      pendingRouteRef.current = null;
    }
    setMenuOpen((prev) => !prev);
  };

  // Anchor bagian di beranda: desktop memakai perilaku native, menu seluler menunggu animasi tutup.
  const handleHomeHashClick = (event, href) => {
    if (!menuOpen) return;
    event.preventDefault();

    const target = document.getElementById(href.replace('#', ''));
    if (target) {
      pendingHashRef.current = href;
      pendingRouteRef.current = null;
      window.history.pushState(null, '', href);
    }
    setMenuOpen(false);
  };

  // Navigasi ke beranda/album selalu lewat router agar tidak memuat ulang halaman.
  const handleRouteClick = (event, to) => {
    if (event.defaultPrevented) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();

    if (menuOpen) {
      pendingHashRef.current = null;
      pendingRouteRef.current = to;
      setMenuOpen(false);
      return;
    }

    navigate(to);
  };

  const handleMenuExitComplete = () => {
    const routeTo = pendingRouteRef.current;
    if (routeTo) {
      pendingRouteRef.current = null;
      navigate(routeTo);
      return;
    }

    const href = pendingHashRef.current;
    if (!href) return;
    pendingHashRef.current = null;

    const target = document.getElementById(href.replace('#', ''));
    target?.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  const getMobileItemProps = (index) => ({
    initial: prefersReducedMotion ? false : { opacity: 0, x: -10 },
    animate: { opacity: 1, x: 0 },
    transition: {
      duration: 0.22,
      delay: prefersReducedMotion ? 0 : index * 0.03,
      ease: EASE_OUT,
    },
  });

  const brandContent = (
    <>
      <span className="shrink-0 font-display font-extrabold tracking-tight text-sm sm:text-base">
        Portofolio.
      </span>
      <span className="shrink-0 text-[#9A9A9A]" aria-hidden="true">
        /
      </span>
      <span className="truncate font-normal text-[#CCCCCC]">Anindya Riza Al-Fath</span>
    </>
  );

  const brandClassName =
    'inline-flex min-h-[44px] min-w-0 items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-[#FFFFFF] hover:text-[#CCCCCC] transition-colors';

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: EASE_OUT }}
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        scrolled || menuOpen
          ? 'bg-[#141414]/95 border-b border-white/15 backdrop-blur-sm'
          : 'bg-gradient-to-b from-[#141414]/85 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 py-3">
        {isHome ? (
          <a
            href="#home"
            onClick={(event) => handleHomeHashClick(event, '#home')}
            className={brandClassName}
          >
            {brandContent}
          </a>
        ) : (
          <a
            href="/"
            onClick={(event) => handleRouteClick(event, '/')}
            className={brandClassName}
            aria-label="Portofolio. Anindya Riza Al-Fath — kembali ke beranda"
          >
            {brandContent}
          </a>
        )}

        <nav aria-label="Navigasi utama" className="hidden lg:flex items-center gap-1 lg:gap-2">
          {isHome
            ? NAV_LINKS.map((item) => {
                const isActive = activeHref === item.href;

                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(event) => handleHomeHashClick(event, item.href)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`group relative inline-flex min-h-[44px] items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                      isActive
                        ? 'text-[#FFFFFF]'
                        : 'text-[#CCCCCC] hover:text-[#FFFFFF]'
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-3 bottom-1.5 h-[2px] origin-left rounded-full bg-[#3B82F6] transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </a>
                );
              })
            : ALBUM_NAV_LINKS.map((item) => {
                const isActive = route.name === item.match;

                return (
                  <a
                    key={item.to}
                    href={item.to}
                    onClick={(event) => handleRouteClick(event, item.to)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`group relative inline-flex min-h-[44px] items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                      isActive
                        ? 'text-[#FFFFFF]'
                        : 'text-[#CCCCCC] hover:text-[#FFFFFF]'
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-3 bottom-1.5 h-[2px] origin-left rounded-full bg-[#3B82F6] transition-transform duration-300 ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </a>
                );
              })}

          {!isHome && isAlbum && (
            <a
              href={BACK_TO_SKILLS}
              onClick={(event) => handleRouteClick(event, BACK_TO_SKILLS)}
              className="ml-2 inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/25 bg-[#1E1E1E] px-3.5 py-2 text-sm font-medium text-[#FFFFFF] transition-colors hover:border-white hover:bg-[#2A2A2A]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Kembali ke Keahlian</span>
            </a>
          )}
        </nav>

        <button
          ref={toggleBtnRef}
          type="button"
          onClick={handleToggleMenu}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          className="lg:hidden inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center gap-2 rounded-lg border border-white/25 bg-[#1E1E1E] px-3 text-sm font-medium text-[#FFFFFF] hover:border-white/60 active:bg-[#2A2A2A] transition-colors"
        >
          <AnimatePresence mode="wait" initial={false}>
            {menuOpen ? (
              <motion.span
                key="close-icon"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.16, ease: 'easeOut' }}
                className="inline-flex"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </motion.span>
            ) : (
              <motion.span
                key="menu-icon"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.16, ease: 'easeOut' }}
                className="inline-flex"
              >
                <Menu className="h-4 w-4" aria-hidden="true" />
              </motion.span>
            )}
          </AnimatePresence>
          <span>Menu</span>
        </button>
      </div>

      <AnimatePresence initial={false} onExitComplete={handleMenuExitComplete}>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Navigasi seluler"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : {
                    height: { duration: 0.26, ease: EASE_OUT },
                    opacity: { duration: 0.2, ease: 'easeOut' },
                  }
            }
            className="lg:hidden overflow-hidden border-t border-white/15 bg-[#141414]"
          >
            <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto px-4 py-4">
              <ul className="flex flex-col gap-1">
                {isHome
                  ? NAV_LINKS.map((item, index) => {
                      const isActive = activeHref === item.href;

                      return (
                        <motion.li key={item.href} {...getMobileItemProps(index)}>
                          <a
                            href={item.href}
                            onClick={(event) => handleHomeHashClick(event, item.href)}
                            aria-current={isActive ? 'location' : undefined}
                            className={`flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                              isActive
                                ? 'bg-[#1E1E1E] text-[#FFFFFF]'
                                : 'text-[#CCCCCC] hover:bg-[#1E1E1E] hover:text-[#FFFFFF] active:bg-[#262626]'
                            }`}
                          >
                            {item.label}
                          </a>
                        </motion.li>
                      );
                    })
                  : (
                    <>
                      {ALBUM_NAV_LINKS.map((item, index) => {
                        const isActive = route.name === item.match;

                        return (
                          <motion.li key={item.to} {...getMobileItemProps(index)}>
                            <a
                              href={item.to}
                              onClick={(event) => handleRouteClick(event, item.to)}
                              aria-current={isActive ? 'page' : undefined}
                              className={`flex min-h-[44px] items-center rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                                isActive
                                  ? 'bg-[#1E1E1E] text-[#FFFFFF]'
                                  : 'text-[#CCCCCC] hover:bg-[#1E1E1E] hover:text-[#FFFFFF] active:bg-[#262626]'
                              }`}
                            >
                              {item.label}
                            </a>
                          </motion.li>
                        );
                      })}

                      {isAlbum && (
                        <motion.li
                          key="back-to-skills"
                          {...getMobileItemProps(ALBUM_NAV_LINKS.length)}
                        >
                          <a
                            href={BACK_TO_SKILLS}
                            onClick={(event) => handleRouteClick(event, BACK_TO_SKILLS)}
                            className="flex min-h-[44px] items-center gap-2 rounded-lg px-3 py-2.5 text-base font-medium text-[#CCCCCC] transition-colors hover:bg-[#1E1E1E] hover:text-[#FFFFFF] active:bg-[#262626]"
                          >
                            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                            Kembali ke Keahlian
                          </a>
                        </motion.li>
                      )}
                    </>
                  )}
              </ul>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
