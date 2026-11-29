import { ArrowUpRight } from 'lucide-react';
import { RESUME_ITEMS } from '../data';
import Reveal from './Reveal';

const groupLabels = {
  education: 'Formation',
  certification: 'Certification',
  training: 'Formation complémentaire'
};

export default function Resume() {
  return (
    <section id="resume" className="scroll-mt-24 border-b border-line py-20 sm:py-28">
      <Reveal className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <p className="section-kicker">Parcours</p>
          <h2 className="section-title mt-4">Formation et apprentissages.</h2>
          <p className="mt-4 max-w-xl text-base leading-7 text-muted">
            Informatique de gestion, avec des formations complémentaires en Python et autour des réseaux communautaires.
          </p>
        </div>

        <div className="mt-10 divide-y divide-line border-y border-line">
          {RESUME_ITEMS.map((item) => (
            <article key={item.id} className="grid gap-3 py-6 sm:grid-cols-[12rem_1fr] sm:gap-8">
              <span className="pt-1 text-xs font-semibold uppercase tracking-wide text-accent">
                {groupLabels[item.category]}
              </span>
              <div>
                <h3 className="font-display text-lg font-semibold leading-snug text-ink">{item.title}</h3>
                <p className="mt-1 text-sm font-semibold text-accent">{item.subtitle}</p>
                <p className="mt-1 text-xs text-muted">{item.location}</p>
                <p className="mt-3 text-sm leading-6 text-muted">{item.description}</p>
                {item.verificationUrl && (
                  <a
                    href={item.verificationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-auto inline-flex items-center gap-1 pt-5 text-xs font-semibold text-accent hover:text-accent-strong"
                  >
                    Vérifier le justificatif <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
