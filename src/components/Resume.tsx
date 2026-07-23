import { RESUME_ITEMS } from '../data';
import { GraduationCap, Briefcase, Calendar, MapPin } from 'lucide-react';

export default function Resume() {
  const educationItems = RESUME_ITEMS.filter(item => item.category === 'education');
  const experienceItems = RESUME_ITEMS.filter(item => item.category === 'experience');

  return (
    <section id="resume" className="py-24 bg-[#0A0A0A] relative overflow-hidden border-b border-white/10">
      {/* Background section text */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 text-9xl md:text-[14rem] font-display font-black text-white/[0.012] select-none pointer-events-none tracking-widest uppercase">
        Resume
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-20">
          <span className="text-xs font-mono text-gold-500 uppercase tracking-widest block mb-2">[ timeline ]</span>
          <h2 className="text-3xl md:text-5xl font-display font-black text-[#F5F5F0] uppercase tracking-tighter">
            Résumé de <span className="text-gold-500">mon parcours</span>
          </h2>
          <div className="h-[2px] w-12 bg-gold-500 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Left Column: Education */}
          <div className="space-y-8">
            <div className="flex items-center gap-4 border-b border-white/10 pb-4">
              <div className="p-2.5 bg-gold-500/10 text-gold-500 rounded-none">
                <GraduationCap size={20} />
              </div>
              <h3 className="text-lg font-display font-black text-[#F5F5F0] uppercase tracking-wider">
                Éducation & Études
              </h3>
            </div>

            <div className="relative border-l border-white/10 pl-6 ml-4 space-y-12">
              {educationItems.map((item) => (
                <div key={item.id} className="relative group">
                  {/* Timeline bullet square */}
                  <div className="absolute -left-[31px] top-1.5 w-3 h-3 bg-black border border-gold-500 group-hover:bg-gold-500 transition-all duration-300" />
                  
                  {/* Year Tag */}
                  <div className="inline-flex items-center gap-1.5 bg-gold-500/10 text-gold-500 font-mono text-[10px] font-bold px-3 py-1 rounded-none border border-gold-500/20 mb-3 uppercase tracking-wider">
                    <Calendar size={10} />
                    {item.year}
                  </div>

                  <h4 className="text-base font-bold text-white group-hover:text-gold-400 transition-colors uppercase tracking-tight">
                    {item.title}
                  </h4>
                  
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 mb-3 text-xs text-gray-500 font-medium">
                    <span className="text-gold-500 font-bold uppercase font-mono tracking-wider text-[11px]">{item.subtitle}</span>
                    <span className="hidden sm:inline text-white/10">•</span>
                    <span className="flex items-center gap-1 text-gray-400">
                      <MapPin size={11} />
                      {item.location}
                    </span>
                  </div>

                  <p className="text-[#F5F5F0]/60 text-sm leading-relaxed font-serif italic">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Training / Experience */}
          <div className="space-y-8">
            <div className="flex items-center gap-4 border-b border-white/10 pb-4">
              <div className="p-2.5 bg-gold-500/10 text-gold-500 rounded-none">
                <Briefcase size={20} />
              </div>
              <h3 className="text-lg font-display font-black text-[#F5F5F0] uppercase tracking-wider">
                Formations & Expériences
              </h3>
            </div>

            <div className="relative border-l border-white/10 pl-6 ml-4 space-y-12">
              {experienceItems.map((item) => (
                <div key={item.id} className="relative group">
                  {/* Timeline bullet square */}
                  <div className="absolute -left-[31px] top-1.5 w-3 h-3 bg-black border border-gold-500 group-hover:bg-gold-500 transition-all duration-300" />
                  
                  {/* Year Tag */}
                  <div className="inline-flex items-center gap-1.5 bg-gold-500/10 text-gold-500 font-mono text-[10px] font-bold px-3 py-1 rounded-none border border-gold-500/20 mb-3 uppercase tracking-wider">
                    <Calendar size={10} />
                    {item.year}
                  </div>

                  <h4 className="text-base font-bold text-white group-hover:text-gold-400 transition-colors uppercase tracking-tight">
                    {item.title}
                  </h4>
                  
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 mb-3 text-xs text-gray-500 font-medium">
                    <span className="text-gold-500 font-bold uppercase font-mono tracking-wider text-[11px]">{item.subtitle}</span>
                    <span className="hidden sm:inline text-white/10">•</span>
                    <span className="flex items-center gap-1 text-gray-400">
                      <MapPin size={11} />
                      {item.location}
                    </span>
                  </div>

                  <p className="text-[#F5F5F0]/60 text-sm leading-relaxed font-serif italic">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
