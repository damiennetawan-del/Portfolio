import { SERVICES } from '../data';
import Reveal from './Reveal';

export default function Services() {
  return (
    <section id="services" className="section-sage scroll-mt-24 border-b border-line py-20 sm:py-28">
      <Reveal className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-end">
          <div>
            <p className="section-kicker">Services</p>
            <h2 className="section-title mt-4 max-w-sm">Créer, développer, <span className="text-accent">faire évoluer.</span></h2>
          </div>
          <p className="max-w-xl pb-1 text-base leading-7 text-copy">
            Pour un premier site, une application ou une amélioration ciblée de votre solution existante.
          </p>
        </div>

        <div className="mt-12 border-t border-line sm:mt-16">
          {SERVICES.map((service) => (
            <article key={service.id} className="grid gap-x-8 gap-y-3 border-b border-line py-7 sm:grid-cols-[minmax(12rem,0.8fr)_1.2fr] sm:items-start sm:py-8">
              <h3 className="font-display text-lg font-semibold tracking-[-0.035em] text-ink sm:text-xl">{service.title}</h3>
              <div className="sm:col-start-2">
                <p className="max-w-[64ch] text-sm leading-7 text-copy">{service.description}</p>
                <p className="mt-3 max-w-[64ch] border-l border-accent/30 pl-4 text-sm leading-7 text-muted">{service.value}</p>
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
