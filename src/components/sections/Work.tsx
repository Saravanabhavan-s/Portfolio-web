'use client';

import { useState, useEffect, useRef, type MouseEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiArrowUpRight, FiX, FiChevronDown, FiTerminal } from 'react-icons/fi';
import { PROJECTS, type Project } from '@/lib/constants';
import { ProjectVisual } from '@/components/shared/ProjectVisuals';
import { ScrollReveal, TextMaskReveal } from '@/components/shared/ScrollReveal';
import { useLenis } from '@/components/shared/LenisProvider';

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Work() {
  const featured = PROJECTS.filter((p) => p.featured);
  const others = PROJECTS.filter((p) => !p.featured);
  const [terminalProject, setTerminalProject] = useState<Project | null>(null);
  const [showOthers, setShowOthers] = useState(false);
  const lenis = useLenis();

  // Lock body scroll when modal is open.
  useEffect(() => {
    if (terminalProject) {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
      lenis?.stop();
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      lenis?.start();
    }

    return () => {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      lenis?.start();
    };
  }, [terminalProject, lenis]);

  // Lenis caches page height — refresh it after the "other projects" list expands/collapses.
  useEffect(() => {
    const t = setTimeout(() => lenis?.resize(), 650);
    return () => clearTimeout(t);
  }, [showOthers, lenis]);

  return (
    <section id="work" className={`relative section-shell ${terminalProject ? 'z-[100]' : 'z-10'}`}>
      <div className="section-container">
        <ScrollReveal variant="fade-up" className="mb-4">
          <span className="text-[11px] font-mono text-text-dim">~/projects</span>
        </ScrollReveal>

        <TextMaskReveal className="mb-8 md:mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-text leading-tight">Featured Projects</h2>
        </TextMaskReveal>

        <ScrollReveal variant="fade-up" className="mb-10 md:mb-12">
          <p className="text-text-muted max-w-2xl leading-8 font-mono text-sm">
            <span className="text-accent">❯</span> Agentic AI, GenAI pipelines and backend systems — click any card to inspect.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {featured.map((project, i) => (
            <ScrollReveal key={project.id} variant="fade-up" delay={(i % 2) * 0.1} className="h-full">
              <FeaturedCard project={project} onInspect={() => setTerminalProject(project)} />
            </ScrollReveal>
          ))}
        </div>

        {others.length > 0 && (
          <div className="mt-10 md:mt-12">
            <button
              onClick={() => setShowOthers((v) => !v)}
              aria-expanded={showOthers}
              className="group inline-flex items-center gap-2 rounded-lg border border-border bg-panel px-4 py-2.5 text-sm font-medium text-text transition-all duration-300 hover:border-border-hover hover:bg-surface"
            >
              {showOthers ? 'Hide Other Projects' : `Show Other Projects (${others.length})`}
              <FiChevronDown className={`w-4 h-4 text-text-muted transition-transform duration-300 ${showOthers ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence initial={false}>
              {showOthers && (
                <motion.div
                  key="others"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className="overflow-hidden"
                >
                  <div className="pt-6 space-y-4">
                    {others.map((project, i) => (
                      <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 16, filter: 'blur(4px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)', transitionEnd: { filter: 'none' } }}
                        transition={{ duration: 0.45, delay: 0.05 + i * 0.06, ease: EASE }}
                      >
                        <OtherCard project={project} />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}
      </div>

      <AnimatePresence>
        {terminalProject && (
          <TerminalOverlay
            project={terminalProject}
            onClose={() => setTerminalProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

/* Cursor-following spotlight on hover (sets CSS vars, no re-render). */
function useSpotlight<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const onMouseMove = (e: MouseEvent<T>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return { ref, onMouseMove };
}

const stop = (e: MouseEvent) => e.stopPropagation();

function TechChips({ tech, max = 4 }: { tech: string[]; max?: number }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tech.slice(0, max).map((t) => (
        <span key={t} className="text-[10.5px] font-mono text-text-muted px-2 py-0.5 rounded border border-border bg-fg/[0.02]">
          {t}
        </span>
      ))}
      {tech.length > max && (
        <span className="text-[10.5px] font-mono text-text-dim px-2 py-0.5 rounded border border-border bg-fg/[0.02]" title={tech.slice(max).join(', ')}>
          +{tech.length - max}
        </span>
      )}
    </div>
  );
}

function FeaturedCard({ project, onInspect }: { project: Project; onInspect: () => void }) {
  const { ref, onMouseMove } = useSpotlight<HTMLElement>();

  return (
    <article
      ref={ref}
      onMouseMove={onMouseMove}
      onClick={onInspect}
      onKeyDown={(e) => { if (e.key === 'Enter' && e.target === e.currentTarget) onInspect(); }}
      tabIndex={0}
      aria-label={`Inspect ${project.title}`}
      className="group relative h-full flex flex-col overflow-hidden rounded-xl border border-border bg-panel cursor-pointer transition-all duration-500 hover:-translate-y-1 hover:border-border-hover hover:shadow-[0_20px_60px_-25px_rgba(200,162,248,0.25)] focus-visible:outline-none focus-visible:border-accent/50"
    >
      {/* spotlight */}
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(420px_circle_at_var(--mx,50%)_var(--my,30%),rgba(200,162,248,0.08),transparent_45%)]" />

      <div className="relative px-4 pt-3.5 pb-1.5 flex items-center justify-between">
        <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-text-dim">{project.id}</span>
        <span className={`text-[9.5px] font-mono ${project.live ? 'text-green-400/80' : 'text-text-dim'}`}>
          {project.live ? '● live' : '○ source'}
        </span>
      </div>

      <div className="relative border-b border-border">
        <ProjectVisual projectId={project.id} />
      </div>

      <div className="relative flex-1 flex flex-col p-5">
        <h3 className="text-xl font-semibold tracking-tight text-text mb-1 transition-colors duration-300 group-hover:text-accent-bright">
          {project.title}
        </h3>
        <p className="text-[11px] font-mono text-accent/70 mb-3">{project.subtitle}</p>
        <p className="text-sm text-text-muted leading-relaxed mb-4">{project.description}</p>

        <ul className="space-y-1.5 mb-5">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-2.5 text-[13px] text-text-muted leading-snug">
              <span className="mt-[7px] w-1 h-1 rounded-full bg-accent/60 shrink-0" />
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-auto">
          <TechChips tech={project.tech} />
          <div className="mt-4 pt-4 border-t border-border flex items-center gap-4">
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer" onClick={stop}
                className="inline-flex items-center gap-1.5 text-[13px] text-text-muted transition-colors hover:text-accent">
                <FiExternalLink className="w-3.5 h-3.5" /> Website
              </a>
            )}
            <a href={project.github} target="_blank" rel="noopener noreferrer" onClick={stop}
              className="inline-flex items-center gap-1.5 text-[13px] text-text-muted transition-colors hover:text-accent">
              <FiGithub className="w-3.5 h-3.5" /> GitHub
            </a>
            <span className="ml-auto inline-flex items-center gap-1.5 text-[11px] font-mono text-accent/70 transition-colors group-hover:text-accent">
              <FiTerminal className="w-3.5 h-3.5" /> inspect
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

function TerminalOverlay({ project, onClose }: { project: Project; onClose: () => void }) {
  const lines = [
    `❯ ./inspect --project="${project.title}"`,
    '[INFO] Locating project data... OK',
    '',
    `NAME:    ${project.title}`,
    `TYPE:    ${project.subtitle}`,
    `STATUS:  ${project.live ? 'Deployed (Live)' : 'Development / Repository only'}`,
    `GITHUB:  ${project.github ? 'Available' : 'Private'}`,
    '',
    '[INFO] Analyzing tech stack...',
    ...project.tech.map((t) => `  [+] Loaded dependency: ${t}`),
    '',
    '[INFO] Fetching core description...',
    ...project.description
      .split('. ')
      .filter((s) => s.trim().length > 0)
      .map((s) => `  > ${s.trim()}${s.trim().endsWith('.') ? '' : '.'}`),
    '',
    ...(project.highlights.length
      ? ['[INFO] Key engineering highlights...', ...project.highlights.map((h) => `  [+] ${h}`), '']
      : []),
    '[INFO] Project analysis complete.',
    '❯ _',
  ];

  const [typedLines, setTypedLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);

  useEffect(() => {
    if (currentLine >= lines.length) {
      return;
    }

    const line = lines[currentLine];

    if (line === '' || line === '❯ _') {
      setTypedLines((prev) => [...prev, line]);
      setCurrentLine((lineIndex) => lineIndex + 1);
      setCurrentChar(0);
      return;
    }

    if (currentChar <= line.length) {
      const delay = line.startsWith('❯') ? 25 : 8;
      const timeout = setTimeout(() => {
        setTypedLines((prev) => {
          const next = [...prev];
          next[currentLine] = line.substring(0, currentChar + 1);
          return next;
        });
        setCurrentChar((charIndex) => charIndex + 1);
      }, currentChar === 0 ? 80 : delay);

      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(() => {
      setCurrentLine((lineIndex) => lineIndex + 1);
      setCurrentChar(0);
    }, 60);

    return () => clearTimeout(timeout);
  }, [currentLine, currentChar, lines]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 md:p-8"
      style={{ touchAction: 'none' }}
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" />
      <motion.div
        initial={{ scale: 0.92, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 10 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="force-dark relative w-full max-w-5xl rounded-xl border border-border bg-panel-deep overflow-hidden shadow-2xl max-h-[calc(100dvh-2rem)] sm:max-h-[calc(100dvh-3rem)] h-[82dvh] sm:h-[75vh] md:h-[650px] flex flex-col"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 sm:px-5 py-3 sm:py-3 border-b border-border shrink-0">
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Mac-style traffic light dots */}
            <div className="flex items-center gap-[7px]">
              <button
                onClick={onClose}
                className="group/dot w-3 h-3 rounded-full bg-[#FF5F57] transition-all hover:brightness-110 flex items-center justify-center"
                aria-label="Close terminal"
              >
                <FiX className="w-2 h-2 text-[#4A0002] opacity-0 group-hover/dot:opacity-100 transition-opacity" />
              </button>
              <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
              <span className="w-3 h-3 rounded-full bg-[#28C840]" />
            </div>
            <span className="text-[10px] sm:text-[11px] font-mono text-text-dim truncate">~/{project.title.toLowerCase().replace(/\s+/g, '-')}</span>
          </div>
          <button onClick={onClose} className="text-text-dim hover:text-text transition-colors sm:hidden">
            <FiX className="w-4 h-4" />
          </button>
        </div>
        <div
          className="p-5 sm:p-6 md:p-8 font-mono text-[11px] sm:text-[13px] md:text-sm leading-[1.8] sm:leading-[1.9] flex-1 overflow-y-auto overscroll-contain break-words"
          data-lenis-prevent="true"
        >
          {typedLines.map((line, i) => (
            <div key={i} className="min-h-[1.5rem]">
              {line.startsWith('❯') ? (
                <span>
                  <span className="text-accent">❯</span>
                  <span className="text-text">{line.slice(1)}</span>
                  {line === '❯ _' && (
                    <span className="inline-block w-2 h-3.5 bg-accent/60 animate-pulse ml-0.5 align-middle" />
                  )}
                </span>
              ) : line.startsWith('  [+]') ? (
                <span className="text-text-muted">{line}</span>
              ) : line.startsWith('NAME:') ? (
                <span className="text-text font-semibold text-sm sm:text-base">{line}</span>
              ) : line.startsWith('TYPE:') ? (
                <span className="text-accent/80 font-semibold">{line}</span>
              ) : line.startsWith('[INFO]') ? (
                <span className="text-accent/50">{line}</span>
              ) : line === '' ? null : (
                <span className="text-text-dim">{line}</span>
              )}
            </div>
          ))}
          {currentLine < lines.length && (
            <span className="inline-block w-2 h-3.5 bg-accent/60 animate-pulse" />
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

function OtherCard({ project }: { project: Project }) {
  const { ref, onMouseMove } = useSpotlight<HTMLAnchorElement>();
  return (
    <a
      ref={ref}
      onMouseMove={onMouseMove}
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block overflow-hidden rounded-xl border border-border bg-panel p-5 transition-all duration-300 hover:border-border-hover hover:bg-panel-hover"
    >
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(360px_circle_at_var(--mx,50%)_var(--my,50%),rgba(200,162,248,0.07),transparent_45%)]" />
      <div className="relative">
        <div className="flex items-start justify-between gap-4 mb-1">
          <h3 className="text-base font-semibold text-text transition-colors group-hover:text-accent-bright">{project.title}</h3>
          <FiArrowUpRight className="w-4 h-4 shrink-0 text-text-dim transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
        </div>
        <p className="text-[11px] font-mono text-accent/60 mb-2.5">{project.subtitle}</p>
        <p className="text-sm text-text-muted leading-relaxed mb-4">{project.description}</p>
        <TechChips tech={project.tech} />
        <div className="mt-4 pt-3.5 border-t border-border flex items-center gap-4 text-[13px] text-text-muted">
          <span className="inline-flex items-center gap-1.5 group-hover:text-text transition-colors"><FiGithub className="w-3.5 h-3.5" /> GitHub</span>
          {project.live && (
            <span
              role="link"
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); window.open(project.live!, '_blank', 'noopener,noreferrer'); }}
              className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
            >
              <FiExternalLink className="w-3.5 h-3.5" /> Website
            </span>
          )}
        </div>
      </div>
    </a>
  );
}
