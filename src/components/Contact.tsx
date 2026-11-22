import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'drafted'>('idle');

  const contactCards = [
    {
      title: 'ADRESSE',
      value: 'Ville de Parakou, Bénin, quartier Ladjifarani',
      url: 'https://maps.google.com/?q=Parakou+Benin',
      isLink: true
    },
    {
      title: 'NUMÉRO DE CONTACT',
      value: PERSONAL_INFO.phone,
      url: `tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`,
      isLink: true
    },
    {
      title: 'E-MAIL',
      value: PERSONAL_INFO.email,
      url: `mailto:${PERSONAL_INFO.email}`,
      isLink: true
    },
    {
      title: 'WHATSAPP',
      value: PERSONAL_INFO.whatsapp,
      url: `https://wa.me/${PERSONAL_INFO.whatsapp.replace('+', '')}`,
      isLink: true
    }
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setSubmitStatus('idle');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = formData.subject.trim() || `Prise de contact - ${PERSONAL_INFO.name}`;
    const body = [
      `Nom : ${formData.name.trim()}`,
      `E-mail : ${formData.email.trim()}`,
      '',
      formData.message.trim()
    ].join('\n');

    window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitStatus('drafted');
  };

  return (
    <section id="contact" className="py-24 bg-[#171412] relative overflow-hidden border-b border-white/10">
      {/* Background section text */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 text-9xl md:text-[14rem] font-display font-black text-white/[0.012] select-none pointer-events-none tracking-widest uppercase">
        Contact
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-[#F3EEE9] uppercase tracking-tight">
            Contactez <span className="text-gold-500">Moi</span>
          </h2>
        </div>

        {/* Contact info grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {contactCards.map((card, index) => {
            return (
              <div
                key={index}
                className="bg-[#211B18] border border-white/10 p-6 rounded-xl flex flex-col items-center text-center hover:border-gold-500/60 transition-colors duration-300"
              >
                
                <h3 className="text-[10px] font-mono font-bold text-gray-500 uppercase tracking-widest mb-2">
                  {card.title}
                </h3>
                {card.isLink ? (
                  <a
                    href={card.url}
                    target={card.url?.startsWith('https://') ? '_blank' : undefined}
                    rel={card.url?.startsWith('https://') ? 'noreferrer' : undefined}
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
        <div className="max-w-3xl mx-auto bg-[#211B18] border border-white/10 rounded-xl p-6 md:p-10 relative">
          <h3 className="text-sm font-mono font-bold text-white mb-6 uppercase tracking-widest text-center">
            Envoyez-moi un message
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
                  placeholder="Ex. Damien SOUROU"
                  maxLength={100}
                  autoComplete="name"
                  className="w-full bg-[#171412] border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:border-gold-400 outline-none transition-colors placeholder:text-gray-500 font-sans"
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
                  placeholder="Ex. damien@example.com"
                  maxLength={254}
                  autoComplete="email"
                  className="w-full bg-[#171412] border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:border-gold-400 outline-none transition-colors placeholder:text-gray-500 font-sans"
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
                placeholder="Ex. Projet e-commerce"
                maxLength={150}
                className="w-full bg-[#171412] border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:border-gold-400 outline-none transition-colors placeholder:text-gray-500 font-sans"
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
                placeholder="Bonjour Damienne, j'aimerais collaborer avec vous sur un projet..."
                maxLength={3000}
                className="w-full bg-[#171412] border border-white/10 rounded-lg px-4 py-3 text-white text-sm focus:border-gold-400 outline-none transition-colors resize-y placeholder:text-gray-500 font-sans"
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="group w-full min-h-12 flex items-center justify-center gap-2 bg-gold-600 hover:bg-gold-500 text-white font-semibold text-xs uppercase tracking-widest rounded-lg shadow-md transition-colors cursor-pointer"
              >
                Préparer mon message
              </button>
            </div>
          </form>

          {submitStatus === 'drafted' && (
            <p className="mt-5 text-center text-sm text-[#F3EEE9]/75" role="status" aria-live="polite">
              Votre application de messagerie devrait s’ouvrir avec le message préparé. Vous pourrez le vérifier et l’envoyer depuis celle-ci.
            </p>
          )}
        </div>

      </div>
    </section>
  );
}
