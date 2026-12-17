import { useState } from 'react';
import { Mail, Phone, Search } from 'lucide-react';
import { updateContactInquiryStatus } from '../../services/contactService';

const STATUS_OPTIONS = ['new', 'in-review', 'responded', 'archived'];

const STATUS_BADGE = {
  new: 'border-cyanbrand-400/35 bg-cyanbrand-500/15 text-cyanbrand-300',
  'in-review': 'border-amber-400/35 bg-amber-500/15 text-amber-300',
  responded: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300',
  archived: 'border-slate-500/35 bg-slate-500/15 text-slate-300',
};

export default function InquiryManager({ contacts, onUpdated }) {
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [updatingId, setUpdatingId] = useState('');
  const [feedback, setFeedback] = useState('');

  const filtered = contacts.filter((item) => {
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.name.toLowerCase().includes(q) ||
      item.email.toLowerCase().includes(q) ||
      item.subject.toLowerCase().includes(q) ||
      (item.service || '').toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const handleStatusChange = async (id, nextStatus) => {
    setUpdatingId(id);
    setFeedback('');
    try {
      await updateContactInquiryStatus(id, nextStatus);
      setFeedback('Inquiry status updated.');
      onUpdated();
    } catch (err) {
      setFeedback(err.message || 'Failed to update inquiry status.');
    } finally {
      setUpdatingId('');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search inquiries by name, email, subject..."
            className="w-full rounded-xl border border-white/15 bg-navy-900/90 py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-cyanbrand-400 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {['all', ...STATUS_OPTIONS].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition ${
                statusFilter === status
                  ? 'bg-zyra-accent text-white'
                  : 'border border-white/15 bg-navy-900 text-slate-300 hover:text-white'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {feedback && (
        <p className="rounded-xl border border-cyanbrand-400/25 bg-cyanbrand-500/10 px-4 py-2 text-xs text-cyanbrand-200">
          {feedback}
        </p>
      )}

      {filtered.length === 0 ? (
        <div className="glass-card rounded-2xl p-8 text-center text-sm text-slate-400">
          No contact inquiries match the current filter.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((inquiry) => (
            <div key={inquiry._id} className="glass-card rounded-2xl p-5">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-display text-base font-semibold text-white">
                      {inquiry.subject}
                    </h3>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize ${
                        STATUS_BADGE[inquiry.status] || STATUS_BADGE.new
                      }`}
                    >
                      {inquiry.status}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-slate-300">
                      {inquiry.service || 'General Inquiry'}
                    </span>
                  </div>

                  <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-400">
                    <span className="font-medium text-slate-200">{inquiry.name}</span>
                    <span className="inline-flex items-center gap-1">
                      <Mail className="h-3.5 w-3.5 text-cyanbrand-400" />
                      {inquiry.email}
                    </span>
                    {inquiry.phone && (
                      <span className="inline-flex items-center gap-1">
                        <Phone className="h-3.5 w-3.5 text-cyanbrand-400" />
                        {inquiry.phone}
                      </span>
                    )}
                    <span>{new Date(inquiry.createdAt).toLocaleString()}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <label htmlFor={`status-${inquiry._id}`} className="sr-only">
                    Update status
                  </label>
                  <select
                    id={`status-${inquiry._id}`}
                    value={inquiry.status}
                    disabled={updatingId === inquiry._id}
                    onChange={(e) => handleStatusChange(inquiry._id, e.target.value)}
                    className="rounded-lg border border-white/15 bg-navy-900 px-3 py-1.5 text-xs text-white focus:border-cyanbrand-400 focus:outline-none"
                  >
                    {STATUS_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <p className="mt-3 whitespace-pre-wrap rounded-xl border border-white/10 bg-navy-950/70 p-3.5 text-sm text-slate-300">
                {inquiry.message}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
