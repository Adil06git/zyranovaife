import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Healthcare AI', to: '/healthcare-innovation' },
  { label: 'Services', to: '/services' },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-cyanbrand-400/15 bg-navy-950/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex items-center gap-3 focus:outline-none"
          aria-label="ZyranovAI Home"
        >
          <img
            src="/images/ZYRANOV%20Main%20logo.png"
            alt="ZyranovAI official corporate logo"
            className="h-11 w-11 rounded-lg object-cover ring-1 ring-cyanbrand-400/30"
          />
          <div className="leading-tight">
            <span className="font-display text-lg font-bold tracking-wider text-white">
              ZYRANOV<span className="text-cyanbrand-400">AI</span>
            </span>
            <p className="hidden text-[11px] font-medium tracking-wide text-slate-400 sm:block">
              Intelligence That Cares for You
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
          {navLinks.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-cyanbrand-500/15 text-cyanbrand-300 ring-1 ring-cyanbrand-400/30'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {isAuthenticated && (
            <Link
              to="/admin/dashboard"
              className="inline-flex items-center gap-1.5 rounded-lg border border-purplebrand-400/40 bg-purplebrand-600/15 px-3 py-2 text-xs font-semibold text-purplebrand-300 transition hover:bg-purplebrand-600/25"
            >
              <Shield className="h-3.5 w-3.5" />
              Admin
            </Link>
          )}
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 rounded-lg bg-zyra-accent px-4 py-2 text-sm font-semibold text-white shadow-glow transition hover:opacity-95"
          >
            Start a Project
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-white/10 p-2 text-slate-200 transition hover:bg-white/10 lg:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-navy-900/95 px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-cyanbrand-500/15 text-cyanbrand-300'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            {isAuthenticated && (
              <Link
                to="/admin/dashboard"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg border border-purplebrand-400/30 bg-purplebrand-600/15 px-3.5 py-2.5 text-sm font-medium text-purplebrand-300"
              >
                Admin Dashboard
              </Link>
            )}
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-1.5 rounded-lg bg-zyra-accent px-4 py-2.5 text-sm font-semibold text-white"
            >
              Contact Us
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
