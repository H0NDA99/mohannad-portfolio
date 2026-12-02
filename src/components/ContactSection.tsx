import React, { useState, useRef, useEffect } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Download,
  Copy,
  Check,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export const ContactSection: React.FC = () => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const copyValue = async (key: string, val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopiedField(key);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      window.location.href = `mailto:${val}`;
    }
  };

  const handleMailto = (e: React.FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim() || 'Visitor'}`
    );
    const mailBody = encodeURIComponent(
      `Hi Mohannad,\n\n${message.trim()}\n\nBest regards,\n${name.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
  };

  const telHref = `tel:${PROFILE.phone.replace(/\s+/g, '')}`;

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 border-t border-slate-200/70 dark:border-slate-800/70 bg-slate-100/50 dark:bg-obsidian-900/30"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2.5">
              <div className="font-mono text-xs uppercase tracking-widest text-emerald-700 dark:text-emerald-400 font-semibold">
                05 // Get In Touch
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                Let&apos;s Build Something Secure &amp; Remarkable
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
                Available for freelance React/Tailwind web development &amp; landing pages,
                cybersecurity internships, and collaborative software builds. Reach out directly below.
              </p>
            </div>

            <div className="space-y-3">
              {/* Primary Email */}
              <div className="flex items-center justify-between gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900/80">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-[18px] h-[18px] text-emerald-700 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                  <div className="truncate">
                    <div className="text-[11px] font-mono uppercase text-slate-500 dark:text-slate-400">
                      Personal Email
                    </div>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-medium text-slate-800 dark:text-slate-100 hover:text-emerald-700 dark:hover:text-emerald-400 truncate block"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue('email', PROFILE.email)}
                  className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 text-slate-500 dark:text-slate-400 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                  aria-label="Copy personal email"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* University Email */}
              <div className="flex items-center justify-between gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900/80">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-[18px] h-[18px] text-cyan-700 dark:text-cyan-400 shrink-0" aria-hidden="true" />
                  <div className="truncate">
                    <div className="text-[11px] font-mono uppercase text-slate-500 dark:text-slate-400">
                      University Email (MIU)
                    </div>
                    <a
                      href={`mailto:${PROFILE.uniEmail}`}
                      className="text-sm font-medium text-slate-800 dark:text-slate-100 hover:text-emerald-700 dark:hover:text-emerald-400 truncate block"
                    >
                      {PROFILE.uniEmail}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue('uniEmail', PROFILE.uniEmail)}
                  className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 text-slate-500 dark:text-slate-400 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                  aria-label="Copy university email"
                >
                  {copiedField === 'uniEmail' ? (
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>

              {/* Phone & Location */}
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="flex items-center gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900/80">
                  <Phone className="w-[18px] h-[18px] text-emerald-700 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-[11px] font-mono uppercase text-slate-500 dark:text-slate-400">
                      Phone
                    </div>
                    <a
                      href={telHref}
                      className="text-sm font-medium text-slate-800 dark:text-slate-100 hover:text-emerald-700 dark:hover:text-emerald-400"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900/80">
                  <MapPin className="w-[18px] h-[18px] text-emerald-700 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-[11px] font-mono uppercase text-slate-500 dark:text-slate-400">
                      Location
                    </div>
                    <div className="text-sm font-medium text-slate-800 dark:text-slate-100">
                      {PROFILE.location}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Links Row */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-emerald-500/50 transition-colors"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-emerald-500/50 transition-colors"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={PROFILE.cvUrl}
                download="Mohannad_Shady_CV.pdf"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/15 border border-emerald-600/30 text-sm font-semibold text-emerald-800 dark:text-emerald-300 hover:bg-emerald-500/25 transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                Download CV
              </a>
            </div>
          </div>

          {/* Right Quick Message Form */}
          <form
            onSubmit={handleMailto}
            className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900/80 p-6 sm:p-8 space-y-5 shadow-sm"
          >
            <div className="space-y-1">
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Send a Quick Message
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                Opens your email client pre-addressed to {PROFILE.email}.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-mono uppercase text-slate-600 dark:text-slate-400"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-obsidian-950/70 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition-colors"
                />
              </div>
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-mono uppercase text-slate-600 dark:text-slate-400"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Landing Page / Internship / Collaboration"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-obsidian-950/70 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-message"
                className="block text-xs font-mono uppercase text-slate-600 dark:text-slate-400"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the project scope, timeline, role, or security challenge..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-obsidian-950/70 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/40 focus:border-emerald-500 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-obsidian-950 font-semibold text-sm transition-all shadow-lg shadow-emerald-500/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
              Open in Email Client
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
