'use client';

import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';

/* ══════════════════════════════════════════════
   ACTIVITY — last 12 months of GitHub contributions
   and LeetCode submissions, alone or combined.
   ══════════════════════════════════════════════ */

type Source = 'combined' | 'github' | 'leetcode';
type DayMap = Record<string, number>;

interface LeetCodeData { streak: number; activeDays: number; total: number; days: DayMap }

const LC_ORANGE = '#FFA116';
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const iso = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

/** Quartile-based levels so a 2-commit day and a 20-submission day both read sensibly. */
function levelFn(values: number[]) {
  const nz = values.filter((v) => v > 0).sort((a, b) => a - b);
  if (!nz.length) return () => 0;
  const q = (p: number) => nz[Math.min(nz.length - 1, Math.floor(p * nz.length))];
  const [a, b, c] = [q(0.25), q(0.5), q(0.75)];
  return (v: number) => (v <= 0 ? 0 : v <= a ? 1 : v <= b ? 2 : v <= c ? 3 : 4);
}

/** Longest run of consecutive active days ending today (or yesterday). */
function currentStreak(map: DayMap) {
  const d = new Date();
  if (!map[iso(d)]) d.setDate(d.getDate() - 1);
  let n = 0;
  while (map[iso(d)] > 0) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

export function ActivityHeatmap({ githubUser, leetcodeUser, className = '' }: { githubUser: string; leetcodeUser: string; className?: string }) {
  const [gh, setGh] = useState<DayMap | null>(null);
  const [lc, setLc] = useState<LeetCodeData | null>(null);
  const [ghFailed, setGhFailed] = useState(false);
  const [lcFailed, setLcFailed] = useState(false);
  const [source, setSource] = useState<Source>('combined');

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`https://github-contributions-api.jogruber.de/v4/${githubUser}?y=last`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((j: { contributions: { date: string; count: number }[] }) => {
        const m: DayMap = {};
        j.contributions.forEach((c) => { m[c.date] = c.count; });
        setGh(m);
      })
      .catch((e: unknown) => { if ((e as Error).name !== 'AbortError') setGhFailed(true); });
    fetch('/api/leetcode', { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((j: LeetCodeData) => setLc(j))
      .catch((e: unknown) => { if ((e as Error).name !== 'AbortError') setLcFailed(true); });
    return () => ctrl.abort();
  }, [githubUser]);

  // 53 week-columns ending this week (Sun→Sat).
  const dates = useMemo(() => {
    const end = new Date(); end.setHours(0, 0, 0, 0);
    const start = new Date(end); start.setDate(start.getDate() - 364 - start.getDay());
    const out: string[] = [];
    for (const d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) out.push(iso(d));
    return out;
  }, []);

  const available: Source[] = useMemo(() => {
    const s: Source[] = [];
    if (gh && lc) s.push('combined');
    if (gh) s.push('github');
    if (lc) s.push('leetcode');
    return s;
  }, [gh, lc]);
  const active: Source = available.includes(source) ? source : available[0] ?? 'combined';

  const series: DayMap = useMemo(() => {
    const m: DayMap = {};
    dates.forEach((d) => {
      const g = gh?.[d] ?? 0;
      const l = lc?.days[d] ?? 0;
      m[d] = active === 'github' ? g : active === 'leetcode' ? l : g + l;
    });
    return m;
  }, [dates, gh, lc, active]);

  const level = useMemo(() => levelFn(Object.values(series)), [series]);
  const color = active === 'leetcode' ? LC_ORANGE : 'var(--color-accent)';
  const cellBg = (lv: number) => (lv === 0 ? 'rgba(var(--fg-rgb), 0.07)' : `color-mix(in srgb, ${color} ${[0, 30, 52, 76, 100][lv]}%, transparent)`);

  const weeks = useMemo(() => {
    const out: string[][] = [];
    for (let i = 0; i < dates.length; i += 7) out.push(dates.slice(i, i + 7));
    return out;
  }, [dates]);

  const stats = useMemo(() => {
    const vals = Object.values(series);
    const activeDays = vals.filter((v) => v > 0).length;
    const lcStreak = lc?.streak ?? 0;
    return {
      activeDays,
      consistency: Math.round((activeDays / Math.max(1, vals.length)) * 100),
      streak: active === 'leetcode' ? Math.max(lcStreak, currentStreak(series)) : currentStreak(series),
      total: vals.reduce((a, b) => a + b, 0),
    };
  }, [series, lc, active]);

  if (ghFailed && lcFailed) return null;
  const loading = !available.length;

  const tabs: { id: Source; label: string; icon?: React.ReactNode }[] = [
    { id: 'combined', label: 'Combined' },
    { id: 'github', label: 'GitHub', icon: <FiGithub className="w-3 h-3" /> },
    { id: 'leetcode', label: 'LeetCode', icon: <SiLeetcode className="w-3 h-3" /> },
  ];

  const unit = active === 'github' ? 'contributions' : active === 'leetcode' ? 'submissions' : 'contributions + submissions';

  return (
    <div className={className}>
      {/* Header: tabs + legend */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div className="inline-flex items-center gap-1 rounded-lg border border-border p-0.5" role="tablist">
          {tabs.filter((t) => available.includes(t.id) || loading).map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={active === t.id}
              disabled={loading}
              onClick={() => setSource(t.id)}
              className={`relative inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${active === t.id ? 'text-text' : 'text-text-dim hover:text-text-muted'}`}
            >
              {active === t.id && !loading && (
                <motion.span layoutId="activity-tab" className="absolute inset-0 rounded-md bg-fg/[0.07]" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
              )}
              <span className="relative inline-flex items-center gap-1.5">{t.icon}{t.label}</span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5 text-[10px] font-mono text-text-dim">
          less
          {[0, 1, 2, 3, 4].map((l) => <span key={l} className="w-[9px] h-[9px] rounded-[2px]" style={{ background: cellBg(l) }} />)}
          more
        </div>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-end gap-5 lg:gap-8">
        {/* Heatmap (scrolls on narrow screens, anchored to the latest weeks) */}
        <div className="overflow-x-auto no-scrollbar [direction:rtl] shrink-0 max-w-full" data-lenis-prevent>
          <div className="[direction:ltr] inline-block">
            <div className="flex gap-[3px] mb-1 h-3 text-[9px] font-mono text-text-dim">
              {weeks.map((w, i) => {
                const m = new Date(`${w[0]}T00:00:00`).getMonth();
                const prev = i > 0 ? new Date(`${weeks[i - 1][0]}T00:00:00`).getMonth() : -1;
                return <span key={i} className="w-[10px] shrink-0 overflow-visible whitespace-nowrap">{m !== prev && i < weeks.length - 2 ? MONTHS[m] : ''}</span>;
              })}
            </div>
            <div className="flex gap-[3px]">
              {weeks.map((week, wi) => (
                <div key={wi} className="flex flex-col gap-[3px]">
                  {week.map((d) => {
                    const v = series[d] ?? 0;
                    return (
                      <motion.span
                        key={`${active}-${d}`}
                        title={loading ? undefined : `${v} ${unit} on ${d}`}
                        initial={{ opacity: 0, scale: 0.6 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3, delay: wi * 0.008 }}
                        className="block w-[10px] h-[10px] rounded-[2px]"
                        style={{ background: loading ? 'rgba(var(--fg-rgb), 0.05)' : cellBg(level(v)) }}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Consistency stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2 lg:gap-2.5 flex-1 min-w-0 lg:max-w-[340px]">
          <AnimatePresence mode="popLayout">
            {[
              { k: 'streak', label: 'day streak', value: stats.streak },
              { k: 'active', label: 'active days', value: stats.activeDays },
              { k: 'consistency', label: 'consistency', value: `${stats.consistency}%` },
              { k: 'total', label: active === 'github' ? 'contributions' : active === 'leetcode' ? 'submissions' : 'total activity', value: stats.total.toLocaleString('en-IN') },
            ].map((s) => (
              <motion.div
                key={`${active}-${s.k}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                className="rounded-lg border border-border bg-panel/60 px-2.5 py-2 lg:px-3 lg:py-2.5"
              >
                <div className="text-base lg:text-lg font-semibold leading-none" style={{ color: loading ? undefined : color }}>
                  {loading ? '—' : s.value}
                </div>
                <div className="mt-1 text-[9.5px] lg:text-[10px] font-mono text-text-dim truncate">{s.label}</div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-2.5 flex items-center gap-4 text-[10px] font-mono text-text-dim">
        {gh && <a href={`https://github.com/${githubUser}`} target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">github/{githubUser} ↗</a>}
        {lc && <a href={`https://leetcode.com/u/${leetcodeUser}/`} target="_blank" rel="noopener noreferrer" className="hover:text-[#FFA116] transition-colors">leetcode/{leetcodeUser} ↗</a>}
      </div>
    </div>
  );
}
