import { SERVICES } from '../data';
import Reveal from './Reveal';

export default function Services() {
  return (
    <section id="services" className="scroll-mt-24 border-b border-line bg-surface py-20 sm:py-28">
      <Reveal className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-end">
          <div>
            <p className="section-kicker">Services</p>
            <h2 className="section-title mt-4 max-w-sm">Créer, développer, faire évoluer.</h2>
          </div>
          <p className="max-w-xl pb-1 text-base leading-7 text-copy">
            Pour un premier site, une application ou une amélioration ciblée de votre solution existante.
          </p>
        </div>

        <div className="mt-14 border-t border-line">
          {SERVICES.map((service, index) => (
            <article key={service.id} className="grid gap-x-5 gap-y-2 border-b border-line py-6 sm:grid-cols-[3.5rem_minmax(12rem,0.8fr)_1.2fr] sm:items-start sm:gap-8 sm:py-7">
              <span className="font-mono text-xs font-medium text-accent" aria-hidden="true">0{index + 1}</span>
              <h3 className="font-display text-lg font-semibold tracking-tight text-ink sm:text-xl">{service.title}</h3>
              <div className="sm:col-start-3">
                <p className="text-sm leading-6 text-copy">{service.description}</p>
                <p className="mt-2 border-l border-accent/30 pl-3 text-sm leading-6 text-copy">{service.value}</p>
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
