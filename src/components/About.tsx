import { PERSONAL_INFO } from '../data';
import { FileText } from 'lucide-react';

export default function About() {
  const personalDetails = [
    { label: 'Nom', value: PERSONAL_INFO.name },
    { label: 'Née le', value: PERSONAL_INFO.birthDate },
    { label: 'Adresse', value: PERSONAL_INFO.address },
    { label: 'WhatsApp', value: PERSONAL_INFO.whatsapp, isLink: true, url: `https://wa.me/${PERSONAL_INFO.whatsapp.replace('+', '')}` },
    { label: 'E-mail', value: PERSONAL_INFO.email, isLink: true, url: `mailto:${PERSONAL_INFO.email}` },
    { label: 'Numéro d\'appel', value: PERSONAL_INFO.phone },
  ];

  return (
    <section id="about" className="py-24 bg-[#171412] relative overflow-hidden border-b border-white/10">
      {/* Big background section label */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 text-9xl md:text-[14rem] font-display font-black text-white/[0.012] select-none pointer-events-none tracking-widest uppercase">
        About
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono text-gold-500 uppercase tracking-widest block mb-2">Qui suis-je</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold text-[#F3EEE9] uppercase tracking-tight">
            Informations <span className="text-gold-500">Personnelles</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left portrait block */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative max-w-[320px] md:max-w-[380px] w-full">
              {/* Vermilion glow behind */}
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-gold-500/20 to-transparent rounded-2xl blur opacity-45" />
              
              {/* Image Frame */}
              <div className="relative border border-white/10 bg-[#211B18] p-2 rounded-xl shadow-2xl">
                <div className="overflow-hidden aspect-[4/5] bg-[#171412] border border-white/5 rounded-lg">
                  <img
                    src={PERSONAL_INFO.profileImage}
                    alt={`Portrait de ${PERSONAL_INFO.name}`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right info grid and bio */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xl font-display font-semibold text-[#F3EEE9] uppercase tracking-wider">
              Biographie
            </h3>
            
            <p className="text-[#F3EEE9]/70 text-base md:text-lg leading-relaxed">
              {PERSONAL_INFO.bio}
            </p>

            {/* Grid details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              {personalDetails.map((detail, index) => {
                return (
                  <div key={index} className="flex items-start gap-4 bg-[#211B18] border border-white/5 p-4 rounded-lg">
                    <div>
                      <span className="text-[10px] text-gray-500 block uppercase tracking-wider font-mono">
                        {detail.label}
                      </span>
                      {'isLink' in detail && detail.isLink ? (
                        <a
                          href={detail.url}
                          target={detail.url.startsWith('https://') ? '_blank' : undefined}
                          rel={detail.url.startsWith('https://') ? 'noreferrer' : undefined}
                          className="text-white hover:text-gold-400 transition-colors font-medium text-sm break-all font-mono"
                        >
                          {detail.value}
                        </a>
                      ) : (
                        <span className="text-white font-medium text-sm font-sans">
                          {detail.value}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick stats banner */}
            <div className="pt-6 flex flex-wrap items-center justify-between gap-6 border-t border-white/10">
              <div className="flex items-baseline gap-2">
                <span className="text-4xl md:text-5xl font-display font-bold text-gold-400">
                  {PERSONAL_INFO.completedProjects}
                </span>
                <span className="text-xs text-gray-400 uppercase tracking-widest font-bold font-mono">
                  Projets Complétés
                </span>
              </div>
              <div className="flex items-center gap-2 bg-[#211B18] border border-white/5 px-4 py-2 rounded-lg">
                <span className="text-xs text-gray-300 font-bold uppercase tracking-widest font-mono">
                  Disponible pour projets
                </span>
              </div>
            </div>

            <a
              href={PERSONAL_INFO.cvUrl}
              download
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-gold-500/50 px-5 text-sm font-semibold text-gold-300 transition-colors hover:bg-gold-500/10"
            >
              <FileText size={16} aria-hidden="true" />
              Télécharger mon CV
            </a>

          </div>

        </div>

      </div>

      
    </section>
  );
}
