import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PERSONAL_INFO } from '../data';
import { ChevronLeft, ChevronRight, MessageSquare, Briefcase } from 'lucide-react';

interface HeroProps {
  onContactClick: () => void;
  onProjectsClick: () => void;
}

export default function Hero({ onContactClick, onProjectsClick }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      subtitle: "ÉTUDIANTE EN INFORMATIQUE DE GESTION",
      title: "Je m'appelle",
      highlight: PERSONAL_INFO.name,
      description: PERSONAL_INFO.bio,
      showButtons: false,
    },
    {
      subtitle: "CONCEPTRICE & DÉVELOPPEUSE",
      title: "Je suis également",
      highlight: "Développeuse Web",
      description: "Je crée des sites clairs, fonctionnels, interactifs et parfaitement adaptés à vos besoins et vos objectifs.",
      showButtons: true,
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen bg-[#0A0A0A] flex items-center pt-24 overflow-hidden border-[12px] border-[#151515]"
    >
      {/* Dynamic background element */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,#260b00_0%,transparent_50%)] opacity-35" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,#0f1026_0%,transparent_50%)] opacity-25" />

      {/* Grid subtle design accent */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 py-12">
        
        {/* Left Content Column */}
        <div className="lg:col-span-7 flex flex-col justify-center min-h-[420px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="space-y-6 text-left"
            >
              <div className="flex flex-col gap-1.5">
                <span className="text-[#FF4E00] font-mono text-xs uppercase tracking-widest font-semibold">
                  [ 0{currentSlide + 1} ] {slides[currentSlide].subtitle}
                </span>
                <span className="opacity-40 text-[10px] font-mono uppercase tracking-[0.25em]">
                  Bénin, Parakou
                </span>
              </div>

              <h1 className="text-5xl md:text-8xl font-display font-black leading-[0.85] tracking-tighter uppercase">
                {currentSlide === 0 ? (
                  <>
                    <span className="block text-[#F5F5F0]/40 text-xl font-mono lowercase tracking-normal mb-3">[ je m'appelle ]</span>
                    <span className="block text-[#F5F5F0]">Damienne</span>
                    <span className="block text-[#FF4E00] opacity-95">Tawan</span>
                  </>
                ) : (
                  <>
                    <span className="block text-[#F5F5F0]/40 text-xl font-mono lowercase tracking-normal mb-3">[ je suis ]</span>
                    <span className="block text-[#FF4E00] opacity-95">Développeuse</span>
                    <span className="block text-[#F5F5F0]">Web</span>
                  </>
                )}
              </h1>

              <p className="text-[#F5F5F0]/60 text-lg md:text-xl max-w-xl leading-relaxed font-serif italic pt-2">
                {slides[currentSlide].description}
              </p>

              <div className="pt-6 flex flex-wrap gap-4">
                {slides[currentSlide].showButtons ? (
                  <>
                    <button
                      onClick={onContactClick}
                      className="group flex items-center justify-center h-11 px-6 bg-[#FF4E00] hover:bg-[#e04200] text-white text-[10px] font-bold uppercase tracking-widest transition-all rounded-none cursor-pointer"
                    >
                      <MessageSquare size={14} className="mr-2 transition-transform group-hover:scale-110" />
                      ME CONTACTER
                    </button>
                    <button
                      onClick={onProjectsClick}
                      className="group flex items-center justify-center h-11 px-6 bg-transparent border border-white/20 hover:border-[#FF4E00] text-[#F5F5F0] hover:text-[#FF4E00] text-[10px] font-bold uppercase tracking-widest transition-all rounded-none cursor-pointer"
                    >
                      <Briefcase size={14} className="mr-2 transition-transform group-hover:translate-x-0.5" />
                      MES PROJETS
                    </button>
                  </>
                ) : (
                  <button
                    onClick={onContactClick}
                    className="group flex items-center justify-center h-11 px-6 bg-[#F5F5F0] hover:bg-white text-black text-[10px] font-bold uppercase tracking-widest transition-all rounded-none cursor-pointer shadow-md"
                  >
                    <MessageSquare size={14} className="mr-2 transition-transform group-hover:scale-110" />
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
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Ambient vermilion glow behind image */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#FF4E00]/15 to-transparent blur-3xl rounded-full scale-110" />
            
            {/* Image frame - sharp editorial borders */}
            <div className="relative border border-white/10 p-2.5 bg-[#151515] max-w-[340px] md:max-w-[380px]">
              <div className="relative overflow-hidden aspect-[1/1] bg-[#0A0A0A] border border-white/5">
                <img
                  src={PERSONAL_INFO.profileImage}
                  alt={PERSONAL_INFO.name}
                  className="w-full h-full object-cover grayscale opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              {/* Decorative border highlights */}
              <div className="absolute -top-1 -left-1 w-6 h-6 border-t border-l border-[#FF4E00]" />
              <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b border-r border-[#FF4E00]" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Slide Navigation Arrows */}
      <div className="absolute bottom-12 left-6 md:left-12 flex gap-3 z-20">
        <button
          onClick={handlePrev}
          className="p-3 border border-white/10 text-[#F5F5F0] hover:text-[#FF4E00] hover:border-[#FF4E00] bg-black/40 hover:bg-[#151515] transition-all cursor-pointer"
          aria-label="Slide précédente"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={handleNext}
          className="p-3 border border-white/10 text-[#F5F5F0] hover:text-[#FF4E00] hover:border-[#FF4E00] bg-black/40 hover:bg-[#151515] transition-all cursor-pointer"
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
              currentSlide === idx ? 'w-8 bg-[#FF4E00]' : 'w-2 bg-white/20 hover:bg-white/40'
            }`}
            aria-label={`Aller à la slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
