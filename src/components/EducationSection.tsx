import React from 'react';
import { GraduationCap, BookOpen, Globe, ShieldCheck, Compass } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export const EducationSection: React.FC = () => {
  const { university, focusAreas, languages } = PROFILE;

  return (
    <section
      id="education"
      className="py-20 sm:py-28 border-t border-slate-200/70 dark:border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="space-y-2.5 mb-12">
          <div className="font-mono text-xs uppercase tracking-widest text-emerald-700 dark:text-emerald-400 font-semibold">
            04 // Academic &amp; Research Focus
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
            Education &amp; Cybersecurity Path
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          {/* University Card */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900/80 p-7 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    {university.name}
                  </h3>
                  <p className="text-sm sm:text-base font-medium text-emerald-600 dark:text-emerald-400 mt-0.5">
                    {university.degree}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                    {university.location} • {university.graduation}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <BookOpen className="w-4 h-4 text-emerald-500" />
                Relevant Coursework
              </div>
              <div className="flex flex-wrap gap-2">
                {university.coursework.map((course) => (
                  <span
                    key={course}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-50 dark:bg-obsidian-950/70 text-slate-700 dark:text-slate-300 border border-slate-200/80 dark:border-slate-800"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <Globe className="w-4 h-4 text-cyan-500" />
                Languages
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {languages.map((lang) => (
                  <div
                    key={lang.name}
                    className="rounded-xl p-3.5 bg-slate-50 dark:bg-obsidian-950/70 border border-slate-200/80 dark:border-slate-800"
                  >
                    <div className="font-display font-bold text-sm text-slate-900 dark:text-white">
                      {lang.name}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      {lang.level}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Focus Areas */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 px-1">
              <Compass className="w-4 h-4 text-emerald-500" />
              Core Engineering Focus Areas
            </div>
            {focusAreas.map((area) => (
              <div
                key={area.title}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900/80 p-5 space-y-2 hover:border-emerald-500/40 transition-colors"
              >
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="w-[18px] h-[18px] text-emerald-700 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                  <h4 className="font-display font-bold text-base text-slate-900 dark:text-white">
                    {area.title}
                  </h4>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
