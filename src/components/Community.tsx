import { COMMUNITY_EXPERIENCES } from '../data';
import Reveal, { RevealItem } from './Reveal';

const cardTones = ['card-tone-lagoon', 'card-tone-sage', 'card-tone-mist', 'card-tone-turquoise'];

export default function Community() {
  return (
    <section id="community" className="section-dark scroll-mt-24 border-b border-line py-20 sm:py-28">
      <Reveal className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 md:grid-cols-[0.85fr_1.15fr] md:items-end">
          <div>
            <p className="section-kicker">Engagements</p>
            <h2 className="section-title mt-4 max-w-md">Des engagements <span className="text-turquoise">au-delà du code.</span></h2>
          </div>
          <p className="max-w-[58ch] pb-1 text-base leading-7 text-copy">
            Mes communautés sont des espaces de partage, d’apprentissage et de contribution.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:mt-14 md:grid-cols-12">
          {COMMUNITY_EXPERIENCES.map((experience, index) => {
            const columnSpan = index === 0 || index === 3 ? 'md:col-span-7' : 'md:col-span-5';

            return (
              <RevealItem key={experience.id} className={columnSpan} delay={index * 0.07}>
                <article
                  tabIndex={0}
                  aria-label={`${experience.name} — ${experience.role}`}
                  className={`interactive-card accent-hover-card relative h-full overflow-hidden rounded-3xl border p-7 sm:p-9 ${cardTones[index % cardTones.length]}`}
                >
                  <div>
                    <p className="accent-hover-card__meta font-mono text-[10px] uppercase tracking-[0.16em]">
                      Engagement
                    </p>
                    <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.035em]">{experience.name}</h3>
                    <p className="accent-hover-card__role mt-1 text-sm font-medium">
                      {experience.role}
                    </p>
                    <p className="accent-hover-card__copy mt-5 max-w-[58ch] text-[0.925rem] leading-7">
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
