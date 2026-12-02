export type ProjectCategory =
  | 'All'
  | 'Cybersecurity'
  | 'AI & Audio'
  | 'Full-Stack'
  | 'Systems & Desktop'
  | 'Academic & Strategy';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  tags: string[];
  featured?: boolean;
  badge: string;
  year: string;
  accent: 'emerald' | 'cyan' | 'violet' | 'amber' | 'rose' | 'indigo';
  summary: string;
  highlights: string[];
  architecture: string[];
  metrics: { label: string; value: string }[];
  repoUrl?: string;
}

export const PROFILE = {
  name: 'Mohannad Shady',
  handle: 'H0NDA99',
  role: 'Computer Science Student • Cybersecurity Major',
  tagline:
    'Building autonomous endpoint defense systems, low-latency native audio DSP engines, and AI-powered full-stack applications.',
  location: 'Cairo, Egypt',
  email: 'modyshady99@gmail.com',
  uniEmail: 'mohannad2406677@miuegypt.edu.eg',
  phone: '+20 100 139 5339',
  github: 'https://github.com/H0NDA99',
  linkedin: 'https://www.linkedin.com/in/mohannad-shady-6a3921365',
  siteUrl: 'https://mohannadshady.me',
  cvUrl: '/Mohannad_Shady_CV.pdf',
  status: 'Available for Freelance Web Development & Engineering Internships',
  university: {
    name: 'Misr International University (MIU)',
    degree: 'B.Sc. in Computer Science — Major: Cybersecurity',
    location: 'Cairo, Egypt',
    graduation: 'Expected Graduation: 2028',
    coursework: [
      'Systems & Network Security',
      'Cryptography Foundations',
      'Object-Oriented Programming (OOP)',
      'Data Structures & Algorithms',
      'Database Management Systems (DBMS)',
      'Software Engineering (SDLC)',
      'Computer Networks',
      'Web Development',
      'Systems Analysis',
    ],
  },
  languages: [
    { name: 'Arabic', level: 'Native (Mother Tongue)' },
    { name: 'English', level: 'Fluent (Professional & Academic)' },
  ],
  focusAreas: [
    {
      title: 'Autonomous Endpoint Defense',
      description:
        'Designing behavioral intrusion detection agents, cryptographic recovery vaults, and sandboxed threat simulations for Windows.',
    },
    {
      title: 'Penetration Testing & Network Security',
      description:
        'Actively researching network defense strategies, vulnerability management, ethical hacking methodologies, and IAM.',
    },
    {
      title: 'Low-Latency Systems & AI Engineering',
      description:
        'Combining native C#/C++/Python DSP pipelines and ONNX Runtime inference with responsive React & Qt6 interfaces.',
    },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'project-revenant',
    title: 'Project Revenant',
    subtitle: 'Co-Engineer • Autonomous Endpoint Defense & Self-Healing Cryptographic Recovery',
    category: 'Cybersecurity',
    featured: true,
    badge: 'Flagship Security • Co-Engineer',
    year: '2026',
    accent: 'emerald',
    summary:
      'Co-engineered an enterprise-grade AI intrusion detection and self-healing cryptographic file-recovery platform for Windows endpoints. Combines a native C#/.NET monitoring agent, an ONNX Runtime behavioral ML detector, an immutable backup vault, and a real-time React 19 SOC dashboard.',
    highlights: [
      'Co-engineered a multi-service security architecture spanning a C#/.NET Windows endpoint agent, Python FastAPI telemetry backend, and React 19 SOC dashboard.',
      'Integrated ONNX Runtime machine-learning inference to score suspicious file-system and entropy anomalies in real time over WebSockets.',
      'Co-developed an isolated cryptographic recovery vault and a safety-locked benign ransomware simulator (SANDBOX=1 guard) for verifiable end-to-end defense testing.',
      'Backed telemetry and audit trails with SQLAlchemy, Alembic migrations, and async SQLite/PostgreSQL persistence.',
    ],
    architecture: [
      'Native C#/.NET Endpoint Agent (Revenant.Agent.sln)',
      'FastAPI + WebSocket Telemetry & Incident Orchestrator',
      'ONNX Runtime Behavioral Detection Pipeline',
      'Cryptographic Self-Healing Vault & Sandboxed Simulator',
      'React 19 + Vite Real-Time SOC Command Dashboard',
    ],
    metrics: [
      { label: 'Subsystems', value: '6 Modules' },
      { label: 'Inference', value: 'ONNX RT' },
      { label: 'Telemetry', value: 'Live WS' },
    ],
    tags: ['C# / .NET', 'Python', 'FastAPI', 'ONNX Runtime', 'React 19', 'WebSockets', 'Cryptography', 'SQLAlchemy'],
    repoUrl: 'https://github.com/H0NDA99/project-revenant',
  },
  {
    id: 'stemforge-studio',
    title: 'StemForge Studio',
    subtitle: 'AI Vocal & Instrument Stem Separator & Real-Time Multi-Track Mixer',
    category: 'AI & Audio',
    featured: true,
    badge: 'AI Audio & Qt6',
    year: '2026',
    accent: 'cyan',
    summary:
      'Native Windows desktop application (PySide6 / Qt6) and headless CLI that separates songs into isolated Vocals, Drums, Bass, and Other stems using the UVR MDX-Net neural network on ONNX Runtime—completely eliminating multi-gigabyte PyTorch dependencies.',
    highlights: [
      'Implemented lossless 2-stem and 4-stem separation combining MDX-Net neural vocal extraction with 4th-order Butterworth (<210 Hz) bass isolation and Harmonic-Percussive Wiener masking.',
      'Built a low-latency PortAudio (sounddevice) real-time multi-track engine mixing stereo float32 stems with per-track Volume (0–150%), Mute, Solo, and instant Karaoke/Acapella modes.',
      'Designed custom QPainter interactive waveforms (WaveformCanvas) with sample-accurate click-to-seek and a built-in stereo demo song synthesizer.',
      'Supports WAV, MP3, FLAC, OGG, M4A, and AAC via miniaudio and ffmpeg.',
    ],
    architecture: [
      'UVR_MDXNET_KARA.onnx Inference Engine (ONNX Runtime)',
      'SciPy / NumPy Butterworth & Wiener DSP Stem Splitter',
      'PortAudio Real-Time Float32 Callback Mixer',
      'PySide6 / Qt6 Native GUI with Custom QPainter Waveforms',
    ],
    metrics: [
      { label: 'Separation', value: '2 & 4 Stems' },
      { label: 'Runtime', value: 'Zero PyTorch' },
      { label: 'Audio Engine', value: '44.1kHz RT' },
    ],
    tags: ['Python', 'PySide6 (Qt6)', 'ONNX Runtime', 'NumPy / SciPy', 'PortAudio', 'DSP'],
    repoUrl: 'https://github.com/H0NDA99/stemforge-studio',
  },
  {
    id: 'aerosound-studio',
    title: 'AeroSound 3D Studio',
    subtitle: 'Ultra-Low Latency 3D Spatial Audio & Headphone Tuning Studio',
    category: 'Systems & Desktop',
    featured: true,
    badge: 'Low-Latency Systems DSP',
    year: '2026',
    accent: 'violet',
    summary:
      'Hybrid native C# Windows Core Audio DSP engine paired with an Electron desktop studio interface, engineered for ultra-low latency 3D spatial audio processing and competitive gaming headphone EQ tuning.',
    highlights: [
      'Interfaced directly with Windows Core Audio via C# COM interop (IPolicyConfig, WAVEFORMATEX) for low-level endpoint format control and processing period tuning.',
      'Architected a dual-process bridge pairing compiled native C# audio binaries (AeroSoundEngine.exe) with a sleek Electron desktop control studio.',
      'Designed gaming-oriented spatial audio presets and custom headphone equalization profiles with instant real-time switching.',
    ],
    architecture: [
      'Native C# Windows Core Audio COM Interop Engine',
      'Electron Main / Preload IPC Bridge',
      'Real-Time Spatial & Headphone EQ Studio UI',
    ],
    metrics: [
      { label: 'Audio API', value: 'Core Audio' },
      { label: 'Backend', value: 'Native C#' },
      { label: 'Frontend', value: 'Electron' },
    ],
    tags: ['C#', 'Windows COM / WASAPI', 'Electron', 'JavaScript', 'Audio DSP'],
    repoUrl: 'https://github.com/H0NDA99/aerosound-3d-studio',
  },
  {
    id: 'docuinsight-ai',
    title: 'DocuInsight AI',
    subtitle: 'Multi-Format PDF & ZIP Intelligent Document Analyzer',
    category: 'Full-Stack',
    badge: 'Full-Stack GenAI',
    year: '2026',
    accent: 'indigo',
    summary:
      'Full-stack document intelligence platform that ingests single or batch PDFs and nested ZIP archives, extracts structured text, and dispatches analysis through OpenAI GPT-4o or Google Gemini with one-click PDF report exports.',
    highlights: [
      'Built multi-format ingestion pipeline supporting PDF parsing (pdf-parse) and automatic nested ZIP archive extraction (adm-zip) for PDF, TXT, Markdown, and JSON.',
      'Engineered a flexible LLM dispatcher supporting OpenAI, Google Gemini, and a graceful offline heuristic fallback for instant zero-key testing.',
      'Implemented persistent localStorage search history, dark/light theme toggling, and one-click printable PDF export via html2pdf.js.',
    ],
    architecture: [
      'Node.js / Express File Parsing & LLM Dispatcher API',
      'Multi-Provider AI Layer (OpenAI + Gemini + Local Fallback)',
      'React + Vite Drag-and-Drop Dashboard & PDF Exporter',
    ],
    metrics: [
      { label: 'Formats', value: 'PDF + ZIP' },
      { label: 'AI Backends', value: 'GPT / Gemini' },
      { label: 'Export', value: '1-Click PDF' },
    ],
    tags: ['React', 'Node.js', 'Express', 'OpenAI API', 'Gemini API', 'html2pdf.js'],
    repoUrl: 'https://github.com/H0NDA99/docuinsight-ai',
  },
  {
    id: 'spotify-xpui-clone',
    title: 'Spotify Desktop XPUI Reconstruction',
    subtitle: 'Reverse-Engineered Desktop Architecture & Streaming Server',
    category: 'Systems & Desktop',
    badge: 'Reverse Engineering',
    year: '2026',
    accent: 'rose',
    summary:
      'High-fidelity architectural reconstruction of the Spotify Desktop client (XPUI + CEF + Cosmos + PathFinder) informed by reverse-engineering evidence, backed by a custom Node.js HTTP streaming server.',
    highlights: [
      'Reconstructed Spotify Desktop XPUI typography, layout hierarchy, and dynamic artist-color theming from inspected desktop bundle structures.',
      'Built a custom zero-framework Node.js ESM HTTP server handling media metadata, streaming routes, and local asset resolution.',
      'Delivered smooth audio playback, interactive artist profiles, and responsive desktop-grade UI fidelity.',
    ],
    architecture: [
      'Reverse-Engineered XPUI Layout & Asset Mapping',
      'Custom Node.js ESM HTTP Media & Metadata Server',
      'Vanilla JS + CSS3 High-Fidelity Desktop UI',
    ],
    metrics: [
      { label: 'Method', value: 'REA Audit' },
      { label: 'Server', value: 'Node ESM' },
      { label: 'UI', value: 'XPUI Clone' },
    ],
    tags: ['Node.js', 'JavaScript', 'CSS3', 'Reverse Engineering', 'HTTP Streaming'],
    repoUrl: 'https://github.com/H0NDA99/spotify-xpui-clone',
  },
  {
    id: 'clinic-management-system',
    title: 'Clinic Management System',
    subtitle: 'Desktop Healthcare Records & Clinical Operations Suite',
    category: 'Academic & Strategy',
    badge: 'Academic Engineering (CV)',
    year: '2025',
    accent: 'cyan',
    summary:
      'Responsive Java and JavaFX desktop application engineered to streamline patient records management, staff shift scheduling, and daily clinical workflows using clean OOP architecture.',
    highlights: [
      'Designed an intuitive JavaFX graphical user interface optimizing operator navigation and clinical workflow speed.',
      'Applied core Object-Oriented Programming (OOP) design patterns for a clean, modular, and maintainable codebase.',
      'Participated in end-to-end user testing and iterative debugging to enhance runtime performance and stability.',
    ],
    architecture: [
      'JavaFX Modular MVC Desktop Interface',
      'Object-Oriented Domain & Scheduling Layer',
      'Structured Patient & Staff Data Persistence',
    ],
    metrics: [
      { label: 'Language', value: 'Java' },
      { label: 'UI Stack', value: 'JavaFX' },
      { label: 'Paradigm', value: 'Clean OOP' },
    ],
    tags: ['Java', 'JavaFX', 'OOP', 'MySQL', 'SDLC'],
  },
  {
    id: 'fitzone-business-plan',
    title: 'FitZone Startup Business Plan',
    subtitle: 'Market Analysis, Financial Projections & Growth Strategy',
    category: 'Academic & Strategy',
    badge: 'Startup Strategy (CV)',
    year: '2025',
    accent: 'amber',
    summary:
      'Comprehensive, data-backed commercialization strategy and startup business plan for a scalable digital fitness venture, presented to an academic review panel.',
    highlights: [
      'Conducted market demographic research and competitive landscape analysis to identify entry barriers and growth opportunities.',
      'Formulated operational cost models, financial projections, and realistic customer acquisition strategies.',
      'Co-delivered a high-impact strategic presentation detailing commercial viability and execution milestones.',
    ],
    architecture: [
      'Demographic & Competitive Market Analysis',
      'Unit Economics & Financial Projection Model',
      'Go-To-Market & Customer Acquisition Roadmap',
    ],
    metrics: [
      { label: 'Scope', value: 'GTM Plan' },
      { label: 'Format', value: 'Panel Pitch' },
      { label: 'Sector', value: 'FitTech' },
    ],
    tags: ['Market Research', 'Financial Modeling', 'Growth Strategy', 'Presentation'],
  },
];

