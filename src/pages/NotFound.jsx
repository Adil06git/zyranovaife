import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SEO from '../components/SEO';

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found" />
      <section className="flex min-h-[65vh] items-center justify-center px-4 py-20 text-center">
        <div className="glass-card max-w-lg rounded-3xl p-10">
          <p className="font-display text-5xl font-bold text-cyanbrand-400">404</p>
          <h1 className="mt-3 font-display text-2xl font-bold text-white">Page Not Found</h1>
          <p className="mt-2 text-sm text-slate-300">
            The route you requested could not be located on ZyranovAI.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-zyra-accent px-5 py-3 text-sm font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Return Home
          </Link>
        </div>
      </section>
    </>
  );
}
