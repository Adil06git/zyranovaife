import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { getServiceIcon } from '../utils/iconMap';

export default function ServiceCard({ service, detailed = false, index = 0 }) {
  const Icon = getServiceIcon(service.icon);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25) }}
      className="glass-card group flex h-full flex-col justify-between rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-cyanbrand-400/40 hover:shadow-glow"
    >
      <div>
        <div className="mb-5 flex items-center justify-between gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-electric-500/25 via-cyanbrand-500/20 to-purplebrand-500/25 text-cyanbrand-300 ring-1 ring-cyanbrand-400/30">
            <Icon className="h-6 w-6" />
          </div>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-300">
            {service.category}
          </span>
        </div>

        <h3 className="font-display text-xl font-semibold text-white transition group-hover:text-cyanbrand-300">
          {service.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{service.description}</p>

        {service.features?.length > 0 && (
          <ul className="mt-5 space-y-2">
            {(detailed ? service.features : service.features.slice(0, 3)).map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-xs text-slate-300 sm:text-sm">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyanbrand-400" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        )}

        {detailed && service.technologies?.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-1.5">
            {service.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-electric-400/20 bg-electric-500/10 px-2.5 py-1 text-[11px] font-medium text-electric-300"
              >
                {tech}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
        <Link
          to={`/services/${service.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-cyanbrand-300 transition hover:text-cyanbrand-200"
        >
          Service Details
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
        <Link
          to={`/contact?service=${encodeURIComponent(service.title)}`}
          className="text-xs font-semibold text-slate-300 underline decoration-cyanbrand-400/40 underline-offset-4 transition hover:text-white"
        >
          Request Quote
        </Link>
      </div>
    </motion.article>
  );
}
