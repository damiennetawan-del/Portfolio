import { useState, type FormEvent } from 'react';
import { ArrowUpRight, FileDown, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data';
import Reveal from './Reveal';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'drafted'>('idle');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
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
    <section id="contact" className="scroll-mt-24 py-20 sm:py-28">
      <Reveal className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-12">
        <div>
          <p className="section-kicker">Contact</p>
          <h2 className="section-title mt-4 max-w-md">Parlons de ce que vous souhaitez construire.</h2>
          <p className="mt-5 max-w-md text-base leading-7 text-copy">
            Recrutement, stage, collaboration freelance, projet numérique ou échange avec une communauté : je serai heureuse de vous lire.
          </p>

          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="interactive-control mt-8 inline-flex items-center gap-2 text-base font-semibold text-accent hover:text-accent-strong"
          >
            <Mail size={17} aria-hidden="true" /> {PERSONAL_INFO.email}
          </a>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={PERSONAL_INFO.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="interactive-control inline-flex min-h-10 items-center gap-2 rounded-full border border-line px-4 text-sm font-medium text-ink hover:border-accent hover:text-accent"
            >
              <Linkedin size={15} aria-hidden="true" /> LinkedIn <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="interactive-control inline-flex min-h-10 items-center gap-2 rounded-full border border-line px-4 text-sm font-medium text-ink hover:border-accent hover:text-accent"
            >
              <Github size={15} aria-hidden="true" /> GitHub <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a
              href={PERSONAL_INFO.cvUrl}
              download
              className="interactive-control inline-flex min-h-10 items-center gap-2 rounded-full border border-line px-4 text-sm font-medium text-ink hover:border-accent hover:text-accent"
            >
              <FileDown size={15} aria-hidden="true" /> CV
            </a>
          </div>
        </div>

        <div className="contact-panel rounded-3xl border border-line p-5 shadow-[0_24px_70px_-52px_rgba(29,48,59,0.35)] sm:p-9">
          <h3 className="font-display text-xl font-semibold tracking-[-0.03em] text-ink">Écrire un message</h3>
          <p className="mt-2 text-sm leading-6 text-copy">
            Le formulaire prépare un courriel dans votre application de messagerie. Vous pourrez le relire avant l’envoi.
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="form-label">Votre nom</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={(event) => {
                    setFormData((previous) => ({ ...previous, name: event.target.value }));
                    setSubmitStatus('idle');
                  }}
                  required
                  maxLength={100}
                  autoComplete="name"
                  className="form-control"
                />
              </div>
              <div>
                <label htmlFor="email" className="form-label">Votre e-mail</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={(event) => {
                    setFormData((previous) => ({ ...previous, email: event.target.value }));
                    setSubmitStatus('idle');
                  }}
                  required
                  maxLength={254}
                  autoComplete="email"
                  className="form-control"
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="form-label">Sujet</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={(event) => {
                  setFormData((previous) => ({ ...previous, subject: event.target.value }));
                  setSubmitStatus('idle');
                }}
                maxLength={150}
                className="form-control"
              />
            </div>

            <div>
              <label htmlFor="message" className="form-label">Votre message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={(event) => {
                  setFormData((previous) => ({ ...previous, message: event.target.value }));
                  setSubmitStatus('idle');
                }}
                required
                rows={5}
                maxLength={3000}
                className="form-control resize-y"
              />
            </div>

            <button type="submit" className="interactive-control inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-white hover:bg-accent-strong">
              Préparer le courriel <ArrowUpRight size={16} aria-hidden="true" />
            </button>
          </form>

          {submitStatus === 'drafted' && (
            <p className="mt-4 text-sm leading-6 text-accent" role="status" aria-live="polite">
              Votre application de messagerie devrait s’ouvrir avec le message préparé. Vérifiez-le avant de l’envoyer.
            </p>
          )}
        </div>
      </Reveal>
    </section>
  );
}
