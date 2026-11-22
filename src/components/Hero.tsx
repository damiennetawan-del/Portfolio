import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { PERSONAL_INFO } from '../data';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroProps {
  onContactClick: () => void;
  onProjectsClick: () => void;
}

export default function Hero({ onContactClick, onProjectsClick }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const slides = [
    {
      subtitle: "ÉTUDIANTE EN INFORMATIQUE DE GESTION",
      title: "Je m'appelle",
      highlight: PERSONAL_INFO.name,
      description: PERSONAL_INFO.bio,
      showButtons: false,
    },
    {
      subtitle: "CONCEPTRICE ET DÉVELOPPEUSE",
      title: "Je suis également",
      highlight: "Développeuse Web",
      description: "Je crée des sites clairs, fonctionnels, interactifs et parfaitement adaptés à vos besoins et vos objectifs.",
      showButtons: true,
    }
  ];

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <section
      id="home"
      className="relative min-h-[90vh] bg-[#171412] flex items-center pt-24 overflow-hidden border-b border-white/10"
    >
      {/* Dynamic background element */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,#49372f_0%,transparent_52%)] opacity-20" />

      {/* Grid subtle design accent */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 py-12">
        
        {/* Left Content Column */}
        <div className="lg:col-span-7 flex flex-col justify-center min-h-[420px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={shouldReduceMotion ? false : { opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, x: 20 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6 text-left"
            >
              <div className="flex flex-col gap-1.5">
                <span className="text-gold-400 font-mono text-xs uppercase tracking-widest font-semibold">
                     {slides[currentSlide].subtitle}
                </span>
               
              </div>

              <h1 className="text-5xl md:text-7xl xl:text-8xl font-display font-bold leading-[0.98] tracking-tight uppercase">
                {currentSlide === 0 ? (
                  <>
                    <span className="block text-[#F3EEE9]/50 text-xl font-mono lowercase tracking-normal mb-3"> je m'appelle </span>
                    <span className="block text-[#F3EEE9]">Damienne</span>
                    <span className="block text-gold-400">Tawan</span>
                  </>
                ) : (
                  <>
                    <span className="block text-[#F3EEE9]/50 text-xl font-mono lowercase tracking-normal mb-3"> je suis </span>
                    <span className="block text-gold-400">Développeuse</span>
                    <span className="block text-[#F3EEE9]">Web</span>
                  </>
                )}
              </h1>

              <p className="text-[#F3EEE9]/70 text-base md:text-lg max-w-xl leading-relaxed pt-2">
                {slides[currentSlide].description}
              </p>

              <div className="pt-6 flex flex-wrap gap-4">
                {slides[currentSlide].showButtons ? (
                  <>
                    <button
                      onClick={onContactClick}
                      className="group flex items-center justify-center min-h-11 px-6 bg-gold-600 hover:bg-gold-500 text-white text-xs font-semibold uppercase tracking-widest transition-colors rounded-lg cursor-pointer"
                    >
                      ME CONTACTER
                    </button>
                    <button
                      onClick={onProjectsClick}
                      className="group flex items-center justify-center min-h-11 px-6 bg-transparent border border-white/20 hover:border-gold-400 text-[#F3EEE9] hover:text-gold-300 text-xs font-semibold uppercase tracking-widest transition-colors rounded-lg cursor-pointer"
                    >
                      MES PROJETS
                    </button>
                  </>
                ) : (
                  <button
                    onClick={onContactClick}
                    className="group flex items-center justify-center min-h-11 px-6 bg-[#F3EEE9] hover:bg-white text-[#211B18] text-xs font-semibold uppercase tracking-widest transition-colors rounded-lg cursor-pointer"
                  >
                    ME RECRUTER
                  </button>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Right Image Column */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.7, delay: shouldReduceMotion ? 0 : 0.12 }}
            className="relative w-full max-w-[340px] md:max-w-[380px]"
          >
            {/* Ambient vermilion glow behind image */}
            <div className="absolute inset-0 bg-gradient-to-t from-gold-500/15 to-transparent blur-3xl rounded-full scale-110" />
            
            {/* Image frame - sharp editorial borders */}
            <div className="relative border border-white/10 p-2.5 bg-[#211B18] rounded-xl shadow-2xl">
              <div className="relative overflow-hidden aspect-[4/5] bg-[#171412] rounded-lg">
                <img
                  src={PERSONAL_INFO.profileImage}
                  alt={`Portrait de ${PERSONAL_INFO.name}`}
                  className="w-full h-full object-cover"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
              
              {/* Decorative border highlights */}
              <div className="absolute -top-1 -left-1 w-6 h-6 border-t border-l border-gold-400" />
              <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b border-r border-gold-400" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Slide Navigation Arrows */}
      <div className="absolute bottom-12 left-6 md:left-12 flex gap-3 z-20">
        <button
          onClick={handlePrev}
          className="p-3 border border-white/10 text-[#F3EEE9] hover:text-gold-300 hover:border-gold-400 bg-[#211B18]/70 hover:bg-[#211B18] transition-colors rounded-lg cursor-pointer"
          aria-label="Slide précédente"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={handleNext}
          className="p-3 border border-white/10 text-[#F3EEE9] hover:text-gold-300 hover:border-gold-400 bg-[#211B18]/70 hover:bg-[#211B18] transition-colors rounded-lg cursor-pointer"
          aria-label="Slide suivante"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      {/* Slide indicators (bullets) */}
      <div className="absolute bottom-16 right-6 md:right-12 flex gap-2 z-20">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`h-1.5 transition-all cursor-pointer ${
              currentSlide === idx ? 'w-8 bg-gold-400' : 'w-2 bg-white/20 hover:bg-white/40'
            }`}
            aria-label={`Aller à la slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
