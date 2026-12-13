'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/* ══════════════════════════════════════════════
   PROJECT VISUALS — tabbed, animated previews
   Each featured project gets 2–3 views that show
   how the system actually works.
   ══════════════════════════════════════════════ */

const GREEN = '#4ADE80';
const PURPLE = '#C8A2F8';
const CYAN = '#22D3EE';
const AMBER = '#FBBF24';
const RED = '#F87171';
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** Advances a looping step counter every `ms` while `active` (paused for reduced motion). */
function useTicker(steps: number, ms: number, active: boolean) {
  const [step, setStep] = useState(0);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!active || reduced) return;
    const id = setInterval(() => setStep((s) => (s + 1) % steps), ms);
    return () => clearInterval(id);
  }, [steps, ms, active, reduced]);
  return step;
}

/* ─── Window chrome shared by terminal-style views ─── */
function WindowChrome({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="h-full flex flex-col rounded-lg border border-border bg-panel-deep overflow-hidden">
      <div className="flex items-center gap-2 px-3 py-1.5 border-b border-border/70 bg-fg/[0.015]">
        <span className="flex gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#FF5F57]" />
          <span className="w-2 h-2 rounded-full bg-[#FEBC2E]" />
          <span className="w-2 h-2 rounded-full bg-[#28C840]" />
        </span>
        <span className="flex-1 text-center text-[10px] font-mono text-text-muted -ml-8">{title}</span>
      </div>
      <div className="flex-1 min-h-0">{children}</div>
    </div>
  );
}

/* ══════════════ TERMINAL ══════════════ */
type LineKind = 'cmd' | 'out' | 'ok' | 'err' | 'dim' | 'warn';
interface TermLine { k: LineKind; text: string; delay?: number }

const lineColor: Record<LineKind, string> = {
  cmd: 'text-text',
  out: 'text-text-muted',
  ok: 'text-green-400/90',
  err: 'text-red-400/90',
  dim: 'text-text-dim',
  warn: 'text-amber-300/90',
};

function Terminal({ title, lines, active }: { title: string; lines: TermLine[]; active: boolean }) {
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(0);
  const [chars, setChars] = useState(0);

  useEffect(() => {
    if (!active || reduced) return;
    if (shown >= lines.length) {
      const t = setTimeout(() => { setShown(0); setChars(0); }, 2800);
      return () => clearTimeout(t);
    }
    const line = lines[shown];
    if (line.k === 'cmd' && chars < line.text.length) {
      const t = setTimeout(() => setChars((c) => c + 1), chars === 0 ? 420 : 32);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => { setShown((s) => s + 1); setChars(0); }, line.delay ?? (line.k === 'cmd' ? 320 : 240));
    return () => clearTimeout(t);
  }, [active, reduced, shown, chars, lines]);

  const done = reduced ? lines.length : shown;
  const visible: { line: TermLine; partial?: string }[] = lines.slice(0, done).map((line) => ({ line }));
  if (!reduced && shown < lines.length && lines[shown].k === 'cmd') {
    visible.push({ line: lines[shown], partial: lines[shown].text.slice(0, chars) });
  }
  const tail = visible.slice(-7);

  return (
    <WindowChrome title={title}>
      <div className="h-full px-3.5 py-2.5 font-mono text-[10.5px] leading-[1.65] overflow-hidden flex flex-col justify-start">
        {tail.map(({ line, partial }, i) => (
          <div key={`${done}-${i}-${line.text}`} className={`truncate ${lineColor[line.k]}`}>
            {line.k === 'cmd' && <span className="text-accent mr-1.5">$</span>}
            {partial ?? line.text}
            {partial !== undefined && <span className="inline-block w-[6px] h-[11px] bg-accent/70 ml-0.5 align-middle animate-pulse" />}
          </div>
        ))}
        {(reduced || shown >= lines.length) && (
          <div className="text-text"><span className="text-accent mr-1.5">$</span><span className="inline-block w-[6px] h-[11px] bg-accent/70 align-middle animate-pulse" /></div>
        )}
      </div>
    </WindowChrome>
  );
}

