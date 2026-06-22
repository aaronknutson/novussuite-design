import { useEffect, useState } from 'react';
import { useCountUp } from './hooks/useCountUp.js';

/* ------------------------------------------------------------------ *
 * The flex layer. Three curated preset accents (Solo tier, §6).
 * Each carries a contrast-safe ramp — amber is light, so its on-accent
 * text flips to near-black to hold the AA floor. We set data-accent on
 * the root AND swap --accent/--accent-hover/--accent-contrast, so every
 * accent utility (which reads var(--accent)) re-skins instantly.
 * ------------------------------------------------------------------ */
const ACCENTS = {
  orange: {
    label: 'Orange',
    swatch: '#D85A30',
    accent: '216 90 48',
    hover: '190 74 38',
    contrast: '255 255 255',
  },
  teal: {
    label: 'Teal',
    swatch: '#1D9E75',
    accent: '29 158 117',
    hover: '15 110 86',
    contrast: '255 255 255',
  },
  amber: {
    label: 'Amber',
    swatch: '#EF9F27',
    accent: '239 159 39',
    hover: '205 130 22',
    contrast: '20 26 34',
  },
};

/* ------------------------------------------------------------------ *
 * Font pairings — swapped at runtime so display/numeral faces can be
 * compared live. Body stays Inter throughout. Archivo uses the variable
 * width axis: 125% font-stretch = Expanded (Machined), normal = Refined.
 * ------------------------------------------------------------------ */
const FONTS = {
  current: {
    label: 'Current',
    summary: 'Space Grotesk / JetBrains Mono / Inter',
    display: "'Space Grotesk', ui-sans-serif, system-ui, sans-serif",
    stretch: 'normal',
    mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace",
  },
  machined: {
    label: 'Machined',
    summary: 'Archivo Expanded / Martian Mono / Inter',
    display: "'Archivo Variable', ui-sans-serif, system-ui, sans-serif",
    stretch: '125%',
    mono: "'Martian Mono', ui-monospace, SFMono-Regular, monospace",
  },
  technical: {
    label: 'Technical',
    summary: 'Saira / IBM Plex Mono / Inter',
    display: "'Saira', ui-sans-serif, system-ui, sans-serif",
    stretch: 'normal',
    mono: "'IBM Plex Mono', ui-monospace, SFMono-Regular, monospace",
  },
  refined: {
    label: 'Refined',
    summary: 'Archivo 600 / JetBrains Mono / Inter',
    display: "'Archivo Variable', ui-sans-serif, system-ui, sans-serif",
    stretch: 'normal',
    mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace",
  },
  engineered: {
    label: 'Engineered',
    summary: 'Archivo 600 / IBM Plex Mono / Inter',
    display: "'Archivo Variable', ui-sans-serif, system-ui, sans-serif",
    stretch: 'normal',
    mono: "'IBM Plex Mono', ui-monospace, SFMono-Regular, monospace",
  },
};

/* --- A machined steel plate. --- */
function Panel({ className = '', children, style }) {
  return (
    <div className={`panel ${className}`} style={style}>
      {children}
    </div>
  );
}

/* --- An eyebrow: mono, uppercase, tracked — structure that reads like a label etched on a panel. --- */
function Eyebrow({ children, className = '' }) {
  return (
    <span
      className={`font-mono text-[11px] uppercase tracking-[0.18em] text-steel-400 dark:text-steel-500 ${className}`}
    >
      {children}
    </span>
  );
}

