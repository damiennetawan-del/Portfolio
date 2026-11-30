import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowDownRight, ArrowLeft, ArrowRight, FileDown } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

interface HeroProps {
  onContactClick: () => void;
  onProjectsClick: () => void;
}

const slides = [
  {
    eyebrow: 'Python/Django & WordPress Developer · Parakou, Bénin',
    title: 'Python, Django & WordPress',
    description: PERSONAL_INFO.shortBio
  },
  {
    eyebrow: 'IUT de Parakou · Bénin',
    title: 'Étudiante en informatique de gestion',
    description: 'Formation qui accompagne mon apprentissage du développement web et du backend. Elle me prépare au métier d\'analyste-programmeur, capable d\'analyser les besoins, de concevoir et de développer des solutions informatiques adaptées. '
  }
];

export default function Hero({ onContactClick, onProjectsClick }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const slide = slides[currentSlide];

  const showSlide = (index: number) => {
    setCurrentSlide((index + slides.length) % slides.length);
  };

  return (
    <section id="home" className="relative isolate flex min-h-[min(900px,100svh)] scroll-mt-24 items-center overflow-hidden border-b border-line pt-24">
      <div className="pointer-events-none absolute right-[-17rem] top-[8%] -z-10 hidden aspect-square w-[44rem] rounded-full border border-accent/10 lg:block" aria-hidden="true" />
      <div className="pointer-events-none absolute right-[-7rem] top-[23%] -z-10 hidden aspect-square w-[29rem] rounded-full border border-warm/20 lg:block" aria-hidden="true" />
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 py-12 sm:px-8 md:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-12">
        <div className="order-1 lg:order-1">
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-9 bg-accent" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">{slide.eyebrow}</span>
          </div>

          <div className="min-h-[15.5rem] sm:min-h-[17rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={currentSlide}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: shouldReduceMotion ? 0 : 0.35 }}
              >
                <h1
                  aria-label={slide.title}
                  className="max-w-3xl font-display text-[clamp(2.9rem,7.2vw,6.1rem)] font-semibold leading-[0.96] tracking-[-0.06em] text-ink"
                >
                  {slide.title.split(' ').map((word, index) => (
                    <motion.span
                      key={`${currentSlide}-${word}-${index}`}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.48,
                        delay: shouldReduceMotion ? 0 : 0.08 + index * 0.055,
                        ease: [0.22, 1, 0.36, 1]
                      }}
                      aria-hidden="true"
                      className="mr-[0.22em] inline-block last:mr-0"
                    >
                      {word}
                    </motion.span>
                  ))}
                  {currentSlide === 0 && <span aria-hidden="true" className="text-accent">.</span>}
                </h1>
                <p className="mt-6 max-w-xl text-base leading-7 text-copy sm:text-lg sm:leading-8">
                  {slide.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onProjectsClick}
              className="interactive-control inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-white hover:bg-accent-strong"
            >
              Voir les projets <ArrowDownRight size={16} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onContactClick}
              className="interactive-control inline-flex min-h-12 items-center rounded-full border border-line bg-surface px-6 text-sm font-semibold text-ink hover:border-accent hover:text-accent"
            >
              Me contacter
            </button>
            <a
              href={PERSONAL_INFO.cvUrl}
              download
              className="interactive-control inline-flex min-h-12 items-center gap-2 rounded-full px-3 text-sm font-medium text-muted hover:text-accent"
            >
              <FileDown size={16} aria-hidden="true" /> CV
            </a>
          </div>

          <div className="mt-10 flex items-center gap-4">
            <span className="font-mono text-xs text-muted" aria-live="polite">
              0{currentSlide + 1} <span className="text-line">/</span> 0{slides.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => showSlide(currentSlide - 1)}
                aria-label="Présentation précédente"
                className="interactive-control rounded-full border border-line p-2 text-muted hover:border-accent hover:text-accent"
              >
                <ArrowLeft size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => showSlide(currentSlide + 1)}
                aria-label="Présentation suivante"
                className="interactive-control rounded-full border border-line p-2 text-muted hover:border-accent hover:text-accent"
              >
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="group order-2 mx-auto w-full max-w-[360px] sm:max-w-[410px] lg:order-2 lg:max-w-[450px]">
          <div className="relative">
            <div className="absolute -bottom-3 -left-3 h-full w-full rounded-[11rem_11rem_1.5rem_1.5rem] border border-warm/40" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[11rem_11rem_1.5rem_1.5rem] bg-surface-strong">
              <img
                src={PERSONAL_INFO.profileImage}
                alt={`Portrait de ${PERSONAL_INFO.name}`}
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.015]"
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
