import { SERVICES } from '../data';

export default function Services() {
  return (
    <section id="services" className="py-24 bg-[#171412] relative overflow-hidden border-b border-white/10">
      {/* Background section text */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 text-9xl md:text-[14rem] font-display font-black text-white/[0.012] select-none pointer-events-none tracking-widest uppercase">
        Services
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-[#F3EEE9] uppercase tracking-tight">
            Mes <span className="text-gold-500">Services</span>
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm md:text-base leading-relaxed text-[#F3EEE9]/70">
            Je reste ouverte aux opportunités professionnelles, aux collaborations.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => {
            return (
              <div
                key={service.id}
                className="group relative bg-[#211B18] hover:bg-[#28211e] border border-white/10 hover:border-gold-500/60 p-7 md:p-8 rounded-xl transition-colors duration-300"
              >
                {/* Service Icon inside a gorgeous container */}
                <h3 className="text-lg font-display font-semibold uppercase text-white mb-4 group-hover:text-gold-300 transition-colors tracking-wide">
                  {service.title}
                </h3>

                <p className="text-[#F3EEE9]/70 text-sm leading-relaxed group-hover:text-white/90 transition-colors">
                  {service.description}
                </p>

                {/* Card Corner accent decoration */}
                
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
