import { RESUME_ITEMS } from '../data';
export default function Resume() {
  const educationItems = RESUME_ITEMS.filter(item => item.category === 'education');
  const experienceItems = RESUME_ITEMS.filter(item => item.category === 'experience');

  return (
    <section id="resume" className="py-24 bg-[#171412] relative overflow-hidden border-b border-white/10">
      {/* Background section text */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 text-9xl md:text-[14rem] font-display font-black text-white/[0.012] select-none pointer-events-none tracking-widest uppercase">
        Resume
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-[#F3EEE9] uppercase tracking-tight">
            Résumé de <span className="text-gold-500">mon parcours</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Left Column: Education */}
          <div className="space-y-8">
            <div className="flex items-center gap-4 border-b border-white/10 pb-4">
              <h3 className="text-lg font-display font-semibold text-[#F3EEE9] uppercase tracking-wider">
                Éducation et Études
              </h3>
            </div>

            <div className="relative border-l border-white/10 pl-6 ml-4 space-y-12">
              {educationItems.map((item) => (
                <div key={item.id} className="relative group">
                  {/* Timeline bullet square */}
                  <div className="absolute -left-[31px] top-1.5 w-3 h-3 bg-black border border-gold-500 group-hover:bg-gold-500 transition-all duration-300" />
                  
                  {/* Year Tag */}
                  <div className="inline-flex items-center gap-1.5 bg-gold-500/10 text-gold-300 font-mono text-[10px] font-semibold px-3 py-1 rounded-md border border-gold-500/20 mb-3 uppercase tracking-wider">
                    {item.year}
                  </div>

                  <h4 className="text-base font-bold text-white group-hover:text-gold-400 transition-colors uppercase tracking-tight">
                    {item.title}
                  </h4>
                  
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 mb-3 text-xs text-gray-500 font-medium">
                    <span className="text-gold-500 font-bold uppercase font-mono tracking-wider text-[11px]">{item.subtitle}</span>
                    <span className="hidden sm:inline text-white/10">•</span>
                    <span className="flex items-center gap-1 text-gray-400">
                      {item.location}
                    </span>
                  </div>

                  <p className="text-[#F3EEE9]/70 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Training / Experience */}
          <div className="space-y-8">
            <div className="flex items-center gap-4 border-b border-white/10 pb-4">
              <h3 className="text-lg font-display font-semibold text-[#F3EEE9] uppercase tracking-wider">
                Formations et expériences
              </h3>
            </div>

            <div className="space-y-5">
              {experienceItems.map((item) => (
                <article
                  key={item.id}
                  className="group rounded-xl border border-white/10 border-l-2 border-l-gold-500/70 bg-[#211B18] p-5 md:p-6 transition-colors hover:border-gold-500/40 hover:border-l-gold-400"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <h4 className="text-base font-bold uppercase leading-snug tracking-tight text-white transition-colors group-hover:text-gold-300">
                      {item.title}
                    </h4>
                    <span className="inline-flex w-fit shrink-0 items-center rounded-md border border-gold-500/20 bg-gold-500/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-gold-300">
                      {item.year}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-gold-400">
                      {item.subtitle}
                    </span>
                    <span aria-hidden="true" className="text-white/20">•</span>
                    <span className="text-gray-300">{item.location}</span>
                  </div>

                  <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-relaxed text-[#F3EEE9]/70">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
