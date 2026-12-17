import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEO from '../components/SEO';
import SectionTitle from '../components/SectionTitle';
import ServiceCard from '../components/ServiceCard';
import { LoadingState, ErrorBanner } from '../components/StatusFeedback';
import { useFetchData } from '../hooks/useFetchData';
import { fetchServices } from '../services/serviceService';

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('All');
  const { data: services, loading, error, refetch } = useFetchData(() => fetchServices(), []);

  const categories = useMemo(() => {
    const list = services || [];
    return ['All', ...Array.from(new Set(list.map((s) => s.category)))];
  }, [services]);

  const filteredServices = useMemo(() => {
    const list = services || [];
    if (activeCategory === 'All') return list;
    return list.filter((s) => s.category === activeCategory);
  }, [services, activeCategory]);

  return (
    <>
      <SEO
        title="Services"
        description="Explore ZyranovAI's full-stack technology services: Website Development, Mobile App Development, Website Redesign, Social Media Management, Video Editing, Custom Software, and Cybersecurity & SOC."
      />

      <section className="relative overflow-hidden bg-zyra-gradient py-16 sm:py-20">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Technology &amp; Digital Services"
            title="Engineering Future-Ready Digital Solutions"
            subtitle="From resilient web and mobile engineering to Cybersecurity & SOC, ZyranovAI delivers scalable software and brand growth services backed by clean architecture."
          />
        </div>
      </section>

      <section className="border-t border-white/10 bg-navy-950 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {loading ? (
            <LoadingState label="Loading services from ZyranovAI API..." />
          ) : error ? (
            <ErrorBanner message={error} onRetry={refetch} />
          ) : (
            <>
              <div className="mb-10 flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                      activeCategory === category
                        ? 'bg-zyra-accent text-white shadow-glow'
                        : 'border border-white/15 bg-navy-900/70 text-slate-300 hover:border-cyanbrand-400/40 hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {filteredServices.length === 0 ? (
                <div className="glass-card rounded-2xl p-10 text-center text-slate-300">
                  No active services found in this category yet.
                </div>
              ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {filteredServices.map((service, idx) => (
                    <ServiceCard
                      key={service._id || service.slug}
                      service={service}
                      detailed
                      index={idx}
                    />
                  ))}
                </div>
              )}

              <div className="glass-card mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl p-8 sm:flex-row sm:items-center">
                <div>
                  <h2 className="font-display text-2xl font-bold text-white">
                    Need a Custom Scope or Dedicated Engineering Team?
                  </h2>
                  <p className="mt-2 text-sm text-slate-300">
                    Share your project requirements and our technical lead will prepare a tailored
                    architecture and delivery roadmap.
                  </p>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-zyra-accent px-6 py-3 text-sm font-semibold text-white shadow-glow"
                >
                  Request Consultation
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
