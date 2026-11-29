import { ArrowUpRight } from 'lucide-react';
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
          <p className="max-w-xl pb-1 text-base leading-7 text-muted">
            Pour un premier site, une application ou une amélioration ciblée de votre solution existante.
          </p>
        </div>

        <div className="mt-12 divide-y divide-line border-y border-line">
          {SERVICES.map((service) => (
            <article key={service.id} className="group grid gap-3 py-6 transition-colors duration-300 hover:bg-page/60 sm:grid-cols-[minmax(12rem,0.8fr)_1.2fr_auto] sm:items-center sm:gap-8 sm:px-4">
              <h3 className="font-display text-lg font-semibold text-ink">{service.title}</h3>
              <div>
                <p className="text-sm leading-6 text-muted">{service.description}</p>
                <p className="mt-1 text-sm leading-6 text-ink">{service.value}</p>
              </div>
              <ArrowUpRight size={17} className="hidden text-muted transition-colors group-hover:text-accent sm:block" aria-hidden="true" />
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
