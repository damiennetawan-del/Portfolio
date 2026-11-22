import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  activeSection: string;
  setActiveSection: (sectionId: string) => void;
}

export default function Header({ activeSection, setActiveSection }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Accueil', id: 'home' },
    { name: 'À propos', id: 'about' },
    { name: 'Résumé', id: 'resume' },
    { name: 'Services', id: 'services' },
    { name: 'Compétences', id: 'skills' },
    { name: 'Projets', id: 'projects' },
    { name: 'Contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setIsMobileMenuOpen(false);
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#171412]/95 backdrop-blur-md border-b border-white/10 py-4 shadow-lg'
          : 'bg-[#171412]/70 backdrop-blur-sm py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="text-xl font-display font-bold tracking-tight uppercase text-[#F3EEE9] hover:text-gold-300 transition-colors cursor-pointer"
          aria-label="Retour à l’accueil"
        >
          DAMIENNE
        </button>

        {/* Desktop Navigation & Available Badge */}
        <div className="hidden lg:flex items-center gap-8">
          <nav aria-label="Navigation principale" className="flex gap-6 text-[11px] uppercase tracking-[0.12em] font-semibold">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                aria-current={activeSection === link.id ? 'location' : undefined}
                className={`transition-colors relative py-1 cursor-pointer hover:text-gold-400 ${
                  activeSection === link.id ? 'text-gold-300' : 'text-[#F3EEE9]/70'
                }`}
              >
                {link.name}
                {activeSection === link.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-gold-500" />
                )}
              </button>
            ))}
          </nav>

          <div className="h-8 px-4 bg-[#F3EEE9] text-[#211B18] flex items-center text-[9px] font-bold uppercase tracking-widest rounded-full">
            Disponible
          </div>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden text-white hover:text-gold-300 transition-colors p-2 rounded-lg"
          aria-label={isMobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Panel */}
      {isMobileMenuOpen && (
        <nav id="mobile-navigation" aria-label="Navigation mobile" className="lg:hidden bg-[#211B18]/98 backdrop-blur-xl border-b border-white/10 absolute top-full left-0 w-full py-6 px-6 shadow-2xl">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <button
                type="button"
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                aria-current={activeSection === link.id ? 'location' : undefined}
                className={`text-left text-xs uppercase tracking-widest font-semibold py-2 border-b border-white/5 last:border-0 cursor-pointer ${
                  activeSection === link.id ? 'text-gold-300 pl-2' : 'text-[#F3EEE9]'
                } transition-all`}
              >
                {link.name}
              </button>
            ))}
            <div className="inline-flex h-8 px-4 bg-[#F3EEE9] text-[#211B18] items-center text-[9px] font-bold uppercase tracking-widest rounded-full w-fit mt-2">
              Disponible pour projets
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