/* ══════════════ FLOW (linear pipeline) ══════════════ */
interface FlowNode { label: string; sub?: string; color?: string }

function Flow({ nodes, active, caption }: { nodes: FlowNode[]; active: boolean; caption?: string }) {
  const step = useTicker(nodes.length, 900, active);
  return (
    <div className="h-full flex flex-col items-center justify-center gap-4 px-2">
      <div className="flex items-center w-full justify-center">
        {nodes.map((n, i) => {
          const lit = i === step;
          const c = n.color ?? PURPLE;
          return (
            <div key={n.label} className="flex items-center min-w-0">
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: EASE }}
                className="relative rounded-lg border px-2 py-2 text-center min-w-[54px] transition-all duration-500"
                style={{
                  borderColor: lit ? `${c}90` : 'var(--color-border)',
                  background: lit ? `${c}14` : 'rgba(var(--fg-rgb), 0.015)',
                  boxShadow: lit ? `0 0 18px -4px ${c}80` : 'none',
                }}
              >
                <div className="text-[10px] font-mono font-medium leading-tight" style={{ color: lit ? c : 'var(--color-text)' }}>{n.label}</div>
                {n.sub && <div className="text-[8px] font-mono text-text-dim mt-0.5 uppercase tracking-wider">{n.sub}</div>}
              </motion.div>
              {i < nodes.length - 1 && <Connector color={c} active={active} delay={i * 0.25} />}
            </div>
          );
        })}
      </div>
      {caption && <span className="text-[9.5px] font-mono text-text-dim">{caption}</span>}
    </div>
  );
}

function Connector({ color, active, delay = 0, vertical = false }: { color: string; active: boolean; delay?: number; vertical?: boolean }) {
  return (
    <div className={`relative ${vertical ? 'h-5 w-px mx-auto' : 'w-3 sm:w-4 md:w-3 lg:w-5 h-px'} shrink-0 bg-fg/10 overflow-visible`}>
      {active && (
        <motion.span
          className="absolute w-1.5 h-1.5 rounded-full"
          style={{ background: color, boxShadow: `0 0 8px ${color}`, ...(vertical ? { left: -2.5 } : { top: -2.5 }) }}
          animate={vertical ? { top: ['-10%', '100%'], opacity: [0, 1, 0] } : { left: ['-10%', '100%'], opacity: [0, 1, 0] }}
          transition={{ duration: 1.1, repeat: Infinity, delay, ease: 'easeInOut' }}
        />
      )}
    </div>
  );
}

/* ══════════════ CASHCOMPASS — G-DMAD debate ══════════════ */
const AGENTS = [
  { name: 'Saver', color: GREEN, says: 'save ₹40k/mo → goal' },
  { name: 'Investor', color: CYAN, says: 'SIP 60/40 equity:debt' },
  { name: 'Risk', color: AMBER, says: 'hold 6-mo liquidity floor' },
];

