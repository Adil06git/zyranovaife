import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Cpu, Layers } from 'lucide-react';
import SEO from '../components/SEO';
import WearableVisual from '../components/WearableVisual';
import { LoadingState, ErrorBanner } from '../components/StatusFeedback';
import { useFetchData } from '../hooks/useFetchData';
import { fetchProjectBySlug } from '../services/projectService';

export default function ProjectDetail() {
  const { slug } = useParams();
  const { data: project, loading, error, refetch } = useFetchData(
    () => fetchProjectBySlug(slug),
    [slug]
  );

  if (loading) {
    return (
      <section className="mx-auto max-w-5xl px-4 py-20">
        <LoadingState label="Loading project details..." />
      </section>
    );
  }

  if (error || !project) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-20">
        <ErrorBanner message={error || 'Project not found.'} onRetry={refetch} />
        <Link
          to="/projects"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyanbrand-300"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>
      </section>
    );
  }

  const hasCustomImage =
    project.image && (project.image.startsWith('http') || project.image.startsWith('/'));

  return (
    <>
      <SEO title={project.title} description={project.summary || project.description} />
      <section className="bg-zyra-gradient py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-cyanbrand-300 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            All Projects
          </Link>

          <div className="mt-8 grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
                  {project.category}
                </span>
                <span className="rounded-full border border-cyanbrand-400/35 bg-cyanbrand-500/15 px-3 py-1 text-xs font-semibold text-cyanbrand-300">
                  {project.status}
                </span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-bold text-white sm:text-5xl">
                {project.title}
              </h1>

              {project.summary && (
                <p className="mt-4 text-lg leading-relaxed text-cyanbrand-200/90">
                  {project.summary}
                </p>
              )}

              <p className="mt-5 whitespace-pre-line text-base leading-relaxed text-slate-300">
                {project.description}
              </p>

              {project.highlights?.length > 0 && (
                <div className="glass-card mt-8 rounded-2xl p-6">
                  <h2 className="font-display text-lg font-semibold text-white">
                    Key Highlights &amp; Scope
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyanbrand-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="space-y-6 lg:col-span-5">
              {hasCustomImage ? (
                <div className="glass-card overflow-hidden rounded-2xl p-2">
                  <img
                    src={project.image}
                    alt={`${project.title} showcase`}
                    className="h-64 w-full rounded-xl object-cover"
                  />
                </div>
              ) : project.slug === 'ai-healthcare-monitoring' ? (
                <WearableVisual compact />
              ) : (
                <div className="glass-card flex h-56 flex-col items-center justify-center rounded-2xl p-6 text-center">
                  <Layers className="h-12 w-12 text-cyanbrand-400" />
                  <p className="mt-3 font-display text-lg font-semibold text-white">
                    {project.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">{project.category}</p>
                </div>
              )}

              {project.technologies?.length > 0 && (
                <div className="glass-card rounded-2xl p-6">
                  <div className="flex items-center gap-2">
                    <Cpu className="h-5 w-5 text-cyanbrand-400" />
                    <h2 className="font-display text-lg font-semibold text-white">
                      Technology Stack
                    </h2>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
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

              <Link
                to={`/contact?service=${encodeURIComponent(project.title)}`}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-zyra-accent px-6 py-3.5 text-sm font-semibold text-white shadow-glow"
              >
                Inquire About This Initiative
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
