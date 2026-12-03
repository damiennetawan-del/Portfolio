import { ArrowUp, ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

interface FooterProps {
  onNavClick: (id: string) => void;
}

const footerLinks = [
  { name: 'À propos', id: 'about' },
  { name: 'Engagements', id: 'community' },
  { name: 'Parcours', id: 'resume' },
  { name: 'Projets', id: 'projects' },
  { name: 'Contact', id: 'contact' }
];

export default function Footer({ onNavClick }: FooterProps) {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:px-12">
        <div className="grid gap-10 sm:grid-cols-[1.2fr_0.8fr]">
          <div>
            <a href="#home" onClick={(event) => { event.preventDefault(); onNavClick('home'); }} className="font-display text-xl font-semibold tracking-tight text-ink">
              DAMIENNE<span className="text-warm"></span>
            </a>
            <p className="mt-4 max-w-[52ch] text-sm leading-7 text-copy">
              Python/Django & WordPress Developer. Basée à Parakou, en formation et engagée dans les communautés du numérique.
            </p>
            <div className="mt-5 flex flex-wrap gap-4">
              <a href={PERSONAL_INFO.linkedinUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent">
                <Linkedin size={15} aria-hidden="true" /> LinkedIn <ArrowUpRight size={12} aria-hidden="true" />
              </a>
              <a href={`mailto:${PERSONAL_INFO.email}`} className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent">
                <Mail size={15} aria-hidden="true" /> E-mail
              </a>
              <a href={PERSONAL_INFO.githubUrl} target="_blank" rel="noreferrer" className="interactive-control inline-flex items-center gap-1.5 text-sm text-muted hover:text-accent">
                <Github size={15} aria-hidden="true" /> GitHub <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-ink">Explorer</h2>
            <nav aria-label="Navigation secondaire" className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3">
              {footerLinks.map((link) => (
                <button
                  type="button"
                  key={link.id}
                  onClick={() => onNavClick(link.id)}
                  className="interactive-control w-fit text-left text-sm text-muted hover:text-accent"
                >
                  {link.name}
                </button>
              ))}
            </nav>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-line pt-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {PERSONAL_INFO.name}. Portfolio personnel.</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}
            className="interactive-control inline-flex w-fit items-center gap-2 hover:text-accent"
            aria-label="Retour en haut de page"
          >
            Retour en haut <ArrowUp size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