function Debate({ active }: { active: boolean }) {
  const step = useTicker(7, 1000, active); // 0-2 proposals, 3-4 debate, 5-6 verdict
  const consensus = step < 3 ? 0 : step === 3 ? 48 : step === 4 ? 81 : 94;
  return (
    <div className="h-full grid grid-cols-[1fr_auto_1fr] items-center gap-3 px-1">
      <div className="space-y-1.5">
        {AGENTS.map((a, i) => (
          <div key={a.name} className="rounded-md border px-2 py-1.5 transition-all duration-500"
            style={{ borderColor: step >= i ? `${a.color}60` : 'var(--color-border)', background: step >= i ? `${a.color}0d` : 'transparent' }}>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: a.color, opacity: step >= i ? 1 : 0.3 }} />
              <span className="text-[9.5px] font-mono text-text">{a.name}</span>
              <span className="text-[8px] font-mono text-text-dim ml-auto">agent</span>
            </div>
            <AnimatePresence>
              {step >= i && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                  className="text-[8.5px] font-mono mt-0.5 truncate" style={{ color: a.color }}>
                  {a.says}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      <div className="flex flex-col items-center gap-1.5">
        <motion.div
          className="relative rounded-full border border-accent/40 w-[62px] h-[62px] flex flex-col items-center justify-center bg-accent/[0.06]"
          animate={step >= 3 && step <= 4 ? { boxShadow: ['0 0 0px rgba(200,162,248,0)', '0 0 22px rgba(200,162,248,0.45)', '0 0 0px rgba(200,162,248,0)'] } : {}}
          transition={{ duration: 1, repeat: Infinity }}
        >
          <span className="text-[9.5px] font-mono text-accent font-semibold">G-DMAD</span>
          <span className="text-[7.5px] font-mono text-text-dim">{step >= 3 && step <= 4 ? `round ${step - 2}` : 'judge'}</span>
        </motion.div>
        <div className="w-[70px]">
          <div className="h-1 rounded-full bg-fg/5 overflow-hidden">
            <motion.div className="h-full bg-accent" animate={{ width: `${consensus}%` }} transition={{ duration: 0.7, ease: EASE }} />
          </div>
          <div className="text-[8px] font-mono text-text-dim text-center mt-1">consensus {consensus}%</div>
        </div>
      </div>

      <div className="rounded-md border px-2.5 py-2 transition-all duration-500"
        style={{ borderColor: step >= 5 ? `${GREEN}70` : 'var(--color-border)', background: step >= 5 ? `${GREEN}0b` : 'transparent' }}>
        <div className="text-[8px] font-mono text-text-dim uppercase tracking-wider mb-1">recommendation</div>
        {step >= 5 ? (
          <motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-0.5 text-[8.5px] font-mono text-text-muted">
            <li><span className="text-green-400">✓</span> ₹1L buffer locked</li>
            <li><span className="text-green-400">✓</span> ₹32k/mo to goal</li>
            <li><span className="text-green-400">✓</span> ₹8k/mo SIP</li>
          </motion.ul>
        ) : (
          <div className="space-y-1">
            {[70, 55, 62].map((w, i) => <div key={i} className="h-1.5 rounded bg-fg/5 animate-pulse" style={{ width: `${w}%` }} />)}
          </div>
        )}
      </div>
    </div>
  );
}

/* ══════════════ AGENT X — observe/reason/act/verify ring ══════════════ */
const LOOP = [
  { label: 'Observe', sub: 'read_file', color: CYAN },
  { label: 'Reason', sub: 'LLM call', color: PURPLE },
  { label: 'Act', sub: 'write_file', color: AMBER },
  { label: 'Verify', sub: 'run_tests', color: GREEN },
];

function AgentLoop({ active }: { active: boolean }) {
  const step = useTicker(8, 850, active);
  const idx = step % 4;
  const turn = Math.floor(step / 4) + 1;
  const pos = [
    { x: 50, y: 12 }, { x: 86, y: 50 }, { x: 50, y: 88 }, { x: 14, y: 50 },
  ];
  return (
    <div className="h-full relative">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
        <ellipse cx="50" cy="50" rx="36" ry="38" fill="none" stroke="rgba(var(--fg-rgb), 0.08)" strokeWidth="0.4" strokeDasharray="1.5 1.5" vectorEffect="non-scaling-stroke" />
      </svg>
      {active && (
        <motion.div
          className="absolute w-2 h-2 -ml-1 -mt-1 rounded-full"
          style={{ background: LOOP[idx].color, boxShadow: `0 0 10px ${LOOP[idx].color}` }}
          animate={{ left: `${pos[idx].x}%`, top: `${pos[idx].y}%` }}
          transition={{ duration: 0.7, ease: EASE }}
        />
      )}
      {LOOP.map((n, i) => {
        const lit = i === idx;
        return (
          <div key={n.label} className="absolute -translate-x-1/2 -translate-y-1/2 rounded-lg border px-2.5 py-1.5 text-center transition-all duration-500 bg-panel-deep"
            style={{ left: `${pos[i].x}%`, top: `${pos[i].y}%`, borderColor: lit ? `${n.color}90` : 'var(--color-border)', boxShadow: lit ? `0 0 18px -4px ${n.color}` : 'none' }}>
            <div className="text-[10px] font-mono" style={{ color: lit ? n.color : 'var(--color-text)' }}>{n.label}</div>
            <div className="text-[8px] font-mono text-text-dim">{n.sub}</div>
          </div>
        );
      })}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
        <div className="text-[11px] font-mono text-accent font-semibold">agent-x</div>
        <div className="text-[8.5px] font-mono text-text-dim">turn {turn} · {turn === 2 && idx === 3 ? 'task_done ✓' : 'running'}</div>
      </div>
    </div>
  );
}

/* ─── Agent X — provider router ─── */
const PROVIDERS = [
  { name: 'Claude', color: '#E8A27C' },
  { name: 'Gemini', color: CYAN },
  { name: 'GPT', color: GREEN },
  { name: 'Ollama', color: PURPLE },
];

function Providers({ active }: { active: boolean }) {
  const step = useTicker(4, 1300, active);
  return (
    <div className="h-full flex items-center justify-center gap-3 px-2">
      <div className="rounded-lg border border-border px-2.5 py-2 text-center bg-fg/[0.015]">
        <div className="text-[10px] font-mono text-text">Task</div>
        <div className="text-[8px] font-mono text-text-dim">fix bug</div>
      </div>
      <Connector color={PURPLE} active={active} />
      <div className="rounded-lg border border-accent/40 bg-accent/[0.06] px-2.5 py-2 text-center">
        <div className="text-[10px] font-mono text-accent">Registry</div>
        <div className="text-[8px] font-mono text-text-dim">get_client()</div>
      </div>
      <div className="flex flex-col gap-1.5">
        {PROVIDERS.map((p, i) => {
          const lit = i === step;
          return (
            <div key={p.name} className="flex items-center gap-1.5">
              <div className="relative w-5 h-px bg-fg/10">
                {lit && active && (
                  <motion.span className="absolute -top-[2.5px] w-1.5 h-1.5 rounded-full" style={{ background: p.color }}
                    animate={{ left: ['0%', '100%'] }} transition={{ duration: 0.6, repeat: Infinity }} />
                )}
              </div>
              <div className="rounded-md border px-2 py-1 min-w-[64px] flex items-center gap-1.5 transition-all duration-500"
                style={{ borderColor: lit ? `${p.color}90` : 'var(--color-border)', background: lit ? `${p.color}12` : 'transparent' }}>
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: p.color, opacity: lit ? 1 : 0.35 }} />
                <span className="text-[9.5px] font-mono" style={{ color: lit ? p.color : 'var(--color-text-muted)' }}>{p.name}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ══════════════ ECHOSCORE — scorecard ══════════════ */
const METRICS = [
  { label: 'Empathy', value: 86, color: PURPLE },
  { label: 'Professionalism', value: 92, color: CYAN },
  { label: 'Compliance', value: 78, color: AMBER },
  { label: 'Resolution', value: 88, color: GREEN },
];

function Scorecard({ active }: { active: boolean }) {
  const cycle = useTicker(2, 3600, active);
  const overall = Math.round(METRICS.reduce((a, m) => a + m.value, 0) / METRICS.length);
  return (
    <div className="h-full flex items-center gap-4 px-3">
      <div className="relative w-[78px] h-[78px] shrink-0">
        <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
          <circle cx="18" cy="18" r="15.5" fill="none" stroke="rgba(var(--fg-rgb), 0.06)" strokeWidth="2.5" />
          <motion.circle key={cycle} cx="18" cy="18" r="15.5" fill="none" stroke={PURPLE} strokeWidth="2.5" strokeLinecap="round"
            initial={{ pathLength: 0 }} animate={{ pathLength: active ? overall / 100 : 0 }} transition={{ duration: 1.4, ease: EASE }} />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-lg font-semibold text-text leading-none">{overall}</span>
          <span className="text-[8px] font-mono text-text-dim mt-0.5">call score</span>
        </div>
      </div>
      <div className="flex-1 space-y-2">
        {METRICS.map((m, i) => (
          <div key={m.label}>
            <div className="flex justify-between text-[9px] font-mono mb-0.5">
              <span className="text-text-muted">{m.label}</span>
              <span style={{ color: m.color }}>{m.value}</span>
            </div>
            <div className="h-1 rounded-full bg-fg/5 overflow-hidden">
              <motion.div key={cycle} className="h-full rounded-full" style={{ background: m.color }}
                initial={{ width: 0 }} animate={{ width: active ? `${m.value}%` : 0 }} transition={{ duration: 1.1, delay: 0.15 + i * 0.12, ease: EASE }} />
            </div>
          </div>
        ))}
        <div className="text-[8.5px] font-mono text-text-dim pt-0.5">
          <span className="text-amber-300/90">⚑</span> policy §4.2 — disclosure missed · via RAG
        </div>
      </div>
    </div>
  );
}

/* ══════════════ CASEWORKER — referral queue ══════════════ */
type Outcome = 'C' | 'H' | 'B';
const QUEUE: Outcome[] = ['C', 'B', 'H', 'C', 'B', 'B', 'H', 'C', 'B', 'H', 'C', 'B']; // 4 / 3 / 5
const OUTCOME = {
  C: { label: 'completed', color: GREEN },
  H: { label: 'handoff', color: AMBER },
  B: { label: 'block', color: RED },
} as const;

function Queue({ active }: { active: boolean }) {
  const step = useTicker(QUEUE.length + 4, 520, active);
  const processed = Math.min(step, QUEUE.length);
  const counts = { C: 0, H: 0, B: 0 };
  QUEUE.slice(0, processed).forEach((o) => counts[o]++);
  return (
    <div className="h-full flex flex-col justify-center gap-3 px-2">
      <div className="grid grid-cols-6 gap-1.5">
        {QUEUE.map((o, i) => {
          const done = i < processed;
          const current = i === processed && processed < QUEUE.length;
          const c = OUTCOME[o].color;
          return (
            <motion.div key={i}
              className="rounded-md border h-8 flex flex-col items-center justify-center transition-all duration-300"
              style={{
                borderColor: done ? `${c}70` : current ? 'rgba(200,162,248,0.7)' : 'var(--color-border)',
                background: done ? `${c}12` : current ? 'rgba(200,162,248,0.08)' : 'rgba(var(--fg-rgb), 0.015)',
              }}
              animate={current ? { scale: [1, 1.06, 1] } : { scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-[8px] font-mono text-text-dim">REF-{String(i + 1).padStart(2, '0')}</span>
              <span className="text-[7.5px] font-mono" style={{ color: done ? c : 'var(--color-text-dim)' }}>
                {done ? OUTCOME[o].label : current ? 'policy…' : 'queued'}
              </span>
            </motion.div>
          );
        })}
      </div>
      <div className="flex items-center justify-between text-[9px] font-mono">
        <span className="text-text-dim">overnight queue · {processed}/{QUEUE.length}</span>
        <span className="flex gap-3">
          {(Object.keys(OUTCOME) as Outcome[]).map((k) => (
            <span key={k} style={{ color: OUTCOME[k].color }}>{OUTCOME[k].label} {counts[k]}</span>
          ))}
        </span>
      </div>
    </div>
  );
}

/* ─── Caseworker — pipeline with policy gate ─── */
function GatedPipeline({ active }: { active: boolean }) {
  const steps = ['Read referral', 'Fetch history', 'Classify', 'Draft note'];
  const step = useTicker(steps.length + 1, 950, active);
  return (
    <div className="h-full flex flex-col items-center justify-center gap-2.5 px-2">
      <div className="flex items-center">
        {steps.map((s, i) => {
          const lit = i === step;
          const passed = i < step;
          return (
            <div key={s} className="flex items-center">
              <div className="flex flex-col items-center gap-1">
                <span className="text-[7.5px] font-mono px-1.5 rounded border transition-colors duration-300"
                  style={{ color: lit ? AMBER : passed ? GREEN : 'var(--color-text-dim)', borderColor: lit ? `${AMBER}60` : passed ? `${GREEN}40` : 'var(--color-border)' }}>
                  {passed ? 'grant ✓' : lit ? 'checking' : 'gate'}
                </span>
                <div className="rounded-lg border px-2 py-2 text-center min-w-[58px] transition-all duration-500"
                  style={{ borderColor: lit ? `${PURPLE}90` : 'var(--color-border)', background: lit ? `${PURPLE}12` : 'rgba(var(--fg-rgb), 0.015)', boxShadow: lit ? `0 0 16px -4px ${PURPLE}` : 'none' }}>
                  <div className="text-[9.5px] font-mono" style={{ color: lit ? PURPLE : 'var(--color-text)' }}>{s}</div>
                </div>
              </div>
              {i < steps.length - 1 && <div className="mt-4"><Connector color={PURPLE} active={active} delay={i * 0.25} /></div>}
            </div>
          );
        })}
      </div>
      <div className="flex gap-2 mt-1">
        {(Object.keys(OUTCOME) as Outcome[]).map((k) => (
          <span key={k} className="text-[8.5px] font-mono rounded-full border px-2 py-0.5 transition-opacity duration-500"
            style={{ color: OUTCOME[k].color, borderColor: `${OUTCOME[k].color}40`, opacity: step === steps.length ? 1 : 0.4 }}>
            {OUTCOME[k].label}
          </span>
        ))}
      </div>
      <span className="text-[9px] font-mono text-text-dim">policy ACA-2026 · fail-closed</span>
    </div>
  );
}

/* ══════════════ TERMINAL SCRIPTS ══════════════ */
const SCRIPTS: Record<string, { title: string; lines: TermLine[] }> = {
  ledger: {
    title: 'cashcompass — ledger',
    lines: [
      { k: 'cmd', text: 'POST /hurdles  "wedding, Feb 2027"' },
      { k: 'out', text: '→ ONE_TIME_OUTFLOW  amount=₹5L  due=2027-02-14' },
      { k: 'out', text: '→ GOAL              target=₹5L  priority=1' },
      { k: 'out', text: '→ RISK_CONSTRAINT   min_liquidity=₹1L' },
      { k: 'cmd', text: 'UPDATE ledger SET amount=0 WHERE id=142' },
      { k: 'err', text: '✗ rejected: ledger is append-only (trigger)', delay: 600 },
      { k: 'cmd', text: 'GET /state' },
      { k: 'ok', text: '✓ state rebuilt from 143 ledger entries' },
    ],
  },
  agentrun: {
    title: 'agentx — run',
    lines: [
      { k: 'cmd', text: 'agentx run "fix the multiply bug"' },
      { k: 'dim', text: '[turn 1] read_file src/calculator/__init__.py' },
      { k: 'warn', text: '         found: return a*b+1' },
      { k: 'dim', text: '[turn 2] write_file … syntax ✓' },
      { k: 'dim', text: '[turn 3] run_tests', delay: 700 },
      { k: 'ok', text: '         PASSED 42 tests' },
      { k: 'ok', text: '[turn 4] task_done — fixed, all tests green' },
    ],
  },
  livecall: {
    title: 'echoscore — live call',
    lines: [
      { k: 'cmd', text: 'echoscore monitor --call 8812' },
      { k: 'dim', text: '[chunk 1] deepgram → "Hi, I was charged twice…"' },
      { k: 'out', text: '          empathy 0.81  tone: calm' },
      { k: 'dim', text: '[chunk 2] "Let me check that for you right away."' },
      { k: 'out', text: '          professionalism 0.93' },
      { k: 'warn', text: '[rag]     milvus → refund policy §4.2 matched' },
      { k: 'ok', text: '✓ report saved · score 86 · PDF ready' },
    ],
  },
  gate: {
    title: 'caseworker — enforce.py',
    lines: [
      { k: 'cmd', text: 'python -m agent --offline' },
      { k: 'dim', text: 'REF-07  mint grant  step=fetch_history' },
      { k: 'ok', text: '        redeem ✓  history loaded' },
      { k: 'dim', text: 'REF-08  redeem grant (replayed)' },
      { k: 'err', text: '        ✗ denied: grant already used', delay: 600 },
      { k: 'warn', text: 'REF-09  missing consent → handoff' },
      { k: 'ok', text: 'done · completed 4 · handoff 3 · block 5' },
    ],
  },
};

/* ══════════════ REGISTRY ══════════════ */
interface View { label: string; render: (active: boolean) => ReactNode }

function term(id: string) {
  const { title, lines } = SCRIPTS[id];
  return function renderTerminal(active: boolean) {
    return <Terminal title={title} lines={lines} active={active} />;
  };
}

export const PROJECT_VIEWS: Record<string, View[]> = {
  cashcompass: [
    { label: 'Agent Debate', render: (a) => <Debate active={a} /> },
    { label: 'Ledger', render: term('ledger') },
    {
      label: 'Architecture',
      render: (a) => (
        <Flow active={a} caption="life event → primitives → ledger → agents → plan" nodes={[
          { label: 'Event', sub: 'input', color: CYAN },
          { label: 'Primitives', sub: 'compose', color: PURPLE },
          { label: 'Ledger', sub: 'append', color: AMBER },
          { label: 'Agents', sub: 'propose', color: PURPLE },
          { label: 'Plan', sub: 'output', color: GREEN },
        ]} />
      ),
    },
  ],
  agentx: [
    { label: 'Agent Run', render: term('agentrun') },
    { label: 'Loop', render: (a) => <AgentLoop active={a} /> },
    { label: 'Providers', render: (a) => <Providers active={a} /> },
  ],
  echoscore: [
    {
      label: 'Pipeline',
      render: (a) => (
        <Flow active={a} caption="audio → transcript → score → compliance → report" nodes={[
          { label: 'Audio', sub: 'upload', color: CYAN },
          { label: 'Deepgram', sub: 'asr', color: PURPLE },
          { label: 'LLM', sub: 'score', color: PURPLE },
          { label: 'Milvus', sub: 'rag', color: AMBER },
          { label: 'Report', sub: 'mongo', color: GREEN },
        ]} />
      ),
    },
    { label: 'Scorecard', render: (a) => <Scorecard active={a} /> },
    { label: 'Live Call', render: term('livecall') },
  ],
  caseworker: [
    { label: 'Queue', render: (a) => <Queue active={a} /> },
    { label: 'Pipeline', render: (a) => <GatedPipeline active={a} /> },
    { label: 'Policy Gate', render: term('gate') },
  ],
};

/* Renders content at a minimum design width and scales it down to fit narrow cards (mobile). */
const DESIGN_WIDTH = 440;
function FitScale({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const w = entry.contentRect.width;
      setScale(w > 0 && w < DESIGN_WIDTH ? w / DESIGN_WIDTH : 1);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className="relative h-full w-full overflow-hidden">
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={scale < 1
          ? { width: DESIGN_WIDTH, height: `${100 / scale}%`, transform: `scale(${scale})` }
          : { width: '100%', height: '100%' }}
      >
        {children}
      </div>
    </div>
  );
}

/* ══════════════ TABBED CONTAINER ══════════════ */
export function ProjectVisual({ projectId }: { projectId: string }) {
  const views = PROJECT_VIEWS[projectId];
  const [tab, setTab] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  if (!views) return null;

  return (
    <div ref={ref}>
      <div className="flex flex-wrap gap-1.5 px-4 pt-1 pb-3" role="tablist">
        {views.map((v, i) => (
          <button
            key={v.label}
            role="tab"
            aria-selected={tab === i}
            onClick={(e) => { e.stopPropagation(); setTab(i); }}
            className={`text-[10.5px] font-medium px-2.5 py-1 rounded-md border transition-all duration-300 ${
              tab === i
                ? 'border-border-hover bg-fg/[0.06] text-text'
                : 'border-border text-text-muted hover:text-text hover:border-border-hover'
            }`}
          >
            {v.label}
          </button>
        ))}
      </div>
      <div className="force-dark relative h-[200px] mx-4 mb-4 rounded-lg border border-border bg-panel-deep overflow-hidden p-2.5">
        <div className="pointer-events-none absolute inset-0 opacity-40 bg-[linear-gradient(rgba(var(--fg-rgb), 0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(var(--fg-rgb), 0.025)_1px,transparent_1px)] bg-[size:18px_18px]" />
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            className="relative h-full"
            initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)', transitionEnd: { filter: 'none' } }}
            exit={{ opacity: 0, y: -6, filter: 'blur(4px)' }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <FitScale>{views[tab].render(inView)}</FitScale>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
