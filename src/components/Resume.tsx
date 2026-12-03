import { ArrowUpRight } from 'lucide-react';
import { RESUME_ITEMS } from '../data';
import Reveal, { RevealItem } from './Reveal';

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
          <p className="mt-4 max-w-xl text-base leading-7 text-copy">
            Informatique de gestion, avec des formations complémentaires en Python et autour des réseaux communautaires.
          </p>
        </div>

        <div className="mt-12 sm:mt-16">
          {RESUME_ITEMS.map((item, index) => (
            <RevealItem key={item.id} delay={index * 0.08}>
              <article className="grid gap-5 border-t border-line py-7 sm:grid-cols-[12rem_minmax(0,1fr)] sm:gap-10 sm:py-10">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                    {groupLabels[item.category]}
                  </p>
                  <p className="mt-1 text-xs text-muted">{item.location}</p>
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold leading-snug tracking-tight text-ink sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-accent">{item.subtitle}</p>
                  <p className="mt-4 max-w-[72ch] text-sm leading-7 text-copy">{item.description}</p>
                  {item.verificationUrl && (
                    <a
                      href={item.verificationUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-accent transition-colors hover:text-accent-strong"
                    >
                      Vérifier le justificatif <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            </RevealItem>
          ))}
          <div className="border-t border-line" aria-hidden="true" />
        </div>
      </Reveal>
    </section>
  );
}
