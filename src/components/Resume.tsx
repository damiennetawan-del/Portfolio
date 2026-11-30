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

        <div className="relative mt-14">
          <div className="absolute bottom-8 left-5 top-8 w-px bg-line" aria-hidden="true" />
          {RESUME_ITEMS.map((item, index) => (
            <RevealItem key={item.id} delay={index * 0.08}>
              <article className="relative grid gap-5 border-t border-line py-7 sm:grid-cols-[14rem_1fr] sm:gap-8 sm:py-9">
                <div className="relative flex items-center gap-4 sm:items-start">
                  <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-page font-mono text-xs font-medium text-accent">
                    0{index + 1}
                  </span>
                  <div className="pt-1">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                      {groupLabels[item.category]}
                    </p>
                    <p className="mt-1 text-xs text-muted">{item.location}</p>
                  </div>
                </div>
                <div className="sm:pl-2">
                  <h3 className="font-display text-xl font-semibold leading-snug tracking-tight text-ink sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-accent">{item.subtitle}</p>
                  <p className="mt-4 max-w-3xl text-sm leading-7 text-copy">{item.description}</p>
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
