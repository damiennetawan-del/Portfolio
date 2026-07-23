import { PERSONAL_INFO } from '../data';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, ChevronRight, ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavClick: (id: string) => void;
}

export default function Footer({ onNavClick }: FooterProps) {
  const socialLinks = [
    { icon: Facebook, url: 'https://facebook.com', label: 'Facebook' },
    { icon: Twitter, url: 'https://twitter.com', label: 'Twitter' },
    { icon: Instagram, url: 'https://instagram.com', label: 'Instagram' },
    { icon: Linkedin, url: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: Mail, url: `mailto:${PERSONAL_INFO.email}`, label: 'Email' },
  ];

  const quickLinks = [
    { name: 'Accueil', id: 'home' },
    { name: 'A propos', id: 'about' },
    { name: 'Service', id: 'services' },
    { name: 'Projets', id: 'projects' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A0A0A] border-t border-white/10 pt-20 pb-8 relative overflow-hidden">
      {/* Decorative gradient light */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[150px] bg-gold-500/5 blur-[100px] rounded-none pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10 pb-16">
        
        {/* Column 1: A propos & Social networks */}
        <div className="space-y-6">
          <h4 className="text-xs font-mono font-bold text-white uppercase tracking-widest block mb-1">
            [ A propos ]
          </h4>
          <p className="text-[#F5F5F0]/60 text-sm leading-relaxed font-serif italic">
            Je suis facilement joignable via les réseaux sociaux ou par message WhatsApp. N'hésitez pas à me contacter pour toute opportunité ou projet.
          </p>
          <div className="flex gap-2 pt-2">
            {socialLinks.map((social, index) => {
              const IconComponent = social.icon;
              return (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 bg-[#151515] border border-white/5 rounded-none flex items-center justify-center text-gray-400 hover:text-white hover:bg-gold-500 hover:border-gold-500 transition-all cursor-pointer"
                >
                  <IconComponent size={14} />
                </a>
              );
            })}
          </div>
        </div>

        {/* Column 2: Liens rapides */}
        <div className="space-y-6">
          <h4 className="text-xs font-mono font-bold text-white uppercase tracking-widest block mb-1">
            [ Liens ]
          </h4>
          <ul className="space-y-3">
            {quickLinks.map((link, index) => (
              <li key={index}>
                <button
                  onClick={() => onNavClick(link.id)}
                  className="group flex items-center gap-1.5 text-gray-400 hover:text-gold-500 text-xs uppercase font-mono tracking-widest transition-colors cursor-pointer text-left"
                >
                  <ChevronRight size={12} className="text-gray-600 group-hover:text-gold-500 transition-transform group-hover:translate-x-0.5" />
                  {link.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Services */}
        <div className="space-y-6">
          <h4 className="text-xs font-mono font-bold text-white uppercase tracking-widest block mb-1">
            [ Service ]
          </h4>
          <ul className="space-y-3">
            <li>
              <span className="flex items-center gap-1.5 text-gray-400 text-xs uppercase font-mono tracking-widest">
                <ChevronRight size={12} className="text-gray-600" />
                Développement Web
              </span>
            </li>
            <li>
              <span className="flex items-center gap-1.5 text-gray-400 text-xs uppercase font-mono tracking-widest">
                <ChevronRight size={12} className="text-gray-600" />
                UI/UX Design
              </span>
            </li>
            <li>
              <span className="flex items-center gap-1.5 text-gray-400 text-xs uppercase font-mono tracking-widest">
                <ChevronRight size={12} className="text-gray-600" />
                Intégration Django / WP
              </span>
            </li>
          </ul>
        </div>

        {/* Column 4: Questions & Contact Direct */}
        <div className="space-y-6">
          <h4 className="text-xs font-mono font-bold text-white uppercase tracking-widest block mb-1">
            [ contact direct ]
          </h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <Phone size={14} className="text-gold-500 shrink-0 mt-0.5" />
              <a
                href={`https://wa.me/${PERSONAL_INFO.whatsapp.replace('+', '')}`}
                target="_blank"
                rel="noreferrer"
                className="text-gray-400 hover:text-gold-500 text-sm leading-relaxed transition-colors cursor-pointer font-mono"
              >
                {PERSONAL_INFO.whatsapp}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Mail size={14} className="text-gold-500 shrink-0 mt-0.5" />
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="text-gray-400 hover:text-gold-500 text-sm leading-relaxed transition-colors cursor-pointer break-all font-mono"
              >
                {PERSONAL_INFO.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={14} className="text-gold-500 shrink-0 mt-0.5" />
              <span className="text-gray-400 text-sm leading-relaxed">
                Parakou, Bénin
              </span>
            </li>
          </ul>
        </div>

      </div>

      {/* Bottom copyrights & Back-to-top */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 relative z-10 text-center md:text-left">
        <p className="text-xs text-gray-500 font-mono">
          © 2026 {PERSONAL_INFO.name} — Tous droits réservés | Template basé sur Colorlib
        </p>

        {/* Back to top button */}
        <button
          onClick={handleScrollToTop}
          className="group p-3 bg-[#151515] hover:bg-[#FF4E00] text-gray-400 hover:text-white rounded-none border border-white/5 hover:border-[#FF4E00] transition-all cursor-pointer shadow-lg"
          aria-label="Retour en haut"
        >
          <ArrowUp size={14} className="transition-transform group-hover:-translate-y-0.5" />
        </button>
      </div>
    </footer>
  );
}
