import { useEffect, useLayoutEffect, useRef } from 'react';
import { MotionConfig, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { BackgroundSection } from './components/BackgroundSection';
import { SkillsSection } from './components/SkillsSection';
import { PhotographyGallery } from './components/PhotographyGallery';
import { VideographySection } from './components/VideographySection';
import { ContactSection } from './components/ContactSection';
import { PhotographyAlbum } from './pages/PhotographyAlbum';
import { VideographyAlbum } from './pages/VideographyAlbum';
import { NotFoundPage } from './pages/NotFoundPage';
import { resolveRoute, useLocation } from './lib/router';

const ROUTE_META = {
  home: {
    title: 'Portofolio. | Anindya Riza Al-Fath — Photographer & Videographer',
    description:
      'Portofolio fotografi dan videografi Anindya Riza Al-Fath. Karya visual, latar belakang pendidikan, keahlian produksi, dan kontak.',
  },
  'album-fotografi': {
    title: 'Album Fotografi. | Anindya Riza Al-Fath',
    description:
      'Album fotografi Anindya Riza Al-Fath — kumpulan karya potret arsitektur, detail alam, lanskap, dan human interest.',
  },
  'album-videografi': {
    title: 'Album Videografi. | Anindya Riza Al-Fath',
    description:
      'Album videografi Anindya Riza Al-Fath — film pendek dan video dokumenter yang diputar melalui embed YouTube.',
  },
  'not-found': {
    title: 'Halaman Tidak Ditemukan. | Anindya Riza Al-Fath',
    description: 'Halaman yang Anda cari tidak tersedia di portofolio Anindya Riza Al-Fath.',
  },
};

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const prefersReducedMotion = useReducedMotion();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[45] h-[3px] origin-left bg-[#3B82F6]"
      style={{ scaleX: prefersReducedMotion ? scrollYProgress : smoothProgress }}
    />
  );
}

function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <BackgroundSection />
      <SkillsSection />
      <PhotographyGallery />
      <VideographySection />
      <ContactSection />
    </>
  );
}

export default function App() {
  const location = useLocation();
  const route = resolveRoute(location.pathname);
  const isAlbum = route.name === 'album-fotografi' || route.name === 'album-videografi';
  const mainRef = useRef(null);
  const previousPathRef = useRef(location.pathname);

  // Halaman album memakai scroll normal (tanpa snap per layar penuh).
  useLayoutEffect(() => {
    document.documentElement.classList.toggle('album-route', isAlbum);
    return () => {
      document.documentElement.classList.remove('album-route');
    };
  }, [isAlbum]);

  useEffect(() => {
    const meta = ROUTE_META[route.name] ?? ROUTE_META.home;
    document.title = meta.title;
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute('content', meta.description);
    }
  }, [route.name]);

  useEffect(() => {
    const previousPath = previousPathRef.current;
    previousPathRef.current = location.pathname;

    if (previousPath === location.pathname) return undefined;

    mainRef.current?.focus({ preventScroll: true });

    if (route.name === 'home' && location.hash) {
      const id = decodeURIComponent(location.hash.slice(1));
      const frame = window.requestAnimationFrame(() => {
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: 'instant', block: 'start' });
        } else {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        }
      });
      return () => window.cancelAnimationFrame(frame);
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    return undefined;
  }, [location.pathname, location.hash, route.name]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-[#141414] bg-editorial-lines text-[#FFFFFF]">
        <ScrollProgress />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#FFFFFF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#141414]"
        >
          Langsung ke konten utama
        </a>

        <Navbar />

        <main id="main-content" ref={mainRef} tabIndex={-1} className="focus:outline-none">
          {route.name === 'home' && <HomePage />}
          {route.name === 'album-fotografi' && <PhotographyAlbum />}
          {route.name === 'album-videografi' && <VideographyAlbum />}
          {route.name === 'not-found' && <NotFoundPage />}
        </main>
      </div>
    </MotionConfig>
  );
}
