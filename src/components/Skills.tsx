import { SKILLS } from '../data';

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-[#0A0A0A] relative overflow-hidden border-b border-white/10">
      {/* Background section text */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 text-9xl md:text-[14rem] font-display font-black text-white/[0.012] select-none pointer-events-none tracking-widest uppercase">
        Skills
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono text-gold-500 uppercase tracking-widest block mb-2">[ expertise ]</span>
          <h2 className="text-3xl md:text-5xl font-display font-black text-[#F5F5F0] uppercase tracking-tighter">
            Mes <span className="text-gold-500">Compétences</span>
          </h2>
          <div className="h-[2px] w-12 bg-gold-500 mx-auto mt-4" />
        </div>

        {/* Skills bars grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 bg-[#151515] border border-white/5 p-8 md:p-12 rounded-none">
          {SKILLS.map((skill, index) => (
            <div key={index} className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-white uppercase tracking-wider font-sans">
                  {skill.name}
                </span>
                <span className="text-[10px] font-mono font-bold text-gold-500 bg-gold-500/10 px-2.5 py-0.5 border border-gold-500/20 rounded-none">
                  {skill.level}%
                </span>
              </div>
              
              {/* Progress bar container */}
              <div className="h-[6px] bg-[#0A0A0A] rounded-none overflow-hidden border border-white/5">
                {/* Progress bar fill - flat high-contrast accent */}
                <div
                  className="h-full bg-gold-500 rounded-none transition-all duration-1000 ease-out"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Supporting taglines underneath */}
        <div className="mt-12 text-center text-[10px] text-gray-500 font-mono flex flex-wrap justify-center gap-x-6 gap-y-2 uppercase tracking-widest">
          <span>⚡ APPRENTISSAGE CONTINU</span>
          <span className="text-white/10">•</span>
          <span>📐 CONCEPTION MODULAIRE</span>
          <span className="text-white/10">•</span>
          <span>💻 CODE PROPRE & SÉCURISÉ</span>
        </div>

      </div>
    </section>
  );
}
