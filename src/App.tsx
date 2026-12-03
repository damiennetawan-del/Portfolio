import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import About from './components/About';
import Community from './components/Community';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Services from './components/Services';
import Skills from './components/Skills';

const sectionIds = ['home', 'about', 'community', 'resume', 'services', 'skills', 'projects', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start'
    });
  };

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visibleSections[0]) setActiveSection(visibleSections[0].target.id);
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-page text-ink selection:bg-accent selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-3 focus:text-white"
        >
          Passer au contenu
        </a>
        <Header activeSection={activeSection} setActiveSection={setActiveSection} />
        <main id="main-content">
          <Hero onContactClick={() => scrollToSection('contact')} onProjectsClick={() => scrollToSection('projects')} />
          <About />
          <Community />
          <Resume />
          <Services />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer onNavClick={scrollToSection} />
      </div>
    </MotionConfig>
  );
}
