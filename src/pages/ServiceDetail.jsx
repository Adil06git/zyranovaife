import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import SEO from '../components/SEO';
import { LoadingState, ErrorBanner } from '../components/StatusFeedback';
import { useFetchData } from '../hooks/useFetchData';
import { fetchServiceBySlug } from '../services/serviceService';
import { getServiceIcon } from '../utils/iconMap';

export default function ServiceDetail() {
  const { slug } = useParams();
  const { data: service, loading, error, refetch } = useFetchData(
    () => fetchServiceBySlug(slug),
    [slug]
  );

  if (loading) {
    return (
      <section className="mx-auto max-w-5xl px-4 py-20">
        <LoadingState label="Loading service details..." />
      </section>
    );
  }

  if (error || !service) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-20">
        <ErrorBanner message={error || 'Service could not be found.'} onRetry={refetch} />
        <Link
          to="/services"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyanbrand-300"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Services
        </Link>
      </section>
    );
  }

  const Icon = getServiceIcon(service.icon);

  return (
    <>
      <SEO title={service.title} description={service.description} />
      <section className="bg-zyra-gradient py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-cyanbrand-300 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            All Services
          </Link>

          <div className="mt-8 flex items-start gap-5">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-cyanbrand-500/15 text-cyanbrand-300 ring-1 ring-cyanbrand-400/30">
              <Icon className="h-8 w-8" />
            </div>
            <div>
              <span className="inline-block rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
                {service.category}
              </span>
              <h1 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
                {service.title}
              </h1>
            </div>
          </div>

          <p className="mt-6 text-base leading-relaxed text-slate-300 sm:text-lg">
            {service.description}
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {service.features?.length > 0 && (
              <div className="glass-card rounded-2xl p-6">
                <h2 className="font-display text-lg font-semibold text-white">Key Deliverables</h2>
                <ul className="mt-4 space-y-3">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-300">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyanbrand-400" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {service.technologies?.length > 0 && (
              <div className="glass-card rounded-2xl p-6">
                <h2 className="font-display text-lg font-semibold text-white">
                  Technology &amp; Tooling
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-electric-400/25 bg-electric-500/10 px-3 py-1.5 text-xs font-medium text-electric-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-10">
            <Link
              to={`/contact?service=${encodeURIComponent(service.title)}`}
              className="inline-flex items-center gap-2 rounded-xl bg-zyra-accent px-6 py-3.5 text-sm font-semibold text-white shadow-glow"
            >
              Discuss {service.title}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
