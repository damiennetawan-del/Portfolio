import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

interface HeaderProps {
  activeSection: string;
  setActiveSection: (sectionId: string) => void;
}

const navLinks = [
  { name: 'Accueil', id: 'home' },
  { name: 'À propos', id: 'about' },
  { name: 'Engagements', id: 'community' },
  { name: 'Parcours', id: 'resume' },
  { name: 'Services', id: 'services' },
  { name: 'Compétences', id: 'skills' },
  { name: 'Projets', id: 'projects' },
  { name: 'Contact', id: 'contact' }
];

export default function Header({ activeSection, setActiveSection }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMobileMenuOpen(false);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleNavClick = (id: string) => {
    setIsMobileMenuOpen(false);
    setActiveSection(id);
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start'
    });
  };

  return (
    <header
      id="main-header"
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        isScrolled
          ? 'border-line/80 bg-page/90 py-3 shadow-[0_8px_28px_rgba(29,48,59,0.06)] backdrop-blur-xl'
          : 'border-transparent bg-page/75 py-4 backdrop-blur-lg'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="interactive-control font-display text-lg font-bold tracking-[-0.04em] text-ink hover:text-accent"
          aria-label="Retour à l’accueil"
        >
          DAMIENNE<span className="text-warm"></span>
        </button>

        <nav aria-label="Navigation principale" className="hidden items-center gap-5 xl:flex">
          {navLinks.map((link) => (
            <button
              type="button"
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              aria-current={activeSection === link.id ? 'location' : undefined}
              className={`interactive-control relative py-2 text-xs font-medium ${
                activeSection === link.id ? 'text-accent' : 'text-muted hover:text-ink'
              }`}
            >
              {link.name}
              {activeSection === link.id && (
                <motion.span
                  layoutId="active-navigation-marker"
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-accent"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              )}
            </button>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen((open) => !open)}
          className="interactive-control rounded-full border border-line p-2.5 text-ink hover:border-accent hover:text-accent xl:hidden"
          aria-label={isMobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          {isMobileMenuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Navigation mobile"
            initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -5 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full border-b border-line bg-surface/98 px-5 pb-5 pt-2 shadow-[0_18px_36px_rgba(29,48,59,0.10)] sm:px-8 xl:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col">
              {navLinks.map((link) => (
                <button
                  type="button"
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  aria-current={activeSection === link.id ? 'location' : undefined}
                  className={`interactive-control border-b border-line py-3 text-left text-sm last:border-0 ${
                    activeSection === link.id ? 'font-semibold text-accent' : 'text-muted hover:text-ink'
                  }`}
                >
                  {link.name}
                </button>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
