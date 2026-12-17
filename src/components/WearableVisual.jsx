import { motion } from 'framer-motion';
import {
  Activity,
  HeartPulse,
  Thermometer,
  BellRing,
  Smartphone,
  ShieldAlert,
  BrainCircuit,
} from 'lucide-react';

export default function WearableVisual({ compact = false }) {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="pointer-events-none absolute -inset-6 rounded-3xl bg-gradient-to-tr from-electric-500/20 via-cyanbrand-400/15 to-purplebrand-500/20 blur-2xl" />

      <div className="glass-card relative overflow-hidden rounded-3xl p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-cyanbrand-400" />
            <span className="text-xs font-semibold uppercase tracking-wider text-cyanbrand-300">
              ZyraSense Wearable Concept
            </span>
          </div>
          <span className="rounded-full border border-purplebrand-400/30 bg-purplebrand-500/15 px-2.5 py-0.5 text-[11px] font-medium text-purplebrand-300">
            R&amp;D Prototype Telemetry
          </span>
        </div>

        <div className={`grid gap-4 ${compact ? 'sm:grid-cols-1' : 'sm:grid-cols-5'}`}>
          {/* Wearable Concept Dial */}
          <div
            className={`flex flex-col items-center justify-center rounded-2xl border border-cyanbrand-400/20 bg-navy-950/80 p-5 ${
              compact ? '' : 'sm:col-span-2'
            }`}
          >
            <motion.div
              animate={{ scale: [1, 1.03, 1] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              className="relative flex h-36 w-36 items-center justify-center rounded-full border-4 border-cyanbrand-400/40 bg-gradient-to-b from-navy-800 to-navy-950 shadow-glow"
            >
              <div className="absolute inset-2 rounded-full border border-dashed border-purplebrand-400/35" />
              <div className="text-center">
                <HeartPulse className="mx-auto h-6 w-6 text-cyanbrand-300" />
                <p className="mt-1 font-display text-2xl font-bold text-white">72</p>
                <p className="text-[10px] uppercase tracking-widest text-slate-400">BPM Concept</p>
              </div>
            </motion.div>
            <div className="mt-4 flex items-center gap-2 text-xs text-slate-300">
              <BrainCircuit className="h-4 w-4 text-purplebrand-300" />
              <span>AI Pattern Engine (Planned)</span>
            </div>
          </div>

          {/* Connected Smartphone Dashboard */}
          <div
            className={`flex flex-col justify-between rounded-2xl border border-white/10 bg-navy-900/90 p-4 ${
              compact ? '' : 'sm:col-span-3'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-white">
                <Smartphone className="h-4 w-4 text-cyanbrand-400" />
                Connected Companion App
              </div>
              <span className="text-[11px] text-slate-400">Live Simulation</span>
            </div>

            {/* ECG SVG waveform */}
            <div className="my-3 rounded-xl border border-cyanbrand-400/15 bg-navy-950/80 px-3 py-2">
              <div className="mb-1 flex items-center justify-between text-[10px] text-slate-400">
                <span>ECG Signal Concept</span>
                <span className="text-cyanbrand-300">Continuous</span>
              </div>
              <svg viewBox="0 0 280 48" className="h-11 w-full" aria-hidden="true">
                <path
                  d="M0 24 L38 24 L48 24 L54 14 L60 36 L68 6 L76 42 L84 20 L92 24 L138 24 L148 24 L154 14 L160 36 L168 6 L176 42 L184 20 L192 24 L280 24"
                  fill="none"
                  stroke="#22d3ee"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="animate-ecg"
                />
              </svg>
            </div>

            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
                <div className="flex items-center gap-1.5 text-slate-400">
                  <Activity className="h-3.5 w-3.5 text-cyanbrand-400" />
                  <span>SpO2</span>
                </div>
                <p className="mt-1 font-display text-base font-bold text-white">98%</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
                <div className="flex items-center gap-1.5 text-slate-400">
                  <Thermometer className="h-3.5 w-3.5 text-purplebrand-400" />
                  <span>Temp</span>
                </div>
                <p className="mt-1 font-display text-base font-bold text-white">36.6&deg;C</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
                <div className="flex items-center gap-1.5 text-slate-400">
                  <ShieldAlert className="h-3.5 w-3.5 text-electric-300" />
                  <span>Fall Detect</span>
                </div>
                <p className="mt-1 text-xs font-semibold text-cyanbrand-300">In Development</p>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-2.5">
                <div className="flex items-center gap-1.5 text-slate-400">
                  <BellRing className="h-3.5 w-3.5 text-cyanbrand-300" />
                  <span>Care Alert</span>
                </div>
                <p className="mt-1 text-xs font-semibold text-purplebrand-300">Planned SOS</p>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
          Conceptual R&amp;D visualization. Capabilities shown are planned or in development and are
          not clinically validated medical diagnostics.
        </p>
      </div>
    </div>
  );
}
