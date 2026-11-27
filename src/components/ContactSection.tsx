import React, { useState } from 'react';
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

  const copyValue = (key: string, val: string) => {
    navigator.clipboard.writeText(val);
    setCopiedField(key);
    setTimeout(() => setCopiedField(null), 2000);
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
              <div className="font-mono text-xs uppercase tracking-widest text-emerald-600 dark:text-emerald-400 font-semibold">
                04 // Get In Touch
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
                Let&apos;s Build Something Secure &amp; Remarkable
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
                Open to cybersecurity internships, software engineering roles, and
                collaborative research or product builds. Reach out directly below.
              </p>
            </div>

            <div className="space-y-3">
              {/* Primary Email */}
              <div className="flex items-center justify-between gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900/80">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
                  <div className="truncate">
                    <div className="text-[11px] font-mono uppercase text-slate-400">
                      Personal Email
                    </div>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-medium text-slate-800 dark:text-slate-100 hover:text-emerald-500 truncate block"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => copyValue('email', PROFILE.email)}
                  className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 text-slate-400 hover:text-emerald-500 transition-colors"
                  aria-label="Copy personal email"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* University Email */}
              <div className="flex items-center justify-between gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900/80">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-4.5 h-4.5 text-cyan-500 shrink-0" />
                  <div className="truncate">
                    <div className="text-[11px] font-mono uppercase text-slate-400">
                      University Email (MIU)
                    </div>
                    <a
                      href={`mailto:${PROFILE.uniEmail}`}
                      className="text-sm font-medium text-slate-800 dark:text-slate-100 hover:text-emerald-500 truncate block"
                    >
                      {PROFILE.uniEmail}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => copyValue('uniEmail', PROFILE.uniEmail)}
                  className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 text-slate-400 hover:text-emerald-500 transition-colors"
                  aria-label="Copy university email"
                >
                  {copiedField === 'uniEmail' ? (
                    <Check className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {/* Phone & Location */}
              <div className="grid sm:grid-cols-2 gap-3">
                <div className="flex items-center gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900/80">
                  <Phone className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
                  <div>
                    <div className="text-[11px] font-mono uppercase text-slate-400">
                      Phone
                    </div>
                    <div className="text-sm font-medium text-slate-800 dark:text-slate-100">
                      {PROFILE.phone}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900/80">
                  <MapPin className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
                  <div>
                    <div className="text-[11px] font-mono uppercase text-slate-400">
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
                <Github className="w-4 h-4" />
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-emerald-500/50 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
              <a
                href={PROFILE.cvUrl}
                download="Mohannad_Shady_CV.pdf"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-sm font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/25 transition-colors"
              >
                <Download className="w-4 h-4" />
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
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                Opens your email client pre-addressed to {PROFILE.email}.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-mono uppercase text-slate-500 dark:text-slate-400">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Jane Doe"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-obsidian-950/70 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-mono uppercase text-slate-500 dark:text-slate-400">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Internship / Collaboration"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-obsidian-950/70 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono uppercase text-slate-500 dark:text-slate-400">
                Message
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the role, project, or security challenge..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-obsidian-950/70 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500 transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-obsidian-950 font-semibold text-sm transition-all shadow-lg shadow-emerald-500/20"
            >
              <Send className="w-4 h-4" />
              Open in Email Client
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
