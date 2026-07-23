import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PROJECTS } from '../data';
import { Project } from '../types';
import { Eye, ExternalLink, Calendar, User, Code, X, ChevronRight } from 'lucide-react';

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 bg-[#0A0A0A] relative overflow-hidden border-b border-white/10">
      {/* Background section text */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 text-9xl md:text-[14rem] font-display font-black text-white/[0.012] select-none pointer-events-none tracking-widest uppercase">
        Projets
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono text-gold-500 uppercase tracking-widest block mb-2">[ portfolio ]</span>
          <h2 className="text-3xl md:text-5xl font-display font-black text-[#F5F5F0] uppercase tracking-tighter">
            Mes <span className="text-gold-500">Projets</span>
          </h2>
          <div className="h-[2px] w-12 bg-gold-500 mx-auto mt-4" />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {PROJECTS.map((project) => (
            <div
              key={project.id}
              className="group relative bg-[#151515] rounded-none overflow-hidden border border-white/5 hover:border-gold-500 transition-all duration-300 flex flex-col h-full"
            >
              {/* Image box */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0A0A] shrink-0 border-b border-white/5">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale opacity-90 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                
                {/* Custom Overlay */}
                <div className="absolute inset-0 bg-black/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-center">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="h-10 px-6 bg-[#FF4E00] hover:bg-[#e04200] text-white text-[10px] font-bold uppercase tracking-widest rounded-none cursor-pointer transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                  >
                    Voir plus
                  </button>
                  <p className="text-[10px] text-gray-500 font-mono tracking-[0.2em] mt-3 uppercase">
                    {project.category}
                  </p>
                </div>
              </div>

              {/* Text info footer of the card */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-[10px] font-mono font-bold text-gold-500 uppercase tracking-widest">
                    {project.category}
                  </span>
                  <h3 className="text-lg font-display font-black uppercase text-white group-hover:text-gold-500 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[#F5F5F0]/60 text-sm leading-relaxed font-serif italic">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5 mt-4">
                  {project.tech.slice(0, 3).map((t, i) => (
                    <span key={i} className="text-[10px] font-mono bg-white/5 text-gray-400 px-2 py-0.5 rounded-none border border-white/5 uppercase">
                      {t}
                    </span>
                  ))}
                  {project.tech.length > 3 && (
                    <span className="text-[10px] font-mono bg-gold-500/10 text-gold-500 px-2 py-0.5 rounded-none border border-gold-500/10">
                      +{project.tech.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.98, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.98, y: 15 }}
              className="bg-[#151515] border border-white/10 w-full max-w-4xl rounded-none overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh] md:max-h-none"
            >
              {/* Left Column: Big Image */}
              <div className="w-full md:w-1/2 bg-[#0A0A0A] flex flex-col relative">
                <div className="aspect-[16/10] md:aspect-auto md:flex-1 w-full overflow-hidden relative">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    className="w-full h-full object-cover grayscale opacity-90"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#151515] to-transparent opacity-60" />
                </div>
                
                {/* Close Button on mobile inside image */}
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 md:hidden bg-black/80 p-2 rounded-none text-white hover:text-gold-500 transition-colors cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Right Column: Text & Tech Specifications */}
              <div className="w-full md:w-1/2 p-6 md:p-10 flex flex-col justify-between overflow-y-auto max-h-[50vh] md:max-h-[80vh]">
                <div className="space-y-6">
                  {/* Close button for desktop */}
                  <div className="hidden md:flex justify-end">
                    <button
                      onClick={() => setSelectedProject(null)}
                      className="p-1 hover:bg-white/5 rounded-none text-gray-400 hover:text-white transition-colors cursor-pointer"
                      aria-label="Fermer"
                    >
                      <X size={20} />
                    </button>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono font-bold text-gold-500 uppercase tracking-widest block mb-1">
                      {selectedProject.category}
                    </span>
                    <h4 className="text-xl md:text-2xl font-display font-black text-white uppercase tracking-wider">
                      {selectedProject.title}
                    </h4>
                  </div>

                  <p className="text-[#F5F5F0]/70 text-sm leading-relaxed font-serif italic">
                    {selectedProject.fullDescription}
                  </p>

                  {/* Project Details List */}
                  <div className="space-y-3 pt-4 border-t border-white/5">
                    {selectedProject.client && (
                      <div className="flex items-center gap-3 text-sm">
                        <User size={14} className="text-gold-500" />
                        <span className="text-gray-400 font-mono text-[10px] uppercase tracking-wider w-20">Client :</span>
                        <span className="text-white font-medium">{selectedProject.client}</span>
                      </div>
                    )}
                    {selectedProject.date && (
                      <div className="flex items-center gap-3 text-sm">
                        <Calendar size={14} className="text-gold-500" />
                        <span className="text-gray-400 font-mono text-[10px] uppercase tracking-wider w-20">Date :</span>
                        <span className="text-white font-medium">{selectedProject.date}</span>
                      </div>
                    )}
                    <div className="flex items-start gap-3 text-sm">
                      <Code size={14} className="text-gold-500 mt-0.5" />
                      <span className="text-gray-400 font-mono text-[10px] uppercase tracking-wider w-20">Techs :</span>
                      <div className="flex flex-wrap gap-1 flex-1">
                        {selectedProject.tech.map((t, idx) => (
                          <span key={idx} className="text-[10px] font-mono bg-white/5 text-gray-300 px-2 py-0.5 rounded-none border border-white/5 uppercase">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom Action buttons */}
                <div className="flex gap-4 pt-6 mt-6 border-t border-white/5 shrink-0">
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="flex-1 border border-white/10 hover:bg-white/5 text-white text-[10px] font-bold uppercase tracking-widest py-3 rounded-none transition-colors cursor-pointer text-center"
                  >
                    Fermer
                  </button>
                  <a
                    href="https://wa.me/22953707075"
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 bg-[#FF4E00] hover:bg-[#e04200] text-white text-[10px] font-bold uppercase tracking-widest py-3 rounded-none transition-all text-center flex items-center justify-center gap-2 shadow-md"
                  >
                    <span>Discuter</span>
                    <ChevronRight size={14} />
                  </a>
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
