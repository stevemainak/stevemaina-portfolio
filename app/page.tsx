
'use client';

import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import PortfolioSection from './components/PortfolioSection';
import SkillsSection from './components/SkillsSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import Navbar from './components/Navbar';
import BackToTop from './components/BackToTop';
import { ThemeProvider } from './components/ThemeProvider';

export default function Home() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <PortfolioSection />
          <SkillsSection />
          <TestimonialsSection />
          <ContactSection />
        </main>
        <BackToTop />
      </div>
    </ThemeProvider>
  );
}
