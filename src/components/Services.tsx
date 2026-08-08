import { SERVICES } from '../data';
import * as LucideIcons from 'lucide-react';

export default function Services() {
  return (
    <section id="services" className="py-24 bg-[#0A0A0A] relative overflow-hidden border-b border-white/10">
      {/* Background section text */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 text-9xl md:text-[14rem] font-display font-black text-white/[0.012] select-none pointer-events-none tracking-widest uppercase">
        Services
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-black text-[#F5F5F0] uppercase tracking-tighter">
            Mes <span className="text-gold-500">Services</span>
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => {
            // Dynamically lookup the Lucide icon from string
            // Cast to any to safely extract standard icons or fallback to Globe
           // const IconComponent = (LucideIcons as any)[service.iconName] || LucideIcons.Globe;

            return (
              <div
                key={service.id}
                className="group relative bg-[#151515] hover:bg-[#1c1c1c] border border-white/5 hover:border-gold-500 p-8 rounded-none transition-all duration-300"
              >
                {/* Service Icon inside a gorgeous container */}
                <h3 className="text-lg font-display font-black uppercase text-white mb-4 group-hover:text-gold-500 transition-colors tracking-wide">
                  {service.title}
                </h3>

                <p className="text-[#F5F5F0]/60 text-sm leading-relaxed group-hover:text-white/80 transition-colors font-serif italic">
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