export interface ServiceOffering {
  id: string;
  title: string;
  turnaround: string;
  summary: string;
  deliverables: string[];
  ctaSubject: string;
}

export const SERVICES: ServiceOffering[] = [
  {
    id: 'landing-pages',
    title: 'High-Converting Landing Pages',
    turnaround: '3–5 Days',
    summary:
      'Fast, responsive React & Tailwind CSS landing pages built for startups, SaaS launches, and local businesses—engineered for mobile speed, clean SEO, and crisp motion.',
    deliverables: [
      'Responsive desktop & mobile layout (React + Tailwind CSS)',
      'On-page SEO, OpenGraph cards, and WCAG AA accessibility',
      'Clean source code + deployment setup (Vercel / GitHub Pages)',
    ],
    ctaSubject: 'Freelance Inquiry: Landing Page Project',
  },
  {
    id: 'fullstack-ai',
    title: 'Full-Stack Web Apps & AI Tools',
    turnaround: '1–3 Weeks',
    summary:
      'End-to-end TypeScript/React frontends connected to FastAPI or Node.js backends, real-time WebSockets, databases, and OpenAI/Gemini or local ONNX AI pipelines.',
    deliverables: [
      'Interactive React + TypeScript dashboard & API integration',
      'FastAPI / Express backend with SQL persistence & auth',
      'Documented architecture and production build handoff',
    ],
    ctaSubject: 'Freelance Inquiry: Full-Stack / AI Web App',
  },
  {
    id: 'security-systems',
    title: 'Security Audits & Desktop Tooling',
    turnaround: 'Scoped per Project',
    summary:
      'Practical security hardening, frontend/backend code reviews, and native Windows desktop utilities built in C#/.NET, Python (PySide6/Qt6), or Electron.',
    deliverables: [
      'Actionable vulnerability & code-quality review report',
      'Remediation patches for auth, input validation & headers',
      'Native desktop or CLI automation tools tailored to workflow',
    ],
    ctaSubject: 'Inquiry: Security Review or Desktop Tool',
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Cybersecurity & Systems',
    icon: 'shield',
    skills: [
      'Endpoint Defense & Telemetry',
      'Network Security Fundamentals',
      'Cryptography Foundations',
      'Vulnerability & Recon Analysis',
      'Reverse Engineering Basics',
      'Windows Core Audio / COM',
      'Secure Software Design',
      'IAM & Cloud Security Concepts',
    ],
  },
  {
    title: 'Languages & Core CS',
    icon: 'code',
    skills: [
      'Java',
      'C++',
      'C# / .NET',
      'Python',
      'TypeScript / JavaScript',
      'SQL (MySQL / PostgreSQL)',
      'HTML5 / CSS3',
      'OOP & Data Structures',
    ],
  },
  {
    title: 'AI, ML & Audio DSP',
    icon: 'cpu',
    skills: [
      'ONNX Runtime Inference',
      'Google Gemini SDK',
      'OpenAI API Integration',
      'NumPy & SciPy DSP',
      'PortAudio / Real-Time Audio',
      'Behavioral Anomaly Scoring',
    ],
  },
  {
    title: 'Frameworks & Tooling',
    icon: 'layers',
    skills: [
      'React & Vite',
      'Tailwind CSS',
      'FastAPI & Node.js / Express',
      'PySide6 (Qt6) & JavaFX',
      'Electron',
      'Git & GitHub',
      'SQLAlchemy & MySQL Workbench',
      'SDLC & Systems Analysis',
    ],
  },
];
