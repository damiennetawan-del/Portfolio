import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PERSONAL_INFO } from '../data';
import { Download, Calendar, MapPin, Mail, Phone, ShieldCheck, FileText, X, Printer } from 'lucide-react';

export default function About() {
  const [showCvModal, setShowCvModal] = useState(false);

  const personalDetails = [
    { label: 'Nom', value: PERSONAL_INFO.name, icon: FileText },
    { label: 'Née le', value: PERSONAL_INFO.birthDate, icon: Calendar },
    { label: 'Adresse', value: PERSONAL_INFO.address, icon: MapPin },
    { label: 'WhatsApp', value: PERSONAL_INFO.whatsapp, icon: Phone, isLink: true, url: `https://wa.me/${PERSONAL_INFO.whatsapp.replace('+', '')}` },
    { label: 'E-mail', value: PERSONAL_INFO.email, icon: Mail, isLink: true, url: `mailto:${PERSONAL_INFO.email}` },
    { label: 'Numéro d\'appel', value: PERSONAL_INFO.phone, icon: Phone },
  ];

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="about" className="py-24 bg-[#0A0A0A] relative overflow-hidden border-b border-white/10">
      {/* Big background section label */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 text-9xl md:text-[14rem] font-display font-black text-white/[0.012] select-none pointer-events-none tracking-widest uppercase">
        About
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono text-gold-500 uppercase tracking-widest block mb-2">[ qui suis-je ]</span>
          <h2 className="text-3xl md:text-5xl font-display font-black text-[#F5F5F0] uppercase tracking-tighter">
            Informations <span className="text-gold-500">Personnelles</span>
          </h2>
          <div className="h-[2px] w-12 bg-gold-500 mx-auto mt-4" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left portrait block */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative max-w-[320px] md:max-w-[380px] w-full">
              {/* Vermilion glow behind */}
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-gold-500/25 to-transparent rounded-none blur opacity-45" />
              
              {/* Image Frame */}
              <div className="relative border border-white/10 bg-[#151515] p-2 rounded-none shadow-2xl">
                <div className="overflow-hidden aspect-[4/5] bg-[#0A0A0A] border border-white/5">
                  <img
                    src={PERSONAL_INFO.profileImage}
                    alt={PERSONAL_INFO.name}
                    className="w-full h-full object-cover grayscale opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-700"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right info grid and bio */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xl font-display font-black text-[#F5F5F0] uppercase tracking-wider">
              [ Biographie ]
            </h3>
            
            <p className="text-[#F5F5F0]/60 text-lg leading-relaxed font-serif italic">
              {PERSONAL_INFO.bio}
            </p>

            {/* Grid details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
              {personalDetails.map((detail, index) => {
                const IconComponent = detail.icon;
                return (
                  <div key={index} className="flex items-start gap-4 bg-[#151515] border border-white/5 p-4 rounded-none">
                    <div className="p-2 bg-gold-500/10 text-gold-500 rounded-none shrink-0 mt-0.5">
                      <IconComponent size={16} />
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-500 block uppercase tracking-wider font-mono">
                        {detail.label}
                      </span>
                      {detail.isLink ? (
                        <a
                          href={detail.url}
                          target="_blank"
                          rel="noreferrer"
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
                <span className="text-4xl md:text-5xl font-display font-black text-gold-500">
                  {PERSONAL_INFO.completedProjects}
                </span>
                <span className="text-xs text-gray-400 uppercase tracking-widest font-bold font-mono">
                  Projets Complétés
                </span>
              </div>
              <div className="flex items-center gap-2 bg-[#151515] border border-white/5 px-4 py-2">
                <ShieldCheck className="text-emerald-500" size={18} />
                <span className="text-xs text-gray-300 font-bold uppercase tracking-widest font-mono">
                  Disponible pour projets
                </span>
              </div>
            </div>

            {/* CTA: Download CV */}
            <div className="pt-4">
              <button
                onClick={() => setShowCvModal(true)}
                className="group flex items-center justify-center h-12 px-8 bg-[#FF4E00] hover:bg-[#e04200] text-white text-[10px] font-bold uppercase tracking-widest transition-all rounded-none cursor-pointer shadow-md"
              >
                <Download size={14} className="mr-2 transition-transform group-hover:-translate-y-0.5" />
                DOWNLOAD CV
              </button>
            </div>

          </div>

        </div>

      </div>

      {/* CV Modal Overlay (Interactive visual CV) */}
      <AnimatePresence>
        {showCvModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="bg-neutral-900 border border-white/10 w-full max-w-4xl rounded-2xl overflow-hidden shadow-2xl flex flex-col my-8 max-h-[90vh]"
            >
              {/* Header */}
              <div className="bg-black/40 border-b border-white/5 p-4 flex justify-between items-center shrink-0">
                <span className="font-mono text-sm text-gold-500 uppercase tracking-widest flex items-center gap-2">
                  <FileText size={16} /> CV de Damienne TAWAN
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrint}
                    className="p-2 hover:bg-white/5 rounded-lg text-gray-400 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-mono"
                    title="Imprimer"
                  >
                    <Printer size={16} />
                    <span className="hidden sm:inline">Imprimer / PDF</span>
                  </button>
                  <button
                    onClick={() => setShowCvModal(false)}
                    className="p-2 hover:bg-white/5 rounded-lg text-gray-400 hover:text-white transition-colors cursor-pointer"
                    aria-label="Fermer"
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              {/* Printable CV Container */}
              <div className="p-6 md:p-12 overflow-y-auto flex-1 text-black bg-white" id="cv-print-area">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                  
                  {/* Left info */}
                  <div className="md:col-span-4 border-r border-neutral-200 pr-0 md:pr-6 space-y-6">
                    <div className="text-center md:text-left">
                      <div className="w-28 h-28 mx-auto md:mx-0 rounded-full overflow-hidden border-2 border-amber-500 shadow-md">
                        <img
                          src={PERSONAL_INFO.profileImage}
                          alt={PERSONAL_INFO.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <h4 className="text-xl font-bold mt-4 text-neutral-900">{PERSONAL_INFO.name}</h4>
                      <p className="text-sm font-semibold text-amber-600 uppercase tracking-wider">{PERSONAL_INFO.role}</p>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-neutral-200">
                      <h5 className="text-xs font-extrabold text-neutral-500 uppercase tracking-wider">Contact</h5>
                      <div className="space-y-2 text-xs text-neutral-700">
                        <p><strong>Née le :</strong> {PERSONAL_INFO.birthDate}</p>
                        <p><strong>Adresse :</strong> {PERSONAL_INFO.address}</p>
                        <p><strong>Téléphone :</strong> {PERSONAL_INFO.phone}</p>
                        <p><strong>WhatsApp :</strong> {PERSONAL_INFO.whatsapp}</p>
                        <p><strong>Email :</strong> {PERSONAL_INFO.email}</p>
                      </div>
                    </div>

                    <div className="space-y-4 pt-4 border-t border-neutral-200">
                      <h5 className="text-xs font-extrabold text-neutral-500 uppercase tracking-wider">Compétences</h5>
                      <div className="flex flex-wrap gap-2">
                        <span className="bg-neutral-100 text-neutral-800 text-[10px] font-bold px-2 py-1 rounded">WordPress</span>
                        <span className="bg-neutral-100 text-neutral-800 text-[10px] font-bold px-2 py-1 rounded">Figma</span>
                        <span className="bg-neutral-100 text-neutral-800 text-[10px] font-bold px-2 py-1 rounded">HTML5 / CSS3</span>
                        <span className="bg-neutral-100 text-neutral-800 text-[10px] font-bold px-2 py-1 rounded">Django / Python</span>
                        <span className="bg-neutral-100 text-neutral-800 text-[10px] font-bold px-2 py-1 rounded">Bootstrap / Tailwind</span>
                      </div>
                    </div>
                  </div>

                  {/* Right path / timeline */}
                  <div className="md:col-span-8 space-y-6">
                    <div>
                      <h5 className="text-lg font-bold text-neutral-900 border-b-2 border-amber-500 pb-1">Profil Professionnel</h5>
                      <p className="text-sm text-neutral-700 mt-2 leading-relaxed">
                        Étudiante passionnée en informatique de gestion, je me spécialise dans la création d'applications web réactives et intuitives. À l'écoute des besoins, je mets en œuvre des compétences techniques clés (WordPress, Django, HTML5/CSS3) pour réaliser des solutions d'ingénierie soignées.
                      </p>
                    </div>

                    <div className="space-y-4">
                      <h5 className="text-lg font-bold text-neutral-900 border-b-2 border-amber-500 pb-1">Éducation & Formation</h5>
                      
                      <div className="space-y-4">
                        <div>
                          <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">2025 - Présent</span>
                          <h6 className="font-bold text-sm text-neutral-900 mt-1">Études Supérieures en Informatique de Gestion</h6>
                          <p className="text-xs text-neutral-500">IUT - Université de Parakou, Bénin</p>
                        </div>

                        <div>
                          <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">2023 - 2024</span>
                          <h6 className="font-bold text-sm text-neutral-900 mt-1">Baccalauréat Scientifique (Série D)</h6>
                          <p className="text-xs text-neutral-500">Collège Saint Augustin, Natitingou</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      <h5 className="text-lg font-bold text-neutral-900 border-b-2 border-amber-500 pb-1">Formations & Projets Web</h5>
                      
                      <div className="space-y-4">
                        <div>
                          <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">2025</span>
                          <h6 className="font-bold text-sm text-neutral-900 mt-1">Développement Web WordPress (En Présentiel)</h6>
                          <p className="text-xs text-neutral-700">Création de sites Web et intégration de systèmes e-commerce e-commerce.</p>
                        </div>

                        <div>
                          <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded">2025 - 2026</span>
                          <h6 className="font-bold text-sm text-neutral-900 mt-1">Développement Web Django (En Présentiel)</h6>
                          <p className="text-xs text-neutral-700">Développement backend, gestion des bases de données et intégration d'interfaces adaptatives.</p>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* Footer */}
              <div className="bg-black/40 border-t border-white/5 p-4 flex justify-end gap-3 shrink-0">
                <button
                  onClick={() => setShowCvModal(false)}
                  className="bg-white/10 hover:bg-white/25 text-white font-semibold px-4 py-2 rounded-lg text-sm transition-colors cursor-pointer"
                >
                  Fermer
                </button>
                <button
                  onClick={handlePrint}
                  className="bg-gold-500 hover:bg-gold-600 text-black font-semibold px-5 py-2 rounded-lg text-sm transition-colors cursor-pointer flex items-center gap-2"
                >
                  <Download size={16} /> Enregistrer en PDF
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
