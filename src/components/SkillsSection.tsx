import React from 'react';
import { Shield, Code2, Cpu, Layers } from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolioData';

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  shield: Shield,
  code: Code2,
  cpu: Cpu,
  layers: Layers,
};

export const SkillsSection: React.FC = () => {
  return (
    <section
      id="skills"
      className="py-20 sm:py-28 border-t border-slate-200/70 dark:border-slate-800/70 bg-slate-100/50 dark:bg-obsidian-900/30"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="space-y-2.5 mb-12">
          <div className="font-mono text-xs uppercase tracking-widest text-emerald-700 dark:text-emerald-400 font-semibold">
            03 // Technical Arsenal
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Skills &amp; Technologies
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-xl text-sm sm:text-base">
            A cross-disciplinary foundation spanning cybersecurity, low-level native systems,
            AI/ML inference, and modern full-stack web engineering.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {SKILL_GROUPS.map((group) => {
            const Icon = ICON_MAP[group.icon] || Layers;
            return (
              <div
                key={group.title}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900/80 p-6 space-y-5 hover:border-emerald-500/40 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {group.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium bg-slate-50 dark:bg-obsidian-950/80 text-slate-700 dark:text-slate-200 border border-slate-200/80 dark:border-slate-800 hover:border-emerald-500/40 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
