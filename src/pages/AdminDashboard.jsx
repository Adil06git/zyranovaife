import { useCallback, useEffect, useState } from 'react';
import {
  LayoutDashboard,
  MessageSquare,
  FolderKanban,
  Wrench,
  LogOut,
  RefreshCw,
} from 'lucide-react';
import SEO from '../components/SEO';
import { useAuth } from '../context/AuthContext';
import { fetchAdminOverview } from '../services/adminService';
import { fetchContactInquiries } from '../services/contactService';
import { fetchAllProjectsAdmin } from '../services/projectService';
import { fetchAllServicesAdmin } from '../services/serviceService';
import { LoadingState, ErrorBanner } from '../components/StatusFeedback';
import InquiryManager from '../components/admin/InquiryManager';
import ProjectManager from '../components/admin/ProjectManager';
import ServiceManager from '../components/admin/ServiceManager';

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'inquiries', label: 'Inquiries', icon: MessageSquare },
  { id: 'projects', label: 'Projects', icon: FolderKanban },
  { id: 'services', label: 'Services', icon: Wrench },
];

export default function AdminDashboard() {
  const { admin, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [overview, setOverview] = useState(null);
  const [contacts, setContacts] = useState([]);
  const [projects, setProjects] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboardData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [overviewRes, contactsRes, projectsRes, servicesRes] = await Promise.all([
        fetchAdminOverview(),
        fetchContactInquiries(),
        fetchAllProjectsAdmin(),
        fetchAllServicesAdmin(),
      ]);
      setOverview(overviewRes.data);
      setContacts(contactsRes.data || []);
      setProjects(projectsRes.data || []);
      setServices(servicesRes.data || []);
    } catch (err) {
      setError(err.message || 'Unable to load dashboard resources.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  return (
    <>
      <SEO title="Admin Dashboard" />
      <section className="min-h-[80vh] bg-navy-950 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="glass-card mb-8 flex flex-col justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-cyanbrand-300">
                ZyranovAI Control Center
              </p>
              <h1 className="mt-1 font-display text-2xl font-bold text-white">
                Welcome, {admin?.name || 'Administrator'}
              </h1>
              <p className="text-xs text-slate-400">
                {admin?.email} &bull; Role: {admin?.role}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={loadDashboardData}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-white/10"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Refresh
              </button>
              <button
                type="button"
                onClick={logout}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-2 text-xs font-semibold text-rose-200 hover:bg-rose-500/20"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            </div>
          </div>

          <div className="mb-8 flex flex-wrap gap-2">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                    activeTab === tab.id
                      ? 'bg-zyra-accent text-white shadow-glow'
                      : 'border border-white/10 bg-navy-900/80 text-slate-300 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {loading ? (
            <LoadingState label="Loading administrative records..." />
          ) : error ? (
            <ErrorBanner message={error} onRetry={loadDashboardData} />
          ) : (
            <>
              {activeTab === 'overview' && overview && (
                <div className="space-y-8">
                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="glass-card rounded-2xl p-6">
                      <p className="text-xs uppercase tracking-wider text-slate-400">
                        Total Inquiries
                      </p>
                      <p className="mt-2 font-display text-3xl font-bold text-white">
                        {overview.totalContacts}
                      </p>
                      <p className="mt-1 text-xs text-cyanbrand-300">
                        {overview.newContacts} new pending review
                      </p>
                    </div>
                    <div className="glass-card rounded-2xl p-6">
                      <p className="text-xs uppercase tracking-wider text-slate-400">
                        Total Projects
                      </p>
                      <p className="mt-2 font-display text-3xl font-bold text-white">
                        {overview.totalProjects}
                      </p>
                      <p className="mt-1 text-xs text-purplebrand-300">Portfolio &amp; R&amp;D</p>
                    </div>
                    <div className="glass-card rounded-2xl p-6">
                      <p className="text-xs uppercase tracking-wider text-slate-400">
                        Active Services
                      </p>
                      <p className="mt-2 font-display text-3xl font-bold text-white">
                        {overview.activeServices} / {overview.totalServices}
                      </p>
                      <p className="mt-1 text-xs text-emerald-300">Published to public API</p>
                    </div>
                    <div className="glass-card rounded-2xl p-6">
                      <p className="text-xs uppercase tracking-wider text-slate-400">
                        Security Posture
                      </p>
                      <p className="mt-2 font-display text-xl font-bold text-cyanbrand-300">
                        JWT + MVC Active
                      </p>
                      <p className="mt-1 text-xs text-slate-400">Role: {admin?.role}</p>
                    </div>
                  </div>

                  <div className="glass-card rounded-2xl p-6">
                    <h2 className="font-display text-lg font-bold text-white">
                      Recent Contact Inquiries
                    </h2>
                    {contacts.length === 0 ? (
                      <p className="mt-3 text-sm text-slate-400">No inquiries submitted yet.</p>
                    ) : (
                      <div className="mt-4 divide-y divide-white/10">
                        {contacts.slice(0, 5).map((c) => (
                          <div
                            key={c._id}
                            className="flex flex-col justify-between gap-2 py-3 sm:flex-row sm:items-center"
                          >
                            <div>
                              <p className="text-sm font-semibold text-white">{c.subject}</p>
                              <p className="text-xs text-slate-400">
                                {c.name} ({c.email}) &bull; {c.service}
                              </p>
                            </div>
                            <span className="w-fit rounded-full border border-cyanbrand-400/30 bg-cyanbrand-500/10 px-2.5 py-0.5 text-[11px] font-semibold capitalize text-cyanbrand-300">
                              {c.status}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'inquiries' && (
                <InquiryManager contacts={contacts} onUpdated={loadDashboardData} />
              )}
              {activeTab === 'projects' && (
                <ProjectManager projects={projects} onUpdated={loadDashboardData} />
              )}
              {activeTab === 'services' && (
                <ServiceManager services={services} onUpdated={loadDashboardData} />
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
