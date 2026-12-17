import { Link } from 'react-router-dom';
import {
  HeartHandshake,
  Target,
  Eye,
  Cpu,
  ShieldCheck,
  Sparkles,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import SEO from '../components/SEO';
import SectionTitle from '../components/SectionTitle';

const CORE_VALUES = [
  {
    title: 'Care-First Engineering',
    description:
      'Every algorithm and interface starts with empathy for patients, families, and everyday users.',
    icon: HeartHandshake,
  },
  {
    title: 'Scientific & Ethical Rigor',
    description:
      'We communicate development stages transparently and never overstate unvalidated clinical claims.',
    icon: ShieldCheck,
  },
  {
    title: 'Architectural Excellence',
    description:
      'Strict separation of concerns, clean MVC patterns, and security-by-design across every deliverable.',
    icon: Cpu,
  },
  {
    title: 'Continuous Innovation',
    description:
      'Applied exploration across Edge AI, connected wearables, full-stack systems, and modern media.',
    icon: Sparkles,
  },
];

export default function About() {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn about ZyranovAI, an emerging AI healthcare and technology startup in Kerala, India driven by innovation, care, and future-ready engineering."
      />

      <section className="relative overflow-hidden bg-zyra-gradient py-16 sm:py-20">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="About ZyranovAI"
            title="Innovation Meets Care."
            subtitle="ZyranovAI is an emerging AI Healthcare and Technology Startup based in Kerala, India, dedicated to building intelligent healthcare concepts and dependable digital technologies."
          />
        </div>
      </section>

      <section className="border-t border-white/10 bg-navy-950 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Company Overview
            </h2>
            <p className="leading-relaxed text-slate-300">
              Founded with the belief that artificial intelligence should serve human wellbeing
              with clarity and safety, ZyranovAI operates at the intersection of{' '}
              <strong className="text-white">AI Healthcare Research</strong> and{' '}
              <strong className="text-white">Full-Stack Technology Delivery</strong>.
            </p>
            <p className="leading-relaxed text-slate-300">
              Our flagship R&amp;D initiative explores a smart wearable health monitoring ecosystem
              designed to track physiological signals and support proactive care. In parallel, our
              engineering studio delivers websites, mobile apps, custom software, digital media, and
              cybersecurity &amp; SOC services to ambitious organizations.
            </p>
            <div className="inline-flex items-center gap-2 rounded-xl border border-cyanbrand-400/25 bg-cyanbrand-500/10 px-4 py-2.5 text-sm text-cyanbrand-300">
              <MapPin className="h-4 w-4" />
              Operating from Kerala, India — Serving Partners Globally
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="glass-card rounded-3xl p-8 text-center">
              <img
                src="/images/ZYRANOV%20Main%20logo.png"
                alt="ZyranovAI Official Logo"
                className="mx-auto h-56 w-56 rounded-2xl object-contain"
              />
              <p className="mt-5 font-display text-lg font-semibold text-white">
                Intelligence That Cares for You.
              </p>
              <p className="mt-1 text-xs uppercase tracking-widest text-cyanbrand-300">
                Build &bull; Create &bull; Edit &bull; Grow &bull; Automate
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-navy-900/50 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="glass-card rounded-2xl p-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-cyanbrand-500/15 text-cyanbrand-300">
              <Target className="h-6 w-6" />
            </div>
            <h2 className="font-display text-2xl font-bold text-white">Our Mission</h2>
            <p className="mt-3 leading-relaxed text-slate-300">
              To pioneer accessible AI-assisted healthcare monitoring concepts while empowering
              businesses with secure, scalable, and human-centered software and digital solutions.
            </p>
          </div>

          <div className="glass-card rounded-2xl p-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-purplebrand-500/15 text-purplebrand-300">
              <Eye className="h-6 w-6" />
            </div>
            <h2 className="font-display text-2xl font-bold text-white">Our Vision</h2>
            <p className="mt-3 leading-relaxed text-slate-300">
              To become a globally respected AI healthcare and technology innovator where proactive
              digital intelligence continuously protects wellbeing and accelerates meaningful growth.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-navy-950 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Principles &amp; Philosophy"
            title="Core Values &amp; Healthcare-First Approach"
            subtitle="How we think about product research, software craftsmanship, and long-term impact."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div key={val.title} className="glass-card rounded-2xl p-6">
                  <Icon className="h-6 w-6 text-cyanbrand-400" />
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">{val.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{val.description}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 grid gap-6 rounded-3xl border border-white/10 bg-navy-900/60 p-8 md:grid-cols-2">
            <div>
              <h3 className="font-display text-xl font-bold text-white">
                Healthcare-First Innovation Philosophy
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Healthcare technology demands heightened responsibility. Our research prioritizes
                privacy-conscious data flows, clear distinction between conceptual R&amp;D and
                validated clinical tools, and intuitive interfaces designed for real families.
              </p>
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-white">Technology Expertise</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Full-stack MERN engineering (MongoDB, Express.js, React, Node.js), mobile
                applications, REST APIs, AI/ML workflows, Cybersecurity &amp; SOC practices, and
                brand-aligned digital media production.
              </p>
              <Link
                to="/contact"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-cyanbrand-300 hover:text-white"
              >
                Partner With Our Team
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
