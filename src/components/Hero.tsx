import React, { useState, useRef, useEffect } from 'react';
import {
  ArrowRight,
  Github,
  Linkedin,
  MapPin,
  Terminal,
  ShieldCheck,
  Sparkles,
  Check,
  Copy,
} from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolioData';

const TERMINAL_TABS = [
  {
    id: 'whoami',
    cmd: 'whoami --verbose',
    lines: [
      { key: 'name', value: `"${PROFILE.name}"` },
      { key: 'major', value: '"B.Sc. Computer Science — Cybersecurity"' },
      { key: 'university', value: '"Misr International University (MIU)"' },
      { key: 'location', value: '"Cairo, Egypt"' },
      { key: 'languages', value: '["Arabic (Native)", "English (Fluent)"]' },
    ],
  },
  {
    id: 'stack',
    cmd: 'cat core_arsenal.json',
    lines: [
      { key: 'security', value: '["Endpoint Defense", "Cryptography", "Network Sec"]' },
      { key: 'systems', value: '["C# / .NET", "C++", "Java", "Windows COM"]' },
      { key: 'ai_audio', value: '["Python", "ONNX Runtime", "PySide6", "DSP"]' },
      { key: 'web', value: '["React", "TypeScript", "FastAPI", "Node.js"]' },
    ],
  },
  {
    id: 'projects',
    cmd: 'ls -la ./flagship-builds',
    lines: [
      { key: 'revenant/', value: '"Autonomous Ransomware Defense & Vault"' },
      { key: 'stemforge/', value: '"AI 4-Stem Audio Separator (ONNX + Qt6)"' },
      { key: 'aerosound/', value: '"3D Spatial Gaming Audio Engine (C# + Electron)"' },
      { key: 'docuinsight/', value: '"Full-Stack PDF & ZIP LLM Analyzer"' },
      { key: 'spotify-xpui/', value: '"Spotify Desktop XPUI Reconstruction"' },
    ],
  },
];

export const Hero: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="top"
      className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 overflow-hidden"
    >
      {/* Background ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/4 w-[520px] h-[520px] rounded-full bg-emerald-500/15 dark:bg-emerald-500/10 blur-[120px] animate-pulse-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-[16%] w-[420px] h-[420px] rounded-full bg-cyan-500/15 dark:bg-cyan-500/10 blur-[120px]"
      />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-600/30 text-emerald-800 dark:text-emerald-300 text-xs font-medium">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              {PROFILE.status}
            </div>

            <div className="space-y-4">
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
                Securing systems &amp; engineering{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 dark:from-emerald-400 dark:via-teal-400 dark:to-cyan-400">
                  intelligent software.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
                I&apos;m <strong className="text-slate-900 dark:text-white font-semibold">{PROFILE.name}</strong>, a{' '}
                <span className="text-emerald-700 dark:text-emerald-400 font-medium">
                  Cybersecurity Major at Misr International University
                </span>
                . {PROFILE.tagline}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-obsidian-950 font-semibold text-sm transition-all shadow-lg shadow-emerald-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                Explore Featured Work
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-obsidian-900/80 hover:border-emerald-500/50 text-slate-800 dark:text-slate-200 font-semibold text-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                Hire for a Project
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white/80 dark:bg-obsidian-900/80 hover:border-emerald-500/50 text-slate-700 dark:text-slate-200 font-medium text-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    Email Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                    {PROFILE.email}
                  </>
                )}
              </button>
            </div>

            {/* Quick Socials & Stats */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-3 border-t border-slate-200/80 dark:border-slate-800/80 text-sm text-slate-600 dark:text-slate-400">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
                github.com/{PROFILE.handle}
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
                LinkedIn
              </a>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                {PROFILE.location}
              </span>
            </div>
          </div>

          {/* Right Column — Interactive Terminal Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-obsidian-900/90 backdrop-blur-xl shadow-2xl shadow-slate-900/10 dark:shadow-black/50 overflow-hidden">
              {/* Terminal Top Bar */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-obsidian-950/70">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                  <Terminal className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                  mohannad@sec-workstation:~
                </div>
                <div className="w-10" aria-hidden="true" />
              </div>

              {/* Interactive Command Tabs */}
              <div
                role="tablist"
                aria-label="Developer profile terminal tabs"
                className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-obsidian-950/40 px-2 pt-2 gap-1"
              >
                {TERMINAL_TABS.map((tab, idx) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    id={`terminal-tab-${tab.id}`}
                    aria-selected={activeTab === idx}
                    aria-controls={`terminal-panel-${tab.id}`}
                    onClick={() => setActiveTab(idx)}
                    className={`px-3 py-1.5 rounded-t-lg font-mono text-xs transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                      activeTab === idx
                        ? 'bg-white dark:bg-obsidian-900 text-emerald-700 dark:text-emerald-400 border-t border-x border-slate-200 dark:border-slate-800 font-semibold'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {tab.id}
                  </button>
                ))}
              </div>

              {/* Terminal Body */}
              <div
                role="tabpanel"
                id={`terminal-panel-${TERMINAL_TABS[activeTab].id}`}
                aria-labelledby={`terminal-tab-${TERMINAL_TABS[activeTab].id}`}
                className="p-5 font-mono text-xs sm:text-[13px] space-y-3 min-h-[250px]"
              >
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
                  <span className="text-emerald-700 dark:text-emerald-400 font-bold">$</span>
                  <span className="text-slate-900 dark:text-slate-100">
                    {TERMINAL_TABS[activeTab].cmd}
                  </span>
                </div>
                <div className="pl-3 border-l-2 border-emerald-500/30 space-y-2">
                  {TERMINAL_TABS[activeTab].lines.map((line) => (
                    <div key={line.key} className="leading-relaxed">
                      <span className="text-cyan-700 dark:text-cyan-400">
                        {line.key}
                      </span>
                      <span className="text-slate-500 dark:text-slate-400">: </span>
                      <span className="text-slate-700 dark:text-slate-200 break-words">
                        {line.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Metrics Footer */}
              <div className="grid grid-cols-3 divide-x divide-slate-200 dark:divide-slate-800 border-t border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-obsidian-950/50 text-center">
                <div className="py-3 px-2">
                  <div className="font-display font-bold text-lg text-slate-900 dark:text-white">
                    {PROJECTS.length}
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">
                    Projects Built
                  </div>
                </div>
                <div className="py-3 px-2">
                  <div className="font-display font-bold text-lg text-emerald-700 dark:text-emerald-400 flex items-center justify-center gap-1">
                    <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                    Sec
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">
                    CS Major (MIU)
                  </div>
                </div>
                <div className="py-3 px-2">
                  <div className="font-display font-bold text-lg text-cyan-700 dark:text-cyan-400 flex items-center justify-center gap-1">
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                    AI/DSP
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-400">
                    ONNX &amp; LLMs
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
