import React, { useEffect } from 'react';
import { X, CheckCircle2, Cpu, Layers, Github } from 'lucide-react';
import { ProjectItem, PROFILE } from '../data/portfolioData';
import { getProjectIcon } from './ProjectsSection';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
}) => {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  const Icon = getProjectIcon(project.id);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-obsidian-900 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 p-6 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-obsidian-900/95 backdrop-blur-md">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Icon className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <span className="font-mono text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/25">
                  {project.badge}
                </span>
                <span className="font-mono text-xs text-slate-400">
                  {project.category} • {project.year}
                </span>
              </div>
              <h3
                id="project-modal-title"
                className="font-display text-2xl font-bold text-slate-900 dark:text-white"
              >
                {project.title}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {project.subtitle}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-7">
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
            {project.summary}
          </p>

          {/* Metrics Row */}
          <div className="grid grid-cols-3 gap-3">
            {project.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-xl p-3.5 bg-slate-50 dark:bg-obsidian-950/80 border border-slate-200 dark:border-slate-800"
              >
                <div className="text-[11px] font-mono uppercase text-slate-400">
                  {m.label}
                </div>
                <div className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white mt-0.5">
                  {m.value}
                </div>
              </div>
            ))}
          </div>

          {/* Engineering Highlights */}
          <div className="space-y-3">
            <h4 className="flex items-center gap-2 font-display font-semibold text-sm uppercase tracking-wider text-slate-900 dark:text-white">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              Key Engineering Highlights
            </h4>
            <ul className="space-y-2.5">
              {project.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                >
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* System Architecture */}
          <div className="space-y-3">
            <h4 className="flex items-center gap-2 font-display font-semibold text-sm uppercase tracking-wider text-slate-900 dark:text-white">
              <Layers className="w-4 h-4 text-cyan-500" />
              System Architecture
            </h4>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {project.architecture.map((layer, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-obsidian-950/70 border border-slate-200/80 dark:border-slate-800 text-xs sm:text-sm text-slate-700 dark:text-slate-200"
                >
                  <span className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400 font-bold">
                    0{idx + 1}
                  </span>
                  <span>{layer}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div className="space-y-3">
            <h4 className="flex items-center gap-2 font-display font-semibold text-sm uppercase tracking-wider text-slate-900 dark:text-white">
              <Cpu className="w-4 h-4 text-violet-500" />
              Technologies Used
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-lg text-xs font-mono bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-obsidian-950/60 flex items-center justify-between">
          <a
            href={project.repoUrl || PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-emerald-600 dark:text-emerald-400 hover:underline"
          >
            <Github className="w-4 h-4" />
            {project.repoUrl ? 'View Repository on GitHub' : `Explore more on GitHub (@${PROFILE.handle})`}
          </a>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-obsidian-950 text-xs sm:text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
};