/* --- A counting readout. Every metric is tabular mono — the instrument move. --- */
function Readout({ value, decimals = 0, prefix = '', suffix = '', className = '' }) {
  const n = useCountUp(value, { decimals });
  const formatted = n.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
  return (
    <span className={`font-mono tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

/* --- Stat card: hairline plate, tight radius, big mono readout, a quiet delta. --- */
function StatCard({ label, value, decimals, prefix, suffix, delta, deltaTone }) {
  const toneClass =
    deltaTone === 'up'
      ? 'text-status-done'
      : deltaTone === 'down'
        ? 'text-danger'
        : 'text-steel-400';
  return (
    <Panel className="panel-tight settle-in flex flex-col gap-3 p-4">
      <Eyebrow>{label}</Eyebrow>
      <Readout
        value={value}
        decimals={decimals}
        prefix={prefix}
        suffix={suffix}
        className="text-3xl font-medium text-steel-900 dark:text-steel-50"
      />
      {/* Descriptive sub-text rides in the body face — mono is reserved for readouts. */}
      <span className={`font-sans text-xs ${toneClass}`}>{delta}</span>
    </Panel>
  );
}

/* --- The signature: a completion ring. Accent stroke, mono readout, sweeps on load. --- */
function Ring({ label, value }) {
  const r = 42;
  const circumference = 2 * Math.PI * r;
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const offset = mounted ? circumference * (1 - value / 100) : circumference;

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative h-28 w-28">
        <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
          <circle
            cx="50"
            cy="50"
            r={r}
            fill="none"
            strokeWidth="6"
            className="stroke-steel-200 dark:stroke-steel-800"
          />
          <circle
            cx="50"
            cy="50"
            r={r}
            fill="none"
            strokeWidth="6"
            strokeLinecap="round"
            stroke="rgb(var(--accent))"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{
              transition: 'stroke-dashoffset 1000ms cubic-bezier(0.2, 0, 0, 1)',
            }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <Readout
            value={value}
            suffix="%"
            className="text-xl font-medium text-steel-900 dark:text-steel-50"
          />
        </div>
      </div>
      <Eyebrow>{label}</Eyebrow>
    </div>
  );
}

/* --- A status row: one of the considered work-order colors, never a rainbow. --- */
function StatusRow({ tone, label, count, total }) {
  const dot = {
    open: 'bg-status-open',
    progress: 'bg-status-progress',
    done: 'bg-status-done',
  }[tone];
  const bar = dot;
  const pct = Math.round((count / total) * 100);
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-sm text-steel-700 dark:text-steel-200">
          <span className={`h-2.5 w-2.5 rounded-sm ${dot}`} />
          {label}
        </span>
        <Readout
          value={count}
          className="text-sm font-medium text-steel-900 dark:text-steel-100"
        />
      </div>
      <div className="h-1.5 overflow-hidden rounded-sm bg-steel-200 dark:bg-steel-800">
        <div
          className={`h-full rounded-sm ${bar}`}
          style={{
            width: `${pct}%`,
            transition: 'width 1000ms cubic-bezier(0.2, 0, 0, 1)',
          }}
        />
      </div>
    </div>
  );
}

function FontSwitch({ fontKey, setFontKey }) {
  return (
    <div className="flex items-center gap-2">
      <Eyebrow className="hidden md:inline">Fonts</Eyebrow>
      <div className="flex items-center gap-1 rounded-md border border-steel-200 bg-steel-100 p-1 dark:border-steel-700/70 dark:bg-steel-900">
        {Object.entries(FONTS).map(([key, f]) => {
          const active = key === fontKey;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setFontKey(key)}
              aria-pressed={active}
              title={f.summary}
              className={`rounded-sm px-2.5 py-1 text-xs font-medium transition-colors duration-fast ease-mechanical ${
                active
                  ? ''
                  : 'text-steel-500 hover:text-steel-800 dark:text-steel-400 dark:hover:text-steel-100'
              }`}
              style={
                active
                  ? {
                      backgroundColor: 'rgb(var(--accent))',
                      color: 'rgb(var(--accent-contrast))',
                    }
                  : undefined
              }
            >
              {f.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function AccentSwitch({ accentKey, setAccentKey }) {
  return (
    <div className="flex items-center gap-2">
      <Eyebrow className="hidden sm:inline">Accent</Eyebrow>
      <div className="flex items-center gap-1.5 rounded-md border border-steel-200 bg-steel-100 p-1 dark:border-steel-700/70 dark:bg-steel-900">
        {Object.entries(ACCENTS).map(([key, a]) => {
          const active = key === accentKey;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setAccentKey(key)}
              aria-label={`Use ${a.label} accent`}
              aria-pressed={active}
              title={a.label}
              className="h-6 w-6 rounded-sm ring-offset-1 ring-offset-steel-100 transition-transform duration-fast ease-mechanical hover:scale-110 dark:ring-offset-steel-900"
              style={{
                backgroundColor: a.swatch,
                boxShadow: active
                  ? `0 0 0 2px ${a.swatch}, 0 0 0 4px rgb(var(--accent) / 0.0)`
                  : 'inset 0 1px 0 0 rgb(255 255 255 / 0.25)',
                outline: active ? '2px solid rgb(var(--accent))' : 'none',
                outlineOffset: '2px',
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

function ThemeToggle({ theme, setTheme }) {
  const isDark = theme === 'dark';
  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-pressed={isDark}
      className="flex items-center gap-2 rounded-md border border-steel-200 bg-steel-100 px-3 py-1.5 text-sm text-steel-700 transition-colors duration-fast ease-mechanical hover:bg-steel-200 dark:border-steel-700/70 dark:bg-steel-900 dark:text-steel-200 dark:hover:bg-steel-800"
    >
      <span className="h-2.5 w-2.5 rounded-full bg-steel-400 dark:bg-steel-300" />
      <span className="font-mono text-xs uppercase tracking-[0.14em]">
        {isDark ? 'Dark' : 'Light'}
      </span>
    </button>
  );
}

export default function App() {
  const [accentKey, setAccentKey] = useState('orange');
  const [fontKey, setFontKey] = useState('engineered');
  const [theme, setTheme] = useState('dark');

  // Re-skin: set data-accent on the root and swap the three accent vars.
  useEffect(() => {
    const a = ACCENTS[accentKey];
    const root = document.documentElement;
    root.setAttribute('data-accent', accentKey);
    root.style.setProperty('--accent', a.accent);
    root.style.setProperty('--accent-hover', a.hover);
    root.style.setProperty('--accent-contrast', a.contrast);
  }, [accentKey]);

  // Swap the rendered display/numeral faces; body stays Inter.
  useEffect(() => {
    const f = FONTS[fontKey];
    const root = document.documentElement;
    root.setAttribute('data-fonts', fontKey);
    root.style.setProperty('--font-display', f.display);
    root.style.setProperty('--font-display-stretch', f.stretch);
    root.style.setProperty('--font-mono', f.mono);
    root.style.setProperty(
      '--font-body',
      "'Inter', ui-sans-serif, system-ui, sans-serif"
    );
  }, [fontKey]);

  // Light/dark across the steel ramp.
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const now = '14:22 CT';

  return (
    <div className="min-h-screen">
      {/* --- Control bar: brand + the live flex controls --- */}
      <header className="sticky top-0 z-10 border-b border-steel-200 bg-steel-50/85 backdrop-blur dark:border-steel-800 dark:bg-steel-950/85">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
          <div className="flex items-center gap-3">
            <div
              className="flex h-8 w-8 items-center justify-center rounded text-sm font-medium"
              style={{
                backgroundColor: 'rgb(var(--accent))',
                color: 'rgb(var(--accent-contrast))',
              }}
            >
              N
            </div>
            <span className="font-display text-base font-medium tracking-tight text-steel-900 dark:text-steel-50">
              NovusBoard
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-3">
            <FontSwitch fontKey={fontKey} setFontKey={setFontKey} />
            <AccentSwitch accentKey={accentKey} setAccentKey={setAccentKey} />
            <ThemeToggle theme={theme} setTheme={setTheme} />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-8">
        {/* --- Header in the display face, with the Live telemetry pulse --- */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <Eyebrow>Dispatch · Live ops</Eyebrow>
            <h1 className="font-display text-3xl font-semibold tracking-tight text-steel-900 dark:text-steel-50">
              Today&rsquo;s board
            </h1>
          </div>
          <div className="flex items-center gap-2.5 rounded-md border border-steel-200 bg-white px-3 py-1.5 dark:border-steel-700/70 dark:bg-steel-900">
            <span className="relative flex h-2.5 w-2.5">
              <span
                className="live-ring absolute inline-flex h-full w-full rounded-full"
                style={{ backgroundColor: 'rgb(var(--accent))' }}
              />
              <span
                className="live-core relative inline-flex h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: 'rgb(var(--accent))' }}
              />
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-steel-600 dark:text-steel-300">
              Live
            </span>
            <span className="font-mono text-xs tabular-nums text-steel-400 dark:text-steel-500">
              {now}
            </span>
          </div>
        </div>

        {/* --- Stat row: 4 machined hairline plates, mono readouts counting up --- */}
        <section className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard label="Open jobs" value={27} delta="+4 since 08:00" deltaTone="up" />
          <StatCard
            label="In progress"
            value={14}
            delta="6 crews active"
            deltaTone="flat"
          />
          <StatCard
            label="Completed today"
            value={58}
            delta="+12 vs. yesterday"
            deltaTone="up"
          />
          <StatCard
            label="Revenue today"
            value={12480}
            prefix="$"
            delta="-2% vs. target"
            deltaTone="down"
          />
        </section>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {/* --- The signature: completion rings in the accent --- */}
          <Panel className="settle-in p-6 lg:col-span-2">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex flex-col gap-1">
                <Eyebrow>Performance</Eyebrow>
                <h2 className="font-display text-lg font-medium text-steel-900 dark:text-steel-50">
                  Shift gauges
                </h2>
              </div>
              <Eyebrow>Updated {now}</Eyebrow>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <Ring label="Dispatched" value={86} />
              <Ring label="On-time" value={72} />
              <Ring label="Capacity" value={64} />
            </div>
          </Panel>

          {/* --- Status section: open / in-progress / done --- */}
          <Panel className="settle-in flex flex-col gap-5 p-6">
            <div className="flex flex-col gap-1">
              <Eyebrow>Work orders</Eyebrow>
              <h2 className="font-display text-lg font-medium text-steel-900 dark:text-steel-50">
                Status
              </h2>
            </div>
            <div className="flex flex-col gap-4">
              <StatusRow tone="open" label="Open" count={27} total={99} />
              <StatusRow tone="progress" label="In progress" count={14} total={99} />
              <StatusRow tone="done" label="Done" count={58} total={99} />
            </div>
          </Panel>
        </div>

        {/* --- Buttons: accent (earned) vs steel structure --- */}
        <section className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            className="rounded-md px-4 py-2 text-sm font-medium transition-[background-color,transform] duration-fast ease-mechanical active:scale-[0.98]"
            style={{
              backgroundColor: 'rgb(var(--accent))',
              color: 'rgb(var(--accent-contrast))',
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.backgroundColor = 'rgb(var(--accent-hover))')
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.backgroundColor = 'rgb(var(--accent))')
            }
          >
            Dispatch next job
          </button>
          <button
            type="button"
            className="rounded-md border border-steel-300 bg-transparent px-4 py-2 text-sm font-medium text-steel-700 transition-colors duration-fast ease-mechanical hover:bg-steel-100 active:scale-[0.98] dark:border-steel-600 dark:text-steel-200 dark:hover:bg-steel-800"
          >
            Export shift report
          </button>
          <span className="ml-auto font-mono text-xs tabular-nums text-steel-400 dark:text-steel-600">
            data-accent=&ldquo;{accentKey}&rdquo;
          </span>
        </section>
      </main>
    </div>
  );
}
