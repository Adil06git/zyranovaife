import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  HeartPulse,
  Activity,
  Thermometer,
  Footprints,
  ShieldAlert,
  BrainCircuit,
  BellRing,
  Smartphone,
  Waves,
  ArrowRight,
  Lightbulb,
  Microscope,
  Cpu,
  Users,
  Layers,
  Compass,
} from 'lucide-react';
import SEO from '../components/SEO';
import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import WearableVisual from '../components/WearableVisual';
import ProjectCard from '../components/ProjectCard';
import ServiceCard from '../components/ServiceCard';
import { LoadingState, ErrorBanner } from '../components/StatusFeedback';
import { useFetchData } from '../hooks/useFetchData';
import { fetchProjects } from '../services/projectService';
import { fetchServices } from '../services/serviceService';

const WEARABLE_CAPABILITIES = [
  { label: 'Heart Rate Monitoring', stage: 'In Development', icon: HeartPulse },
  { label: 'SpO2 Monitoring', stage: 'In Development', icon: Activity },
  { label: 'ECG-Based Monitoring', stage: 'Planned R&D', icon: Waves },
  { label: 'Body Temperature', stage: 'In Development', icon: Thermometer },
  { label: 'Activity Tracking', stage: 'In Development', icon: Footprints },
  { label: 'Fall Detection', stage: 'Prototype', icon: ShieldAlert },
  { label: 'AI-Assisted Health Analysis', stage: 'In Development', icon: BrainCircuit },
  { label: 'Emergency Notifications', stage: 'Planned', icon: BellRing },
  { label: 'Connected Healthcare Application', stage: 'In Development', icon: Smartphone },
];

const WHY_CHOOSE_US = [
  {
    title: 'Innovation-Driven Approach',
    description:
      'We combine foundational software engineering with forward-looking R&D to solve real-world challenges.',
    icon: Lightbulb,
  },
  {
    title: 'Healthcare-Focused Research',
    description:
      'Human-centered research exploring AI-assisted wellness monitoring and responsive care ecosystems.',
    icon: Microscope,
  },
  {
    title: 'Modern Technology',
    description:
      'Built on proven MERN, cloud-native, mobile, and security-hardened architectures without legacy bloat.',
    icon: Cpu,
  },
  {
    title: 'Client-Centric Solutions',
    description:
      'Transparent collaboration, structured milestones, and tailored digital products aligned with your goals.',
    icon: Users,
  },
  {
    title: 'Scalable Digital Products',
    description:
      'Clean MVC architecture and modular codebases designed to scale smoothly from MVP to enterprise load.',
    icon: Layers,
  },
  {
    title: 'Future-Ready Thinking',
    description:
      'Every system is crafted with maintainability, cybersecurity readiness, and emerging AI integration in mind.',
    icon: Compass,
  },
];

