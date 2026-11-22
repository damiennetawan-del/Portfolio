import { SKILLS } from '../data';

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-[#171412] relative overflow-hidden border-b border-white/10">
      {/* Background section text */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 text-9xl md:text-[14rem] font-display font-black text-white/[0.012] select-none pointer-events-none tracking-widest uppercase">
        Skills
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-[#F3EEE9] uppercase tracking-tight">
            Mes <span className="text-gold-500">Compétences</span>
          </h2>
        </div>

        {/* Skills bars grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 bg-[#211B18] border border-white/10 p-6 md:p-10 rounded-xl">
          {SKILLS.map((skill, index) => (
            <div key={index} className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-white uppercase tracking-wider font-sans">
                  {skill.name}
                </span>
                <span className="text-[10px] font-mono font-semibold text-gold-300 bg-gold-500/10 px-2.5 py-0.5 border border-gold-500/20 rounded-md">
                  {skill.level}%
                </span>
              </div>
              
              {/* Progress bar container */}
              <div
                className="h-2 bg-[#171412] rounded-full overflow-hidden border border-white/5"
                role="progressbar"
                aria-label={`Niveau de compétence en ${skill.name}`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={skill.level}
              >
                {/* Progress bar fill - flat high-contrast accent */}
                <div
                  className="h-full bg-gold-500 rounded-full transition-all duration-700 ease-out"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}
