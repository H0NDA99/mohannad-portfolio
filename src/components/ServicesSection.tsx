import React from 'react';
import { Layout, Sparkles, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

const SERVICE_ICONS: Record<string, React.FC<{ className?: string }>> = {
  'landing-pages': Layout,
  'fullstack-ai': Sparkles,
  'security-systems': ShieldCheck,
};

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="py-20 sm:py-28 border-t border-slate-200/70 dark:border-slate-800/70 bg-slate-100/50 dark:bg-obsidian-900/30"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2.5">
            <div className="font-mono text-xs uppercase tracking-widest text-emerald-700 dark:text-emerald-400 font-semibold">
              02 // Freelance &amp; Engineering Services
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              What I Can Build For You
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl text-sm sm:text-base">
              Clear scopes, clean TypeScript/Python codebases, and fast turnaround—whether you
              need a conversion-focused landing page, an AI-powered web app, or a security-first
              engineering partner.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.id] || Layout;
            return (
              <div
                key={service.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900/80 p-6 flex flex-col justify-between gap-6 hover:border-emerald-500/40 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-[11px] font-medium px-2.5 py-1 rounded-full bg-slate-100 dark:bg-obsidian-950 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800">
                      {service.turnaround}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-2">
                      {service.summary}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-snug"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={`#contact`}
                  className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-obsidian-950/70 hover:bg-emerald-500 hover:border-emerald-500 hover:text-obsidian-950 text-slate-800 dark:text-slate-200 font-semibold text-xs sm:text-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                >
                  Discuss This Scope
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