export default function Home() {
  const {
    data: projects,
    loading: projectsLoading,
    error: projectsError,
    refetch: refetchProjects,
  } = useFetchData(() => fetchProjects(), []);

  const {
    data: services,
    loading: servicesLoading,
    error: servicesError,
    refetch: refetchServices,
  } = useFetchData(() => fetchServices(), []);

  return (
    <>
      <SEO />
      <Hero />

      {/* About Section */}
      <section className="border-t border-white/10 bg-navy-900/50 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <SectionTitle
              eyebrow="About ZyranovAI"
              title="Engineering Tomorrow. Improving Lives."
              subtitle="Headquartered in Kerala, India, ZyranovAI is an emerging AI healthcare and technology startup uniting intelligent health-tech research with high-craft software engineering."
            />
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="glass-card rounded-2xl p-5">
                <h3 className="font-display text-base font-semibold text-cyanbrand-300">
                  Our Mission
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  To build trustworthy, AI-assisted healthcare concepts and dependable digital
                  platforms that empower individuals, clinicians, and growing businesses.
                </p>
              </div>
              <div className="glass-card rounded-2xl p-5">
                <h3 className="font-display text-base font-semibold text-purplebrand-300">
                  Our Vision
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  A connected future where proactive health intelligence and resilient technology
                  work seamlessly together to safeguard lives.
                </p>
              </div>
            </div>
            <div className="mt-7">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-cyanbrand-300 transition hover:text-white"
              >
                Read Our Full Story
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="glass-card relative overflow-hidden rounded-3xl p-8 text-center">
              <img
                src="/images/ZYRANOV%20Main%20logo.png"
                alt="ZyranovAI brand emblem"
                loading="lazy"
                className="mx-auto h-52 w-52 rounded-2xl object-contain shadow-glow"
              />
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                <span className="rounded-full border border-cyanbrand-400/30 bg-cyanbrand-500/10 px-3 py-1 text-xs font-medium text-cyanbrand-300">
                  AI Healthcare Startup
                </span>
                <span className="rounded-full border border-electric-400/30 bg-electric-500/10 px-3 py-1 text-xs font-medium text-electric-300">
                  Innovation Meets Care
                </span>
                <span className="rounded-full border border-purplebrand-400/30 bg-purplebrand-500/10 px-3 py-1 text-xs font-medium text-purplebrand-300">
                  Future-Ready Technology
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Healthcare Innovation Section */}
      <section className="border-t border-white/10 bg-navy-950 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionTitle
                eyebrow="Flagship R&D Concept"
                title="Redefining Healthcare Through Intelligence."
                subtitle="Our flagship AI-powered smart health monitoring wearable concept brings multi-sensor telemetry, AI-assisted wellness insights, and connected caregiver alerts into one unified ecosystem."
              />

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {WEARABLE_CAPABILITIES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-navy-900/70 px-3.5 py-3"
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="h-4 w-4 shrink-0 text-cyanbrand-400" />
                        <span className="text-xs font-medium text-slate-200 sm:text-sm">
                          {item.label}
                        </span>
                      </div>
                      <span className="shrink-0 rounded-full border border-purplebrand-400/25 bg-purplebrand-500/10 px-2 py-0.5 text-[10px] font-semibold text-purplebrand-300">
                        {item.stage}
                      </span>
                    </div>
                  );
                })}
              </div>

              <p className="mt-4 text-xs leading-relaxed text-slate-400">
                Note: All wearable monitoring features and AI-assisted analytics are currently
                planned or in active R&amp;D development and have not undergone clinical validation.
              </p>

              <div className="mt-7">
                <Link
                  to="/healthcare-innovation"
                  className="inline-flex items-center gap-2 rounded-xl bg-zyra-accent px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:opacity-95"
                >
                  Explore Healthcare Architecture
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <WearableVisual />
            </div>
          </div>
        </div>
      </section>

      {/* Our Projects Section (Dynamic from MongoDB) */}
      <section className="border-t border-white/10 bg-navy-900/40 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionTitle
              eyebrow="Innovation Portfolio"
              title="Our Projects"
              subtitle="Live initiatives spanning AI healthcare R&D, hyperlocal commerce, and connected family technology."
            />
            <Link
              to="/projects"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-cyanbrand-300 transition hover:text-white"
            >
              View All Projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10">
            {projectsLoading ? (
              <LoadingState label="Loading projects from database..." />
            ) : projectsError ? (
              <ErrorBanner message={projectsError} onRetry={refetchProjects} />
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {(projects || []).slice(0, 4).map((project, idx) => (
                  <ProjectCard key={project._id || project.slug} project={project} index={idx} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Services Section (Dynamic from MongoDB) */}
      <section className="border-t border-white/10 bg-navy-950 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionTitle
              eyebrow="Technology Services"
              title="End-to-End Digital Engineering"
              subtitle="Alongside our AI healthcare research, ZyranovAI delivers full-cycle software, web, mobile, media, and cybersecurity services."
            />
            <Link
              to="/services"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-cyanbrand-300 transition hover:text-white"
            >
              Explore All Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10">
            {servicesLoading ? (
              <LoadingState label="Loading services from database..." />
            ) : servicesError ? (
              <ErrorBanner message={servicesError} onRetry={refetchServices} />
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {(services || []).map((service, idx) => (
                  <ServiceCard key={service._id || service.slug} service={service} index={idx} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="border-t border-white/10 bg-navy-900/50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Why ZyranovAI"
            title="Built for Precision, Trust &amp; Scale"
            subtitle="We bridge deep technical rigor with human-first empathy across every healthcare concept and client engagement."
            align="center"
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="glass-card rounded-2xl p-6"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-cyanbrand-500/15 text-cyanbrand-300 ring-1 ring-cyanbrand-400/25">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="border-t border-white/10 bg-navy-950 py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="glass-card relative overflow-hidden rounded-3xl p-8 text-center sm:p-12">
            <div className="pointer-events-none absolute -right-12 -top-12 h-52 w-52 rounded-full bg-cyanbrand-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-12 -left-12 h-52 w-52 rounded-full bg-purplebrand-600/20 blur-3xl" />

            <div className="relative">
              <p className="text-xs font-semibold uppercase tracking-widest text-cyanbrand-300">
                Collaborate With ZyranovAI
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
                Have an Idea? Let&apos;s Build the Future Together.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Whether you are exploring AI healthcare partnerships or seeking custom software,
                web, mobile, or cybersecurity expertise, our team in Kerala is ready to connect.
              </p>
              <div className="mt-8 flex justify-center">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-zyra-accent px-7 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:opacity-95"
                >
                  Contact Us
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
