import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, HeartHandshake, X } from 'lucide-react';
import { PROJECTS } from '../data';
import { Project } from '../types';
import Reveal from './Reveal';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!selectedProject) return;

    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
        return;
      }

      if (event.key === 'Tab') {
        const focusableElements = document.querySelectorAll<HTMLElement>(
          '[role="dialog"] a[href], [role="dialog"] button:not([disabled])'
        );
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        if (event.shiftKey && document.activeElement === firstElement) {
          event.preventDefault();
          lastElement?.focus();
        } else if (!event.shiftKey && document.activeElement === lastElement) {
          event.preventDefault();
          firstElement?.focus();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus();
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="scroll-mt-24 border-b border-line bg-surface py-20 sm:py-28">
      <Reveal className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-end">
          <div>
            <p className="section-kicker">Projets</p>
            <h2 className="section-title mt-4 max-w-sm">Des idées mises à l’épreuve.</h2>
          </div>
          <p className="max-w-xl pb-1 text-base leading-7 text-muted">
            Des projets web et une idée née d’un hackathon.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <article key={project.id} className="interactive-card group overflow-hidden rounded-2xl border border-line bg-page hover:border-accent/40">
              <div className="relative aspect-[16/9] overflow-hidden bg-accent-soft">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`Aperçu du projet ${project.title}`}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-3 text-accent">
                    <HeartHandshake size={42} strokeWidth={1.2} aria-hidden="true" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em]">Numérique solidaire</span>
                  </div>
                )}
                <span className="absolute left-5 top-5 rounded-full bg-page/90 px-3 py-1.5 text-[11px] font-semibold text-accent backdrop-blur">
                  {project.category}
                </span>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-start justify-between gap-5">
                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-tight text-ink">{project.title}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="interactive-control inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border border-line px-4 text-xs font-semibold text-ink hover:border-accent hover:text-accent"
                    aria-label={`Détails du projet ${project.title}`}
                  >
                    Détails <ArrowDownRight size={14} aria-hidden="true" />
                  </button>
                </div>
                <p className="mt-4 max-w-xl text-sm leading-6 text-muted">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
                  {project.tech.map((technology) => (
                    <span key={technology} className="rounded-full bg-surface px-3 py-1 text-[11px] text-muted">
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Reveal>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-ink/50 p-4 backdrop-blur-sm sm:p-6"
            initial={shouldReduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSelectedProject(null);
            }}
          >
            <motion.article
              role="dialog"
              aria-modal="true"
              aria-labelledby="selected-project-title"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: 8 }}
              className="my-auto max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-page shadow-2xl"
            >
              <div className="flex items-start justify-between gap-5 border-b border-line px-6 py-5 sm:px-8">
                <div>
                  <p className="section-kicker">{selectedProject.category}</p>
                  <h3 id="selected-project-title" className="mt-2 font-display text-2xl font-semibold text-ink">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Fermer les détails du projet"
                  className="rounded-full border border-line p-2 text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <div className="space-y-6 px-6 py-6 sm:px-8">
                <p className="text-sm leading-6 text-muted">{selectedProject.description}</p>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-accent">Contexte / besoin</h4>
                    <p className="mt-2 text-sm leading-6 text-ink">{selectedProject.problem}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-accent">Solution</h4>
                    <p className="mt-2 text-sm leading-6 text-ink">{selectedProject.solution}</p>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-accent">Réalisations</h4>
                    <ul className="mt-2 space-y-2 text-sm leading-6 text-ink">
                      {selectedProject.features.map((feature) => <li key={feature}>— {feature}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-accent">Mon rôle</h4>
                    <p className="mt-2 text-sm leading-6 text-ink">{selectedProject.role}</p>
                  </div>
                </div>

                {selectedProject.nextSteps && (
                  <div className="rounded-xl bg-accent-soft p-4">
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-accent">Perspectives</h4>
                    <p className="mt-2 text-sm leading-6 text-ink">{selectedProject.nextSteps}</p>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((technology) => (
                      <span key={technology} className="rounded-full border border-line px-3 py-1 text-[11px] text-muted">
                        {technology}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-4">
                    {selectedProject.sourceUrl && (
                      <a href={selectedProject.sourceUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:text-accent-strong">
                        Code source <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                    {selectedProject.demoUrl && (
                      <a href={selectedProject.demoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:text-accent-strong">
                        Démonstration <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
