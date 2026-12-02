import React, { useState } from 'react';
import {
  ArrowUpRight,
  Layers,
  ShieldAlert,
  AudioWaveform,
  Cpu,
  FileSearch,
  Music,
  Stethoscope,
  TrendingUp,
} from 'lucide-react';
import { PROJECTS, ProjectCategory, ProjectItem } from '../data/portfolioData';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Cybersecurity',
  'AI & Audio',
  'Full-Stack',
  'Systems & Desktop',
  'Academic & Strategy',
];

const ACCENT_MAP: Record<
  ProjectItem['accent'],
  { badge: string; border: string; iconBg: string; glow: string }
> = {
  emerald: {
    badge: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25',
    border: 'hover:border-emerald-500/50',
    iconBg: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
    glow: 'from-emerald-500/15 via-transparent to-transparent',
  },
  cyan: {
    badge: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/25',
    border: 'hover:border-cyan-500/50',
    iconBg: 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400',
    glow: 'from-cyan-500/15 via-transparent to-transparent',
  },
  violet: {
    badge: 'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/25',
    border: 'hover:border-violet-500/50',
    iconBg: 'bg-violet-500/15 text-violet-600 dark:text-violet-400',
    glow: 'from-violet-500/15 via-transparent to-transparent',
  },
  indigo: {
    badge: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/25',
    border: 'hover:border-indigo-500/50',
    iconBg: 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400',
    glow: 'from-indigo-500/15 via-transparent to-transparent',
  },
  amber: {
    badge: 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/25',
    border: 'hover:border-amber-500/50',
    iconBg: 'bg-amber-500/15 text-amber-700 dark:text-amber-400',
    glow: 'from-amber-500/15 via-transparent to-transparent',
  },
  rose: {
    badge: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/25',
    border: 'hover:border-rose-500/50',
    iconBg: 'bg-rose-500/15 text-rose-600 dark:text-rose-400',
    glow: 'from-rose-500/15 via-transparent to-transparent',
  },
};

export function getProjectIcon(id: string) {
  switch (id) {
    case 'project-revenant':
      return ShieldAlert;
    case 'stemforge-studio':
      return AudioWaveform;
    case 'aerosound-studio':
      return Cpu;
    case 'docuinsight-ai':
      return FileSearch;
    case 'spotify-xpui-clone':
      return Music;
    case 'clinic-management-system':
      return Stethoscope;
    case 'fitzone-business-plan':
      return TrendingUp;
    default:
      return Layers;
  }
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onSelectProject,
}) => {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>('All');

  const filtered =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-20 sm:py-28 relative">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-2.5">
            <div className="font-mono text-xs uppercase tracking-widest text-emerald-700 dark:text-emerald-400 font-semibold">
              01 // Selected Engineering Work
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Remarkable Projects
            </h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-xl text-sm sm:text-base">
              From autonomous Windows ransomware defense and ONNX neural audio separation to
              full-stack AI platforms and academic engineering builds. Click any project for its
              architecture deep-dive.
            </p>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-10" role="group" aria-label="Filter projects by category">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                  active
                    ? 'bg-emerald-500 text-obsidian-950 border-emerald-500 font-semibold shadow-sm shadow-emerald-500/25'
                    : 'bg-white dark:bg-obsidian-900/70 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-emerald-500/40'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => {
            const accent = ACCENT_MAP[project.accent];
            const Icon = getProjectIcon(project.id);
            const isHeroSpan =
              selectedCategory === 'All' && project.id === 'project-revenant';

            return (
              <article
                key={project.id}
                onClick={() => onSelectProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProject(project);
                  }
                }}
                className={`group relative rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-obsidian-900/80 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/5 dark:hover:shadow-black/40 cursor-pointer overflow-hidden ${accent.border} ${
                  isHeroSpan ? 'md:col-span-2' : ''
                }`}
              >
                {/* Top subtle gradient wash */}
                <div
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${accent.glow} opacity-60 group-hover:opacity-100 transition-opacity`}
                />

                <div className="relative space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${accent.iconBg}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <span
                          className={`inline-block text-[11px] font-mono font-medium px-2.5 py-0.5 rounded-full border ${accent.badge}`}
                        >
                          {project.badge}
                        </span>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-400 group-hover:text-emerald-500 transition-colors">
                      {project.year}
                      <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-0.5">
                      {project.subtitle}
                    </p>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                {/* Metrics + Tech Tags */}
                <div className="relative pt-5 mt-5 border-t border-slate-100 dark:border-slate-800/80 space-y-4">
                  <div className="grid grid-cols-3 gap-2">
                    {project.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-lg bg-slate-50 dark:bg-obsidian-950/70 border border-slate-200/70 dark:border-slate-800/80 px-2.5 py-1.5"
                      >
                        <div className="text-[10px] uppercase tracking-wider text-slate-400 font-mono">
                          {m.label}
                        </div>
                        <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, isHeroSpan ? 8 : 5).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-white/5"
                      >
                        {tag}
                      </span>
                    ))}
                    {!isHeroSpan && project.tags.length > 5 && (
                      <span className="px-2 py-1 rounded-md text-[11px] font-mono text-slate-400">
                        +{project.tags.length - 5}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
