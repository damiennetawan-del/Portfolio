import { ArrowUpRight, FileDown } from 'lucide-react';
import { PERSONAL_INFO } from '../data';
import Reveal from './Reveal';

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 border-b border-line py-20 sm:py-28">
      <Reveal className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20 lg:px-12">
        <div>
          <p className="section-kicker">À propos</p>
          <h2 className="section-title mt-4 max-w-sm">Informatique de gestion, développement web.</h2>
        </div>

        <div>
          <p className="max-w-[65ch] text-lg leading-8 text-copy sm:text-xl sm:leading-9">
            {PERSONAL_INFO.bio}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-6">
            <span className="text-sm font-medium text-ink">{PERSONAL_INFO.subRole}</span>
            <span className="hidden h-1 w-1 rounded-full bg-accent sm:block" aria-hidden="true" />
            <span className="text-sm text-muted">{PERSONAL_INFO.address}</span>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={PERSONAL_INFO.cvUrl}
              download
              className="interactive-control inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-5 text-sm font-semibold text-ink hover:border-accent/50 hover:bg-accent-soft/50 hover:text-accent"
            >
              <FileDown size={16} aria-hidden="true" /> Télécharger le CV
            </a>
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="interactive-control inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium text-muted hover:text-accent"
            >
              LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
