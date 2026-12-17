import { Link } from 'react-router-dom';
import { Mail, MapPin, ArrowUpRight, Lock } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-cyanbrand-400/15 bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <img
                src="/images/ZYRANOV%20Main%20logo.png"
                alt="ZyranovAI corporate brand mark"
                className="h-12 w-12 rounded-lg object-cover ring-1 ring-cyanbrand-400/30"
              />
              <div>
                <p className="font-display text-lg font-bold tracking-wider text-white">
                  ZYRANOV<span className="text-cyanbrand-400">AI</span>
                </p>
                <p className="text-xs text-cyanbrand-300">Intelligence That Cares for You.</p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Next-Generation AI Healthcare &amp; Technology Company building intelligent healthcare
              concepts and resilient digital software solutions.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="rounded-full border border-cyanbrand-400/20 bg-cyanbrand-500/10 px-2.5 py-0.5 text-[11px] font-medium text-cyanbrand-300">
                AI Healthcare Startup
              </span>
              <span className="rounded-full border border-purplebrand-400/20 bg-purplebrand-500/10 px-2.5 py-0.5 text-[11px] font-medium text-purplebrand-300">
                Innovation Meets Care
              </span>
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="transition hover:text-cyanbrand-300">
                  About ZyranovAI
                </Link>
              </li>
              <li>
                <Link to="/healthcare-innovation" className="transition hover:text-cyanbrand-300">
                  Healthcare Innovation
                </Link>
              </li>
              <li>
                <Link to="/projects" className="transition hover:text-cyanbrand-300">
                  Projects &amp; R&amp;D
                </Link>
              </li>
              <li>
                <Link to="/services" className="transition hover:text-cyanbrand-300">
                  Technology Services
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Core Capabilities
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>AI Healthcare Monitoring (R&amp;D)</li>
              <li>Website &amp; Mobile Engineering</li>
              <li>Custom Software Platforms</li>
              <li>Cybersecurity &amp; SOC</li>
              <li>Digital Media &amp; Growth</li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-white">
              Connect
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-cyanbrand-400" />
                <a
                  href="mailto:zyranovai.pvt.ltd@gmail.com"
                  className="break-all transition hover:text-cyanbrand-300"
                >
                  zyranovai.pvt.ltd@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyanbrand-400" />
                <span>Kerala, India</span>
              </li>
            </ul>
            <Link
              to="/contact"
              className="mt-5 inline-flex items-center gap-1.5 rounded-lg border border-cyanbrand-400/30 bg-cyanbrand-500/10 px-4 py-2 text-xs font-semibold text-cyanbrand-300 transition hover:bg-cyanbrand-500/20"
            >
              Get in Touch
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {year} ZyranovAI. All rights reserved. Future-Ready Technology from Kerala, India.
          </p>
          <div className="flex items-center gap-4">
            <Link
              to="/admin/login"
              className="inline-flex items-center gap-1 text-slate-500 transition hover:text-slate-300"
            >
              <Lock className="h-3 w-3" />
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
