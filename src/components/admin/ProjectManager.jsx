import { useState } from 'react';
import { Plus, Pencil, Trash2, X, Loader2 } from 'lucide-react';
import { createProject, updateProject, deleteProject } from '../../services/projectService';

const PROJECT_STATUSES = ['In Development', 'Planned', 'Prototype', 'Active', 'Completed', 'Upcoming'];

const EMPTY_FORM = {
  title: '',
  slug: '',
  category: '',
  summary: '',
  description: '',
  image: '',
  technologies: '',
  highlights: '',
  status: 'In Development',
  featured: false,
  published: true,
};

export default function ProjectManager({ projects, onUpdated }) {
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const openCreate = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError('');
    setShowForm(true);
  };

  const openEdit = (project) => {
    setEditingId(project._id);
    setForm({
      title: project.title || '',
      slug: project.slug || '',
      category: project.category || '',
      summary: project.summary || '',
      description: project.description || '',
      image: project.image || '',
      technologies: (project.technologies || []).join(', '),
      highlights: (project.highlights || []).join('\n'),
      status: project.status || 'In Development',
      featured: Boolean(project.featured),
      published: project.published !== undefined ? Boolean(project.published) : true,
    });
    setError('');
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSaving(true);

    const payload = {
      title: form.title.trim(),
      ...(form.slug.trim() ? { slug: form.slug.trim() } : {}),
      category: form.category.trim(),
      summary: form.summary.trim(),
      description: form.description.trim(),
      image: form.image.trim(),
      technologies: form.technologies
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      highlights: form.highlights
        .split('\n')
        .map((h) => h.trim())
        .filter(Boolean),
      status: form.status,
      featured: form.featured,
      published: form.published,
    };

    try {
      if (editingId) {
        await updateProject(editingId, payload);
      } else {
        await createProject(payload);
      }
      setShowForm(false);
      onUpdated();
    } catch (err) {
      setError(err.message || 'Unable to save project.');
    } finally {
      setSaving(false);
    }
  };

  const handleQuickStatus = async (project, status) => {
    try {
      await updateProject(project._id, { status });
      onUpdated();
    } catch (err) {
      setError(err.message || 'Failed to update project status.');
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete project "${title}"? This action cannot be undone.`)) return;
    try {
      await deleteProject(id);
      onUpdated();
    } catch (err) {
      setError(err.message || 'Unable to delete project.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl font-bold text-white">Projects ({projects.length})</h2>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-1.5 rounded-xl bg-zyra-accent px-4 py-2 text-xs font-semibold text-white shadow-glow"
        >
          <Plus className="h-4 w-4" />
          Add Project
        </button>
      </div>

      {error && !showForm && (
        <p className="rounded-xl border border-rose-400/30 bg-rose-500/10 p-3 text-xs text-rose-200">
          {error}
        </p>
      )}

      {showForm && (
        <form onSubmit={handleSubmit} className="glass-card space-y-4 rounded-2xl p-6">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="font-display text-lg font-semibold text-white">
              {editingId ? 'Edit Project' : 'New Project'}
            </h3>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-lg p-1 text-slate-400 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs text-slate-300">Project Title *</label>
              <input
                required
                value={form.title}
                onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                className="w-full rounded-xl border border-white/15 bg-navy-900 px-3.5 py-2.5 text-sm text-white focus:border-cyanbrand-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-slate-300">
                Slug (optional, auto-generated)
              </label>
              <input
                value={form.slug}
                onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))}
                placeholder="ai-healthcare-monitoring"
                className="w-full rounded-xl border border-white/15 bg-navy-900 px-3.5 py-2.5 text-sm text-white focus:border-cyanbrand-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-slate-300">Category *</label>
              <input
                required
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                placeholder="AI Healthcare"
                className="w-full rounded-xl border border-white/15 bg-navy-900 px-3.5 py-2.5 text-sm text-white focus:border-cyanbrand-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-slate-300">Development Status</label>
              <select
                value={form.status}
                onChange={(e) => setForm((p) => ({ ...p, status: e.target.value }))}
                className="w-full rounded-xl border border-white/15 bg-navy-900 px-3.5 py-2.5 text-sm text-white focus:border-cyanbrand-400 focus:outline-none"
              >
                {PROJECT_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs text-slate-300">Short Summary</label>
            <input
              value={form.summary}
              onChange={(e) => setForm((p) => ({ ...p, summary: e.target.value }))}
              className="w-full rounded-xl border border-white/15 bg-navy-900 px-3.5 py-2.5 text-sm text-white focus:border-cyanbrand-400 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs text-slate-300">Full Description *</label>
            <textarea
              required
              rows={4}
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              className="w-full rounded-xl border border-white/15 bg-navy-900 px-3.5 py-2.5 text-sm text-white focus:border-cyanbrand-400 focus:outline-none"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs text-slate-300">
                Technologies (comma-separated)
              </label>
              <input
                value={form.technologies}
                onChange={(e) => setForm((p) => ({ ...p, technologies: e.target.value }))}
                placeholder="React, Node.js, MongoDB"
                className="w-full rounded-xl border border-white/15 bg-navy-900 px-3.5 py-2.5 text-sm text-white focus:border-cyanbrand-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-slate-300">Image URL or Key</label>
              <input
                value={form.image}
                onChange={(e) => setForm((p) => ({ ...p, image: e.target.value }))}
                placeholder="/images/... or healthcare-wearable"
                className="w-full rounded-xl border border-white/15 bg-navy-900 px-3.5 py-2.5 text-sm text-white focus:border-cyanbrand-400 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs text-slate-300">Highlights (one per line)</label>
            <textarea
              rows={3}
              value={form.highlights}
              onChange={(e) => setForm((p) => ({ ...p, highlights: e.target.value }))}
              className="w-full rounded-xl border border-white/15 bg-navy-900 px-3.5 py-2.5 text-sm text-white focus:border-cyanbrand-400 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-6 text-xs text-slate-300">
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm((p) => ({ ...p, featured: e.target.checked }))}
              />
              Featured Project
            </label>
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(e) => setForm((p) => ({ ...p, published: e.target.checked }))}
              />
              Published on Website
            </label>
          </div>

          {error && (
            <p className="rounded-xl border border-rose-400/30 bg-rose-500/10 p-3 text-xs text-rose-200">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-xl border border-white/15 px-4 py-2 text-xs font-semibold text-slate-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-xl bg-zyra-accent px-5 py-2 text-xs font-semibold text-white"
            >
              {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              {editingId ? 'Save Changes' : 'Create Project'}
            </button>
          </div>
        </form>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {projects.map((project) => (
          <div key={project._id} className="glass-card flex flex-col justify-between rounded-2xl p-5">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-medium text-cyanbrand-300">
                    {project.category}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-semibold text-white">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-400">/{project.slug}</p>
                </div>
                <select
                  value={project.status}
                  onChange={(e) => handleQuickStatus(project, e.target.value)}
                  className="rounded-lg border border-white/15 bg-navy-900 px-2.5 py-1 text-xs text-white focus:border-cyanbrand-400 focus:outline-none"
                >
                  {PROJECT_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
              <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-slate-300">
                {project.summary || project.description}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
              <span className="text-[11px] text-slate-400">
                {project.published ? 'Published' : 'Draft'} &bull;{' '}
                {project.featured ? 'Featured' : 'Standard'}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(project)}
                  className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-2.5 py-1.5 text-xs text-slate-200 hover:bg-white/10"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(project._id, project.title)}
                  className="inline-flex items-center gap-1 rounded-lg border border-rose-400/25 px-2.5 py-1.5 text-xs text-rose-300 hover:bg-rose-500/15"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
