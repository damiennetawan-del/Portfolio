import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data';
import { MapPin, Phone, Mail, Send, CheckCircle2, MessageSquare } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const contactCards = [
    {
      title: 'ADRESSE',
      value: 'Ville de Parakou, Bénin, quartier Ladjifarani',
      icon: MapPin,
      url: 'https://maps.google.com/?q=Parakou+Benin',
      isLink: true
    },
    {
      title: 'NUMÉRO DE CONTACT',
      value: PERSONAL_INFO.phone,
      icon: Phone,
      url: `tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`,
      isLink: true
    },
    {
      title: 'E-MAIL',
      value: PERSONAL_INFO.email,
      icon: Mail,
      url: `mailto:${PERSONAL_INFO.email}`,
      isLink: true
    },
    {
      title: 'WHATSAPP',
      value: PERSONAL_INFO.whatsapp,
      icon: MessageSquare,
      url: `https://wa.me/${PERSONAL_INFO.whatsapp.replace('+', '')}`,
      isLink: true
    }
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    // Simulate API request or send via mailto
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }, 1500);
  };  return (
    <section id="contact" className="py-24 bg-[#0A0A0A] relative overflow-hidden border-b border-white/10">
      {/* Background section text */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 text-9xl md:text-[14rem] font-display font-black text-white/[0.012] select-none pointer-events-none tracking-widest uppercase">
        Contact
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono text-gold-500 uppercase tracking-widest block mb-2">[ contact ]</span>
          <h2 className="text-3xl md:text-5xl font-display font-black text-[#F5F5F0] uppercase tracking-tighter">
            Contactez <span className="text-gold-500">Moi</span>
          </h2>
          <div className="h-[2px] w-12 bg-gold-500 mx-auto mt-4" />
        </div>

        {/* Contact info grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactCards.map((card, index) => {
            const IconComponent = card.icon;
            return (
              <div
                key={index}
                className="bg-[#151515] border border-white/5 p-6 rounded-none flex flex-col items-center text-center hover:border-gold-500 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gold-500/10 text-gold-500 rounded-none flex items-center justify-center mb-4">
                  <IconComponent size={18} />
                </div>
                <h3 className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-widest mb-2">
                  {card.title}
                </h3>
                {card.isLink ? (
                  <a
                    href={card.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-white hover:text-gold-500 transition-colors font-medium text-sm leading-relaxed cursor-pointer font-mono"
                  >
                    {card.value}
                  </a>
                ) : (
                  <span className="text-white font-medium text-sm leading-relaxed">
                    {card.value}
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Contact message form and layout */}
        <div className="max-w-3xl mx-auto bg-[#151515] border border-white/5 rounded-none p-8 md:p-12 relative">
          <h3 className="text-sm font-mono font-bold text-white mb-6 uppercase tracking-widest text-center">
            [ Envoyez-moi un message ]
          </h3>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label htmlFor="name" className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider">
                  Votre nom
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Ex: Damien SOUROU"
                  className="w-full bg-[#0A0A0A] border border-white/10 rounded-none px-4 py-3 text-white text-sm focus:border-gold-500 outline-none transition-all placeholder:text-gray-700 font-mono"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="email" className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider">
                  Votre e-mail
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Ex: damien@example.com"
                  className="w-full bg-[#0A0A0A] border border-white/10 rounded-none px-4 py-3 text-white text-sm focus:border-gold-500 outline-none transition-all placeholder:text-gray-700 font-mono"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="subject" className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider">
                Sujet du message
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Ex: Projet e-commerce"
                className="w-full bg-[#0A0A0A] border border-white/10 rounded-none px-4 py-3 text-white text-sm focus:border-gold-500 outline-none transition-all placeholder:text-gray-700 font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="message" className="text-[10px] font-mono font-bold text-gray-400 uppercase tracking-wider">
                Votre message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                placeholder="Ex: Bonjour Damienne, j'aimerais collaborer avec vous sur un projet..."
                className="w-full bg-[#0A0A0A] border border-white/10 rounded-none px-4 py-3 text-white text-sm focus:border-gold-500 outline-none transition-all resize-none placeholder:text-gray-700 font-serif italic"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="group w-full h-12 flex items-center justify-center gap-2 bg-[#FF4E00] hover:bg-[#e04200] disabled:opacity-50 text-white font-bold text-[10px] uppercase tracking-widest rounded-none shadow-md transition-all cursor-pointer"
              >
                {isSubmitting ? (
                  <span className="animate-pulse">Envoi en cours...</span>
                ) : (
                  <>
                    <Send size={12} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    Envoyer le message
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Success / Error notification bar */}
          {submitStatus === 'success' && (
            <div className="absolute inset-0 bg-[#151515] rounded-none flex flex-col items-center justify-center p-8 text-center">
              <CheckCircle2 className="text-emerald-500 w-12 h-12 mb-4" />
              <h4 className="text-lg font-display font-black text-white uppercase tracking-wider">Message envoyé !</h4>
              <p className="text-[#F5F5F0]/60 text-sm max-w-sm mb-6 font-serif italic mt-1">
                Merci pour votre message. Damienne TAWAN vous recontactera dès que possible.
              </p>
              <button
                onClick={() => setSubmitStatus('idle')}
                className="text-[10px] font-mono font-bold uppercase tracking-widest text-gold-500 hover:text-gold-400 cursor-pointer"
              >
                Envoyer un autre message
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
