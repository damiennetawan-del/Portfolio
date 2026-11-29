import { COMMUNITY_EXPERIENCES } from '../data';
import Reveal from './Reveal';

export default function Community() {
  return (
    <section id="community" className="scroll-mt-24 border-b border-line bg-surface py-20 sm:py-28">
      <Reveal className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-end">
          <div>
            <p className="section-kicker">Engagements</p>
            <h2 className="section-title mt-4 max-w-md">Des engagements au-delà du code.</h2>
          </div>
          <p className="max-w-xl pb-1 text-base leading-7 text-muted">
            Mes communautés sont des espaces de partage, d’apprentissage et de contribution.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {COMMUNITY_EXPERIENCES.map((experience) => (
            <article key={experience.id} className="interactive-card group rounded-2xl border border-line bg-page p-6 hover:border-accent/40 sm:p-8">
              <div>
                <h3 className="font-display text-xl font-semibold tracking-tight text-ink">{experience.name}</h3>
                <p className="mt-1 text-sm font-medium text-accent">{experience.role}</p>
              </div>
              <p className="mt-5 max-w-lg text-sm leading-6 text-muted">{experience.description}</p>
              {experience.mediaPlaceholder && (
                <div className="mt-6 flex items-center justify-between gap-4 rounded-xl border border-dashed border-line bg-surface px-4 py-3">
                  <span className="text-xs leading-5 text-muted">{experience.mediaPlaceholder}</span>
                  <span className="shrink-0 rounded-full bg-accent-soft px-3 py-1 text-[10px] font-semibold text-accent">À intégrer</span>
                </div>
              )}
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
