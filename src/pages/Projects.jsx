import { useMemo, useState } from 'react';
import SEO from '../components/SEO';
import SectionTitle from '../components/SectionTitle';
import ProjectCard from '../components/ProjectCard';
import { LoadingState, ErrorBanner } from '../components/StatusFeedback';
import { useFetchData } from '../hooks/useFetchData';
import { fetchProjects } from '../services/projectService';

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { data: projects, loading, error, refetch } = useFetchData(() => fetchProjects(), []);

  const categories = useMemo(() => {
    const list = projects || [];
    return ['All', ...Array.from(new Set(list.map((p) => p.category)))];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const list = projects || [];
    if (selectedCategory === 'All') return list;
    return list.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <>
      <SEO
        title="Projects"
        description="Explore ZyranovAI's innovation portfolio: AI Healthcare Monitoring, Doorzy Local Commerce & Delivery, FamCap Family Connection, and Future Innovations."
      />

      <section className="relative overflow-hidden bg-zyra-gradient py-16 sm:py-20">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Portfolio &amp; R&amp;D"
            title="Initiatives Shaping Tomorrow"
            subtitle="Explore ZyranovAI's active products, research concepts, and upcoming technology platforms dynamically managed through our MVC platform."
          />
        </div>
      </section>

      <section className="border-t border-white/10 bg-navy-950 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {loading ? (
            <LoadingState label="Loading projects from MongoDB..." />
          ) : error ? (
            <ErrorBanner message={error} onRetry={refetch} />
          ) : (
            <>
              <div className="mb-10 flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                      selectedCategory === cat
                        ? 'bg-zyra-accent text-white shadow-glow'
                        : 'border border-white/15 bg-navy-900/70 text-slate-300 hover:border-cyanbrand-400/40 hover:text-white'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {filteredProjects.length === 0 ? (
                <div className="glass-card rounded-2xl p-10 text-center text-slate-300">
                  No published projects found in this category yet.
                </div>
              ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {filteredProjects.map((project, idx) => (
                    <ProjectCard
                      key={project._id || project.slug}
                      project={project}
                      index={idx}
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
