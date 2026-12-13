'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { FiGithub, FiMail, FiArrowRight, FiArrowUpRight } from 'react-icons/fi';
import { FaXTwitter, FaLinkedinIn } from 'react-icons/fa6';
import { SiLeetcode } from 'react-icons/si';
import { SITE, LINKS, HERO, RESUME_URL, MAIL_TO } from '@/lib/constants';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ActivityHeatmap } from '@/components/shared/ActivityHeatmap';

const TITLES = ['Backend Developer', 'AI Developer', 'System Architect'];

export function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const orbsRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [displayText, setDisplayText] = useState('');
  const [titleIdx, setTitleIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [greeting] = useState(() => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  });

  // Typing effect for the role line
  useEffect(() => {
    const current = TITLES[titleIdx];
    let timeout: ReturnType<typeof setTimeout>;
    if (!isDeleting && displayText === current) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayText === '') {
      timeout = setTimeout(() => {
        setIsDeleting(false);
        setTitleIdx((p) => (p + 1) % TITLES.length);
      }, 180);
    } else {
      timeout = setTimeout(
        () => setDisplayText(isDeleting ? current.substring(0, displayText.length - 1) : current.substring(0, displayText.length + 1)),
        isDeleting ? 35 : 70
      );
    }
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, titleIdx]);

  // GSAP stagger entrance
  useEffect(() => {
    if (reduced || !heroRef.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo('.hero-tag', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, delay: 0.25 })
        .fromTo('.hero-greeting', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5 }, '-=0.35')
        .fromTo('.hero-name', { opacity: 0, y: 28, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.8, clearProps: 'filter' }, '-=0.3')
        .fromTo('.hero-typed', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.45')
        .fromTo('.hero-desc', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.4')
        .fromTo('.hero-btns', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6 }, '-=0.35')
        .fromTo('.hero-edu', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 }, '-=0.35')
        .fromTo('.hero-socials', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 }, '-=0.35')
        .fromTo('.hero-terminal', { opacity: 0, x: 30, scale: 0.97 }, { opacity: 1, x: 0, scale: 1, duration: 0.9 }, 0.55)
        .fromTo('.hero-activity', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.7 }, 1.1);
    }, heroRef);
    return () => ctx.revert();
  }, [reduced]);

  // Mouse parallax on orbs
  useEffect(() => {
    if (reduced) return;
    const handleMouse = (e: MouseEvent) => {
      if (!orbsRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      gsap.to(Array.from(orbsRef.current.children), {
        x: (_i: number) => x * (_i + 1) * 0.4,
        y: (_i: number) => y * (_i + 1) * 0.4,
        duration: 1.2, ease: 'power2.out',
      });
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, [reduced]);

  const scrollTo = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const socials = [
    { icon: FiGithub, href: LINKS.githubProfile, label: 'GitHub' },
    { icon: FaLinkedinIn, href: LINKS.linkedin, label: 'LinkedIn' },
    { icon: SiLeetcode, href: LINKS.leetcode, label: 'LeetCode' },
    { icon: FaXTwitter, href: LINKS.x, label: 'X' },
    { icon: FiMail, href: MAIL_TO, label: 'Email' },
  ];

  const hidden = reduced ? '' : 'opacity-0';

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative min-h-[100svh] flex flex-col justify-center overflow-hidden pt-24 pb-12 lg:pt-20 lg:pb-10"
    >
      {/* Grid background */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(rgba(var(--fg-rgb), 1) 1px, transparent 1px), linear-gradient(90deg, rgba(var(--fg-rgb), 1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse at center, black 40%, transparent 80%)',
        }}
      />

      {/* Background orbs */}
      <div ref={orbsRef} className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 left-[15%] w-64 h-64 md:w-80 md:h-80 rounded-full bg-accent/8 blur-[100px] will-change-transform [transform:translateZ(0)]" style={{ animation: 'float 6s ease-in-out infinite' }} />
        <div className="absolute bottom-1/3 right-[15%] w-48 h-48 md:w-72 md:h-72 rounded-full bg-chart-2/8 blur-[80px] will-change-transform [transform:translateZ(0)]" style={{ animation: 'float 8s ease-in-out infinite', animationDelay: '1s' }} />
      </div>

      <div className="section-container relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] gap-10 lg:gap-12 xl:gap-16 items-center">
          {/* ── Left: identity ── */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <div className={`hero-tag ${hidden} inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-border text-[12.5px] text-text-muted mb-5`}>
              <span className="w-1.5 h-1.5 rounded-full bg-green animate-pulse" />
              {SITE.tagline}
            </div>

            <p className={`hero-greeting ${hidden} text-text-muted text-sm mb-2`}>{greeting} 👋</p>

            <h1 className={`hero-name ${hidden} text-[2.15rem] leading-[1.05] sm:text-6xl lg:text-[3.2rem] xl:text-[3.6rem] font-extrabold tracking-tight mb-4 lg:whitespace-nowrap`}>
              <span className="gradient-text-accent">Saravanabhavan</span>{' '}
              <span className="text-text">S</span>
            </h1>

            <div className={`hero-typed ${hidden} font-mono text-base sm:text-lg text-text mb-4 min-h-[1.75rem]`}>
              <span className="text-accent mr-2">❯</span>
              <span>{displayText}</span>
              <span className="inline-block w-[2px] h-[1.1em] bg-accent ml-0.5 animate-pulse align-middle" />
            </div>

            <p className={`hero-desc ${hidden} text-[15px] text-text-muted max-w-md leading-7`}>
              I architect scalable backend systems and build agentic AI that ships to production.
            </p>

            {/* CTAs */}
            <div className={`hero-btns ${hidden} mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3`}>
              <a
                href="#work"
                onClick={scrollTo('#work')}
                className="group h-11 px-6 rounded-xl bg-accent text-bg font-semibold text-sm inline-flex items-center gap-2 shadow-[0_8px_30px_-10px_var(--color-accent)] hover:brightness-110 transition-all"
              >
                View my work
                <FiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              {RESUME_URL && (
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-11 px-5 rounded-xl border border-accent/40 text-accent font-semibold text-sm inline-flex items-center gap-1.5 hover:bg-accent/10 transition-colors"
                >
                  Resume <FiArrowUpRight className="w-4 h-4" />
                </a>
              )}
              <a
                href="#contact"
                onClick={scrollTo('#contact')}
                className="h-11 px-5 rounded-xl border border-border text-text-muted hover:text-text hover:border-border-hover font-semibold text-sm inline-flex items-center transition-colors"
              >
                Get in touch
              </a>
            </div>

            {/* Education */}
            <p className={`hero-edu ${hidden} mt-7 text-[12px] font-mono text-text-muted leading-6`}>
              <span className="text-text">{HERO.education.college}</span>
              <span className="text-text-dim"> · </span>{HERO.education.degree}
              <span className="text-text-dim"> · </span>{HERO.education.grad}
              <span className="text-text-dim"> · </span><span className="text-accent">{HERO.education.cgpa}</span>
            </p>

            {/* Socials */}
            <div className={`hero-socials ${hidden} mt-4 flex items-center gap-2`}>
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-text-dim hover:text-accent hover:border-accent/40 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <s.icon className="w-[15px] h-[15px]" />
                </a>
              ))}
            </div>
          </div>

          {/* ── Right: live terminal ── */}
          <div className={`hero-terminal ${hidden} w-full max-w-xl mx-auto lg:max-w-none`}>
            <StatusTerminal startDelay={reduced ? 0 : 1300} instant={reduced} />
          </div>
        </div>

        {/* Activity strip */}
        <ActivityHeatmap githubUser={LINKS.githubUser} leetcodeUser="saravana_bhavan" className={`hero-activity ${hidden} mt-10 lg:mt-8`} />
      </div>
    </section>
  );
}

