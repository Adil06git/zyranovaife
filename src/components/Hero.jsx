import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, ShieldCheck, Cpu } from 'lucide-react';
import WearableVisual from './WearableVisual';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-zyra-gradient pb-20 pt-14 sm:pb-24 sm:pt-20">
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-electric-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-purplebrand-600/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-6"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyanbrand-400/30 bg-cyanbrand-500/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-cyanbrand-300">
            <Sparkles className="h-3.5 w-3.5" />
            Next-Generation AI Healthcare &amp; Technology Company
          </div>

          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            <span className="text-gradient">Intelligence That Cares for You.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Building intelligent healthcare solutions and next-generation digital technologies to
            create a smarter, safer and more connected future.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/healthcare-innovation"
              className="inline-flex items-center gap-2 rounded-xl bg-zyra-accent px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:opacity-95"
            >
              Explore Our Innovation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 rounded-xl border border-cyanbrand-400/35 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-cyanbrand-300 hover:bg-cyanbrand-500/10"
            >
              Discover Our Services
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6 text-xs text-slate-300 sm:text-sm">
            <div className="flex items-center gap-2">
              <Cpu className="h-4 w-4 shrink-0 text-cyanbrand-400" />
              <span>AI Healthcare R&amp;D</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0 text-purplebrand-400" />
              <span>Cybersecurity &amp; SOC</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 shrink-0 text-electric-300" />
              <span>Kerala, India</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="lg:col-span-6"
        >
          <WearableVisual />
        </motion.div>
      </div>
    </section>
  );
}
