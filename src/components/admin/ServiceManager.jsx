import { useState } from 'react';
import { Plus, Pencil, Trash2, X, Loader2 } from 'lucide-react';
import { createService, updateService, deleteService } from '../../services/serviceService';

const ICON_OPTIONS = ['Globe', 'Smartphone', 'Sparkles', 'Share2', 'Video', 'Code2', 'ShieldCheck', 'Cpu'];

const EMPTY_FORM = {
  title: '',
  slug: '',
  category: '',
  icon: 'Code2',
  description: '',
  features: '',
  technologies: '',
  isActive: true,
  order: 0,
};

export default function ServiceManager({ services, onUpdated }) {
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const openCreate = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, order: services.length + 1 });
    setError('');
    setShowForm(true);
  };

  const openEdit = (service) => {
    setEditingId(service._id);
    setForm({
      title: service.title || '',
      slug: service.slug || '',
      category: service.category || '',
      icon: service.icon || 'Code2',
      description: service.description || '',
      features: (service.features || []).join('\n'),
      technologies: (service.technologies || []).join(', '),
      isActive: service.isActive !== undefined ? Boolean(service.isActive) : true,
      order: service.order ?? 0,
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
      icon: form.icon,
      description: form.description.trim(),
      features: form.features
        .split('\n')
        .map((f) => f.trim())
        .filter(Boolean),
      technologies: form.technologies
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      isActive: form.isActive,
      order: Number(form.order) || 0,
    };

    try {
      if (editingId) {
        await updateService(editingId, payload);
      } else {
        await createService(payload);
      }
      setShowForm(false);
      onUpdated();
    } catch (err) {
      setError(err.message || 'Unable to save service.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (service) => {
    try {
      await updateService(service._id, { isActive: !service.isActive });
      onUpdated();
    } catch (err) {
      setError(err.message || 'Failed to update service visibility.');
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete service "${title}"? This action cannot be undone.`)) return;
    try {
      await deleteService(id);
      onUpdated();
    } catch (err) {
      setError(err.message || 'Unable to delete service.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl font-bold text-white">Services ({services.length})</h2>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-1.5 rounded-xl bg-zyra-accent px-4 py-2 text-xs font-semibold text-white shadow-glow"
        >
          <Plus className="h-4 w-4" />
          Add Service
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
              {editingId ? 'Edit Service' : 'New Service'}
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
              <label className="mb-1 block text-xs text-slate-300">Service Title *</label>
              <input
                required
                value={form.title}
                onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                className="w-full rounded-xl border border-white/15 bg-navy-900 px-3.5 py-2.5 text-sm text-white focus:border-cyanbrand-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-slate-300">Slug (optional)</label>
              <input
                value={form.slug}
                onChange={(e) => setForm((p) => ({ ...p, slug: e.target.value }))}
                placeholder="website-development"
                className="w-full rounded-xl border border-white/15 bg-navy-900 px-3.5 py-2.5 text-sm text-white focus:border-cyanbrand-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-slate-300">Category *</label>
              <input
                required
                value={form.category}
                onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
                placeholder="Web Engineering"
                className="w-full rounded-xl border border-white/15 bg-navy-900 px-3.5 py-2.5 text-sm text-white focus:border-cyanbrand-400 focus:outline-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs text-slate-300">Icon</label>
                <select
                  value={form.icon}
                  onChange={(e) => setForm((p) => ({ ...p, icon: e.target.value }))}
                  className="w-full rounded-xl border border-white/15 bg-navy-900 px-3 py-2.5 text-sm text-white focus:border-cyanbrand-400 focus:outline-none"
                >
                  {ICON_OPTIONS.map((icon) => (
                    <option key={icon} value={icon}>
                      {icon}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs text-slate-300">Order</label>
                <input
                  type="number"
                  value={form.order}
                  onChange={(e) => setForm((p) => ({ ...p, order: e.target.value }))}
                  className="w-full rounded-xl border border-white/15 bg-navy-900 px-3 py-2.5 text-sm text-white focus:border-cyanbrand-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs text-slate-300">Description *</label>
            <textarea
              required
              rows={3}
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
              className="w-full rounded-xl border border-white/15 bg-navy-900 px-3.5 py-2.5 text-sm text-white focus:border-cyanbrand-400 focus:outline-none"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs text-slate-300">Features (one per line)</label>
              <textarea
                rows={3}
                value={form.features}
                onChange={(e) => setForm((p) => ({ ...p, features: e.target.value }))}
                className="w-full rounded-xl border border-white/15 bg-navy-900 px-3.5 py-2.5 text-sm text-white focus:border-cyanbrand-400 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs text-slate-300">
                Technologies (comma-separated)
              </label>
              <input
                value={form.technologies}
                onChange={(e) => setForm((p) => ({ ...p, technologies: e.target.value }))}
                className="w-full rounded-xl border border-white/15 bg-navy-900 px-3.5 py-2.5 text-sm text-white focus:border-cyanbrand-400 focus:outline-none"
              />
              <label className="mt-4 inline-flex items-center gap-2 text-xs text-slate-300">
                <input
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(e) => setForm((p) => ({ ...p, isActive: e.target.checked }))}
                />
                Active (visible on public Services page)
              </label>
            </div>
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
              {editingId ? 'Save Changes' : 'Create Service'}
            </button>
          </div>
        </form>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {services.map((service) => (
          <div key={service._id} className="glass-card flex flex-col justify-between rounded-2xl p-5">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-medium text-cyanbrand-300">
                    {service.category}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-semibold text-white">
                    {service.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => handleToggleActive(service)}
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                    service.isActive
                      ? 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300'
                      : 'border-slate-500/35 bg-slate-500/15 text-slate-300'
                  }`}
                >
                  {service.isActive ? 'Active' : 'Inactive'}
                </button>
              </div>
              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-300">
                {service.description}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
              <span className="text-[11px] text-slate-400">
                Order: {service.order} &bull; {service.features?.length || 0} features
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(service)}
                  className="inline-flex items-center gap-1 rounded-lg border border-white/15 px-2.5 py-1.5 text-xs text-slate-200 hover:bg-white/10"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(service._id, service.title)}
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
