import { SKILLS } from '../data';
import Reveal, { RevealItem } from './Reveal';

export default function Skills() {
  const specialties = SKILLS.filter((skill) => skill.category === 'specialty');
  const additionalSkills = SKILLS.filter((skill) => skill.category === 'additional');

  return (
    <section id="skills" className="scroll-mt-24 border-b border-line py-20 sm:py-28">
      <Reveal className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-end">
          <div>
            <p className="section-kicker">Compétences</p>
            <h2 className="section-title mt-4 max-w-sm">Mes outils, selon le projet.</h2>
          </div>
          <p className="max-w-xl pb-1 text-base leading-7 text-copy">
            Un socle principal en Python, Django et WordPress, complété par des technologies frontend et backend.
          </p>
        </div>

        <div className="mt-14 grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <div className="mb-5 flex items-center justify-between gap-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Spécialités principales</h3>
              <span className="font-mono text-[10px] text-muted">01 — 03</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {specialties.map((skill, index) => (
                <RevealItem key={skill.name} delay={index * 0.07}>
                  <article className={`interactive-card group relative flex h-full min-h-48 flex-col justify-between overflow-hidden rounded-2xl border p-5 transition-colors hover:border-accent/50 ${
                    index === 0 ? 'border-accent bg-accent text-white' : 'border-line bg-surface text-ink'
                  }`}>
                    <span className={`font-mono text-[10px] ${index === 0 ? 'text-white/60' : 'text-muted'}`} aria-hidden="true">
                      0{index + 1}
                    </span>
                    <div className="relative mt-8">
                      <h4 className="font-display text-lg font-semibold">{skill.name}</h4>
                      <p className={`mt-2 text-sm leading-5 ${index === 0 ? 'text-white/85' : 'text-copy'}`}>
                        {skill.description}
                      </p>
                    </div>
                  </article>
                </RevealItem>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-5 flex items-center justify-between gap-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Technologies complémentaires</h3>
              <span className="font-mono text-[10px] text-muted">04 — 07</span>
            </div>
            <div className="divide-y divide-line border-y border-line">
              {additionalSkills.map((skill, index) => (
                <RevealItem key={skill.name} delay={index * 0.05}>
                  <article className="group grid gap-1 py-4 sm:grid-cols-[7rem_1fr] sm:gap-4">
                    <h4 className="font-display text-base font-semibold text-ink transition-colors group-hover:text-accent">
                      {skill.name}
                    </h4>
                    <p className="text-sm leading-6 text-copy">{skill.description}</p>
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
