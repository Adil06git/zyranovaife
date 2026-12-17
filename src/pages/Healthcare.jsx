import { Link } from 'react-router-dom';
import {
  HeartPulse,
  Activity,
  Waves,
  Thermometer,
  Footprints,
  ShieldAlert,
  BrainCircuit,
  BellRing,
  Smartphone,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import SEO from '../components/SEO';
import SectionTitle from '../components/SectionTitle';
import WearableVisual from '../components/WearableVisual';

const MONITORING_FEATURES = [
  {
    title: 'Heart Rate Monitoring',
    status: 'In Development',
    detail: 'Continuous optical PPG pulse sensing architecture for resting and active heart rate trends.',
    icon: HeartPulse,
  },
  {
    title: 'SpO2 Monitoring',
    status: 'In Development',
    detail: 'Blood oxygen saturation estimation module designed for wellness trend observation.',
    icon: Activity,
  },
  {
    title: 'ECG-Based Monitoring',
    status: 'Planned R&D',
    detail: 'Single-lead biopotential signal capture concept for rhythm waveform visualization.',
    icon: Waves,
  },
  {
    title: 'Body Temperature',
    status: 'In Development',
    detail: 'Skin-surface thermal sensing aimed at detecting subtle baseline temperature shifts.',
    icon: Thermometer,
  },
  {
    title: 'Activity Tracking',
    status: 'In Development',
    detail: 'Multi-axis motion sensing for daily movement, posture, and rest pattern awareness.',
    icon: Footprints,
  },
  {
    title: 'Fall Detection',
    status: 'Prototype',
    detail: 'Accelerometer & gyroscope impact pattern modeling to recognize sudden fall events.',
    icon: ShieldAlert,
  },
  {
    title: 'AI-Assisted Health Analysis',
    status: 'In Development',
    detail: 'Machine learning models researching multi-vital anomaly detection and trend summaries.',
    icon: BrainCircuit,
  },
  {
    title: 'Emergency Notifications',
    status: 'Planned',
    detail: 'Automated escalation concept to alert designated family members or care contacts.',
    icon: BellRing,
  },
  {
    title: 'Connected Healthcare Application',
    status: 'In Development',
    detail: 'Mobile companion app displaying unified telemetry, historical charts, and alert rules.',
    icon: Smartphone,
  },
];

const ROADMAP = [
  {
    phase: 'Phase 1 · Architecture & Sensor Research',
    state: 'Completed / Ongoing',
    summary:
      'Wearable hardware architecture definition, multi-sensor telemetry schema design, and cloud ingestion blueprint.',
  },
  {
    phase: 'Phase 2 · Prototype & Companion App',
    state: 'In Development',
    summary:
      'Developing wearable prototype hardware integrations, BLE sync protocols, and the connected React/mobile dashboard.',
  },
  {
    phase: 'Phase 3 · AI Signal Modeling & Safety Workflows',
    state: 'Planned',
    summary:
      'Training and evaluating AI-assisted trend models, fall-detection thresholds, and emergency alert orchestration.',
  },
  {
    phase: 'Phase 4 · Validation & Regulatory Readiness',
    state: 'Upcoming',
    summary:
      'Structured testing, security auditing, and formal validation assessments prior to any commercial availability.',
  },
];

export default function Healthcare() {
  return (
    <>
      <SEO
        title="Healthcare Innovation"
        description="Explore ZyranovAI's AI-powered smart health monitoring wearable concept, planned vitals tracking capabilities, AI-assisted analysis, and R&D roadmap."
      />

      <section className="relative overflow-hidden bg-zyra-gradient py-16 sm:py-20">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <SectionTitle
              eyebrow="Flagship Healthcare Innovation"
              title="Redefining Healthcare Through Intelligence."
              subtitle="ZyranovAI is engineering a next-generation AI-assisted wearable health monitoring concept connecting continuous sensor telemetry, intelligent pattern analysis, and rapid care notifications."
            />

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-400/30 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-100">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
              <p>
                <strong>R&amp;D Disclosure:</strong> This wearable ecosystem is currently in active
                research and development. It is not commercially available and does not claim
                clinical validation or medical diagnosis.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <WearableVisual />
          </div>
        </div>
      </section>

      {/* Product Overview & Wearable Design */}
      <section className="border-t border-white/10 bg-navy-950 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="glass-card rounded-2xl p-6">
              <h2 className="font-display text-xl font-bold text-white">Product Overview</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Designed as a lightweight, everyday smart wearable paired with an intelligent cloud
                backend, the ZyranovAI health concept aims to turn passive biometric signals into
                timely, understandable wellness awareness.
              </p>
            </div>
            <div className="glass-card rounded-2xl p-6">
              <h2 className="font-display text-xl font-bold text-white">Wearable Design</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Ergonomic wrist-worn form factor engineered conceptually for all-day comfort,
                low-power BLE connectivity, skin-safe materials, and reliable multi-sensor contact
                for continuous telemetry.
              </p>
            </div>
            <div className="glass-card rounded-2xl p-6">
              <h2 className="font-display text-xl font-bold text-white">
                Emergency Response Concept
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                When fall-detection or severe anomaly thresholds are triggered in our planned
                workflow, the companion system prepares to notify pre-authorized family members or
                care responders with location and summary context.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9 Monitoring Capabilities */}
      <section className="border-t border-white/10 bg-navy-900/50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Planned &amp; In-Development Capabilities"
            title="Integrated Health &amp; AI Monitoring Architecture"
            subtitle="Every capability below is transparently labeled with its current development stage."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MONITORING_FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="glass-card rounded-2xl p-6">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyanbrand-500/15 text-cyanbrand-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-purplebrand-400/30 bg-purplebrand-500/15 px-3 py-1 text-[11px] font-semibold text-purplebrand-300">
                      {item.status}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* AI Analysis & Connected App */}
      <section className="border-t border-white/10 bg-navy-950 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="glass-card rounded-2xl p-8">
            <h2 className="font-display text-2xl font-bold text-white">
              AI-Assisted Analysis Engine
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Instead of overwhelming users with raw sensor numbers, our planned AI layer analyzes
              baseline correlations across heart rate, SpO2, temperature, and motion to surface
              clear wellness observations and early anomaly alerts.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-cyanbrand-400" />
                Personalized baseline trend modeling (in development)
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-cyanbrand-400" />
                Noise filtering for motion-corrupted sensor readings
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-cyanbrand-400" />
                Encrypted telemetry storage with strict privacy controls
              </li>
            </ul>
          </div>

          <div className="glass-card rounded-2xl p-8">
            <h2 className="font-display text-2xl font-bold text-white">
              Connected Mobile Application
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              The companion mobile application bridges the wearable device to a human-friendly
              dashboard for individuals and authorized family caregivers.
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-slate-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-purplebrand-400" />
                Real-time vitals summary &amp; historical trend charts
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-purplebrand-400" />
                Configurable emergency contact &amp; SOS alert preferences
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-purplebrand-400" />
                Designed to pair cleanly with ZyranovAI&apos;s FamCap ecosystem
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Development Roadmap */}
      <section className="border-t border-white/10 bg-navy-900/50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Execution Trajectory"
            title="Development Roadmap"
            subtitle="Structured milestones guiding our AI healthcare wearable from concept architecture toward rigorous testing."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {ROADMAP.map((step) => (
              <div key={step.phase} className="glass-card rounded-2xl p-6">
                <span className="inline-block rounded-full border border-cyanbrand-400/30 bg-cyanbrand-500/10 px-3 py-1 text-[11px] font-semibold text-cyanbrand-300">
                  {step.state}
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-white">{step.phase}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{step.summary}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-cyanbrand-400/25 bg-navy-950/80 p-6">
            <div>
              <h3 className="font-display text-lg font-bold text-white">
                Interested in Research Collaboration or Updates?
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                Connect with our healthcare technology team to discuss partnerships or pilot concepts.
              </p>
            </div>
            <Link
              to="/contact?service=AI%20Healthcare%20Collaboration"
              className="inline-flex items-center gap-2 rounded-xl bg-zyra-accent px-5 py-3 text-sm font-semibold text-white shadow-glow"
            >
              Connect With Our Team
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
