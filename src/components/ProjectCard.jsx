import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Cpu, Layers, HeartPulse, Sparkles } from 'lucide-react';

const STATUS_STYLES = {
  'In Development': 'border-cyanbrand-400/35 bg-cyanbrand-500/15 text-cyanbrand-300',
  Planned: 'border-purplebrand-400/35 bg-purplebrand-500/15 text-purplebrand-300',
  Upcoming: 'border-electric-400/35 bg-electric-500/15 text-electric-300',
  Prototype: 'border-amber-400/35 bg-amber-500/15 text-amber-300',
  Active: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300',
  Completed: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300',
};

function ProjectVisualBanner({ project }) {
  const isHealthcare =
    project.category?.toLowerCase().includes('health') || project.image === 'healthcare-wearable';
  const Icon = isHealthcare ? HeartPulse : project.image === 'future-labs' ? Sparkles : Layers;

  if (project.image && (project.image.startsWith('http') || project.image.startsWith('/'))) {
    return (
      <div className="relative h-48 overflow-hidden rounded-xl border border-white/10">
        <img
          src={project.image}
          alt={`${project.title} project preview`}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div className="relative flex h-44 items-center justify-center overflow-hidden rounded-xl border border-cyanbrand-400/20 bg-gradient-to-br from-navy-800 via-navy-900 to-purplebrand-600/20 p-5">
      <div className="bg-grid-pattern absolute inset-0 opacity-60" />
      <div className="relative flex flex-col items-center gap-2 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyanbrand-500/15 text-cyanbrand-300 ring-1 ring-cyanbrand-400/30">
          <Icon className="h-7 w-7" />
        </div>
        <span className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
          {project.category}
        </span>
      </div>
    </div>
  );
}

export default function ProjectCard({ project, index = 0 }) {
  const statusStyle = STATUS_STYLES[project.status] || STATUS_STYLES['In Development'];

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.06, 0.25) }}
      className="glass-card group flex h-full flex-col justify-between rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-cyanbrand-400/40 hover:shadow-glow"
    >
      <div>
        <ProjectVisualBanner project={project} />

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
            <Cpu className="h-3.5 w-3.5 text-cyanbrand-400" />
            {project.category}
          </span>
          <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusStyle}`}>
            {project.status}
          </span>
        </div>

        <h3 className="mt-3 font-display text-xl font-semibold text-white transition group-hover:text-cyanbrand-300">
          {project.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-300">
          {project.summary || project.description}
        </p>

        {project.technologies?.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/10 bg-navy-900/80 px-2 py-0.5 text-[11px] text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="mt-6 border-t border-white/10 pt-4">
        <Link
          to={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-cyanbrand-300 transition hover:text-white"
        >
          View Project Details
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </motion.article>
  );
}