/* ══════════════ Live status terminal ══════════════ */
type Badge = 'ok' | 'grant';
type Line =
  | { kind: 'cmd'; text: string }
  | { kind: 'step'; tag: string; text: string; badge?: Badge }
  | { kind: 'handoff'; text: string };

// The intro runs like an Agent X task: plan → tool calls → policy check → handoff.
const SCRIPT: Line[] = [
  { kind: 'cmd', text: 'agentx run "introduce saravana"' },
  { kind: 'step', tag: 'plan', text: '5 steps' },
  { kind: 'step', tag: 'tool', text: 'fetch_projects → 4 shipped', badge: 'ok' },
  { kind: 'step', tag: 'tool', text: 'fetch_stack → FastAPI · Postgres', badge: 'ok' },
  { kind: 'step', tag: 'tool', text: 'leetcode → 911 solved', badge: 'ok' },
  { kind: 'step', tag: 'eval', text: 'consistency → 364/365 days', badge: 'ok' },
  { kind: 'step', tag: 'policy', text: 'open_to_roles', badge: 'grant' },
  { kind: 'handoff', text: 'awaiting your message' },
];

function StatusTerminal({ startDelay, instant }: { startDelay: number; instant: boolean }) {
  const [line, setLine] = useState(instant ? SCRIPT.length : 0);
  const [chars, setChars] = useState(0);
  const [started, setStarted] = useState(instant);

  useEffect(() => {
    if (instant) return;
    const t = setTimeout(() => setStarted(true), startDelay);
    return () => clearTimeout(t);
  }, [startDelay, instant]);

  useEffect(() => {
    if (!started || line >= SCRIPT.length) return;
    const cur = SCRIPT[line];
    if (cur.kind === 'cmd' && chars < cur.text.length) {
      const t = setTimeout(() => setChars((c) => c + 1), chars === 0 ? 350 : 40);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => { setLine((l) => l + 1); setChars(0); }, cur.kind === 'cmd' ? 350 : 420);
    return () => clearTimeout(t);
  }, [started, line, chars]);

  return (
    <div className="force-dark relative rounded-2xl border border-border bg-panel shadow-[0_24px_60px_-24px_rgba(0,0,0,0.55)] overflow-hidden text-left">
      <div className="pointer-events-none absolute -top-24 -right-24 w-56 h-56 rounded-full bg-accent/10 blur-3xl" />
      <div className="relative flex items-center gap-2 px-4 py-2.5 border-b border-border">
        <span className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        </span>
        <span className="flex-1 text-center text-[11px] font-mono text-text-dim -ml-12">agent-x — run</span>
      </div>
      <div className="relative px-5 py-4 md:px-6 md:py-5 font-mono text-[12px] sm:text-[13px] leading-[1.85] h-[278px] sm:h-[286px]">
        {SCRIPT.slice(0, line).map((l, i) => <TermLine key={i} line={l} />)}
        {line < SCRIPT.length && started && SCRIPT[line].kind === 'cmd' && (
          <div className="text-text"><span className="text-accent mr-2">$</span>{(SCRIPT[line] as { text: string }).text.slice(0, chars)}<Caret /></div>
        )}
        {line < SCRIPT.length && started && SCRIPT[line].kind !== 'cmd' && (
          <div className="text-text-dim"><Spinner /> running…</div>
        )}
        {!started && (
          <div className="text-text"><span className="text-accent mr-2">$</span><Caret /></div>
        )}
      </div>
    </div>
  );
}

