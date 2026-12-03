import { SKILLS } from '../data';
import Reveal, { RevealItem } from './Reveal';

const cardTones = ['card-tone-lagoon', 'card-tone-sage', 'card-tone-mist'];

export default function Skills() {
  const specialties = SKILLS.filter((skill) => skill.category === 'specialty');
  const additionalSkills = SKILLS.filter((skill) => skill.category === 'additional');

  return (
    <section id="skills" className="section-mist scroll-mt-24 border-b border-line py-20 sm:py-28">
      <Reveal className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-end">
          <div>
            <p className="section-kicker">Compétences</p>
            <h2 className="section-title mt-4 max-w-sm">Mes <span className="text-accent">outils</span>, selon le projet.</h2>
          </div>
          <p className="max-w-xl pb-1 text-base leading-7 text-copy">
            Un socle principal en Python, Django et WordPress, complété par des technologies frontend et backend.
          </p>
        </div>

        <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <div className="mb-5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Spécialités principales</h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {specialties.map((skill, index) => (
                <RevealItem key={skill.name} delay={index * 0.07}>
                  <article
                    tabIndex={0}
                    className={`interactive-card accent-hover-card flex h-full min-h-48 flex-col justify-end overflow-hidden rounded-3xl border p-6 ${cardTones[index % cardTones.length]}`}
                  >
                    <div>
                      <h4 className="font-display text-lg font-semibold tracking-[-0.03em]">{skill.name}</h4>
                      <p className="accent-hover-card__copy mt-2 text-sm leading-6">
                        {skill.description}
                      </p>
                    </div>
                  </article>
                </RevealItem>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-5">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Technologies complémentaires</h3>
            </div>
            <div className="grid gap-3">
              {additionalSkills.map((skill, index) => (
                <RevealItem key={skill.name} delay={index * 0.05}>
                  <article
                    tabIndex={0}
                    className={`interactive-card accent-hover-card accent-hover-card--page grid gap-1 rounded-2xl border px-5 py-4 sm:grid-cols-[7rem_1fr] sm:gap-4 ${cardTones[index % cardTones.length]}`}
                  >
                    <h4 className="font-display text-base font-semibold">
                      {skill.name}
                    </h4>
                    <p className="accent-hover-card__copy text-sm leading-6">{skill.description}</p>
                  </article>
                </RevealItem>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-line pt-6">
          <span className="mr-2 text-xs font-semibold uppercase tracking-[0.14em] text-muted">Domaines</span>
          <span className="rounded-full border border-line bg-surface px-4 py-2 text-sm text-ink">Développement web</span>
          <span className="rounded-full border border-line bg-surface px-4 py-2 text-sm text-ink">Développement backend</span>
        </div>
      </Reveal>
    </section>
  );
}
