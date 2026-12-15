import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { BackgroundSection } from './components/BackgroundSection';
import { SkillsSection } from './components/SkillsSection';
import { PhotographyGallery } from './components/PhotographyGallery';
import { VideographySection } from './components/VideographySection';
import { ContactSection } from './components/ContactSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#141414] bg-editorial-lines text-[#FFFFFF]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#FFFFFF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#141414]"
        >
          Langsung ke konten utama
        </a>

        <Navbar />

        <main id="main-content" tabIndex={-1}>
          <HeroSection />
          <AboutSection />
          <BackgroundSection />
          <SkillsSection />
          <PhotographyGallery />
          <VideographySection />
          <ContactSection />
        </main>
      </div>
    </MotionConfig>
  );
}