const BADGE: Record<Badge, string> = {
  ok: 'text-green-400 bg-green-400/10 border-green-400/25',
  grant: 'text-amber-300 bg-amber-300/10 border-amber-300/25',
};

function TermLine({ line }: { line: Line }) {
  if (line.kind === 'cmd') return <div className="text-text"><span className="text-accent mr-2">$</span>{line.text}</div>;
  if (line.kind === 'handoff') {
    return (
      <a
        href="#contact"
        onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
        className="group block mt-1 text-text"
      >
        <span className="text-accent-bright">→ handoff:</span> <span className="group-hover:text-accent-bright transition-colors">{line.text}</span><Caret />
      </a>
    );
  }
  return (
    <div className="flex items-center gap-2 min-w-0">
      <span className="text-text-dim shrink-0 w-[62px]">[{line.tag}]</span>
      <span className="text-text-muted truncate">{line.text}</span>
      {line.badge && (
        <span className={`shrink-0 ml-auto text-[10px] leading-none px-1.5 py-[3px] rounded border ${BADGE[line.badge]}`}>{line.badge}</span>
      )}
    </div>
  );
}

function Spinner() {
  return <span className="inline-block w-3 h-3 mr-1.5 align-[-2px] rounded-full border-[1.5px] border-accent/30 border-t-accent animate-spin" />;
}

function Caret() {
  return <span className="inline-block w-[7px] h-[14px] bg-accent/70 ml-0.5 align-middle animate-pulse" />;
}
