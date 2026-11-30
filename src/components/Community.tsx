import { COMMUNITY_EXPERIENCES } from '../data';
import Reveal, { RevealItem } from './Reveal';

export default function Community() {
  return (
    <section id="community" className="scroll-mt-24 border-b border-line bg-surface py-20 sm:py-28">
      <Reveal className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-end">
          <div>
            <p className="section-kicker">Engagements</p>
            <h2 className="section-title mt-4 max-w-md">Des engagements au-delà du code.</h2>
          </div>
          <p className="max-w-xl pb-1 text-base leading-7 text-copy">
            Mes communautés sont des espaces de partage, d’apprentissage et de contribution.
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-12">
          {COMMUNITY_EXPERIENCES.map((experience, index) => {
            const columnSpan = index === 0 || index === 3 ? 'md:col-span-7' : 'md:col-span-5';

            return (
              <RevealItem key={experience.id} className={columnSpan} delay={index * 0.07}>
                <article
                  tabIndex={0}
                  aria-label={`${experience.name} — ${experience.role}`}
                  className={`interactive-card accent-hover-card accent-hover-card--page card-tone-${(index % 6) + 1} relative h-full overflow-hidden rounded-2xl border p-6 sm:p-8`}
                >
                  <span className="accent-hover-card__number absolute -right-2 -top-8 font-display text-[8rem] font-semibold leading-none tracking-[-0.08em]" aria-hidden="true">
                    0{index + 1}
                  </span>
                  <div className="relative">
                    <p className="accent-hover-card__meta font-mono text-[10px] uppercase tracking-[0.16em]">
                      Engagement · 0{index + 1}
                    </p>
                    <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight">{experience.name}</h3>
                    <p className="accent-hover-card__role mt-1 text-sm font-medium">
                      {experience.role}
                    </p>
                    <p className="accent-hover-card__copy mt-5 max-w-lg text-sm leading-6">
                      {experience.description}
                    </p>
                    {experience.mediaPlaceholder && (
                      <div className="accent-hover-card__subpanel mt-6 flex items-center justify-between gap-4 rounded-xl border border-dashed px-4 py-3">
                        <span className="accent-hover-card__meta text-xs leading-5">{experience.mediaPlaceholder}</span>
                        <span className="accent-hover-card__tag shrink-0 rounded-full px-3 py-1 text-[10px] font-semibold">À intégrer</span>
                      </div>
                    )}
                  </div>
                </article>
              </RevealItem>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
