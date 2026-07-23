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
    { name: 'A propos', id: 'about' },
    { name: 'Résumé', id: 'resume' },
    { name: 'Service', id: 'services' },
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
          ? 'bg-[#0A0A0A]/95 backdrop-blur-md border-b border-white/10 py-4 shadow-lg'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Brand Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="text-xl font-display font-black tracking-tighter uppercase text-[#F5F5F0] hover:text-gold-500 transition-colors cursor-pointer"
        >
          DAMIENNE<span className="text-gold-500 font-sans">_</span>
        </button>

        {/* Desktop Navigation & Available Badge */}
        <div className="hidden md:flex items-center gap-10">
          <nav className="flex gap-8 text-[11px] uppercase tracking-[0.15em] font-bold">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`transition-colors relative py-1 cursor-pointer hover:text-gold-400 ${
                  activeSection === link.id ? 'text-gold-500' : 'text-[#F5F5F0]/70'
                }`}
              >
                {link.name}
                {activeSection === link.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-gold-500" />
                )}
              </button>
            ))}
          </nav>

          <div className="h-8 px-4 bg-[#F5F5F0] text-black flex items-center text-[9px] font-black uppercase tracking-widest rounded-sm shadow-md">
            Disponible
          </div>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-white hover:text-gold-500 transition-colors p-1"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Panel */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#0A0A0A]/98 backdrop-blur-xl border-b border-white/10 absolute top-full left-0 w-full py-6 px-6 shadow-2xl transition-all duration-300">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`text-left text-xs uppercase tracking-widest font-bold py-2 border-b border-white/5 last:border-0 cursor-pointer ${
                  activeSection === link.id ? 'text-gold-500 pl-2' : 'text-[#F5F5F0]'
                } transition-all`}
              >
                {link.name}
              </button>
            ))}
            <div className="inline-flex h-8 px-4 bg-[#F5F5F0] text-black items-center text-[9px] font-black uppercase tracking-widest rounded-sm w-fit mt-2">
              Disponible pour projets
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
