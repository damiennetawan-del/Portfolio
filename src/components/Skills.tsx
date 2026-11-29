import { SKILLS } from '../data';
import Reveal from './Reveal';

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
          <p className="max-w-xl pb-1 text-base leading-7 text-muted">
            Un socle principal en Python, Django et WordPress, complété par des technologies frontend et backend.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-accent">Spécialités principales</h3>
            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              {specialties.map((skill) => (
                <article key={skill.name} className="interactive-card rounded-2xl bg-accent px-5 py-5 text-white">
                  <h4 className="font-display text-lg font-semibold">{skill.name}</h4>
                  <p className="mt-2 text-sm leading-5 text-white/80">{skill.description}</p>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-muted">Autres technologies</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {additionalSkills.map((skill) => (
                <article key={skill.name} className="interactive-card rounded-2xl border border-line bg-surface p-5">
                  <h4 className="font-display text-base font-semibold text-ink">{skill.name}</h4>
                  <p className="mt-2 text-sm leading-5 text-muted">{skill.description}</p>
                </article>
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
