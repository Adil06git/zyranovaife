import { useEffect, useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { submitContactInquiry } from '../services/contactService';

const DEFAULT_SERVICE_OPTIONS = [
  'AI Healthcare Collaboration',
  'Website Development',
  'Mobile App Development',
  'Website Redesign',
  'Social Media Management',
  'Video Editing',
  'Custom Software Development',
  'Cybersecurity & SOC',
  'General Inquiry',
];

export default function ContactForm({ services = [], preselectedService = '' }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    service: preselectedService || 'General Inquiry',
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const serviceOptions =
    services.length > 0
      ? [...services.map((s) => s.title), 'AI Healthcare Collaboration', 'General Inquiry']
      : DEFAULT_SERVICE_OPTIONS;

  const validate = () => {
    const errors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (formData.phone.trim() && !/^[+\d\s()-]{6,30}$/.test(formData.phone.trim())) {
      errors.phone = 'Please enter a valid phone number.';
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      errors.subject = 'Please provide a concise subject (at least 3 characters).';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errors.message = 'Please describe your inquiry (at least 10 characters).';
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setResult(null);

    if (!validate()) return;

    setSubmitting(true);
    try {
      const response = await submitContactInquiry(formData);
      setResult({
        type: 'success',
        message: response.message || 'Your inquiry has been submitted successfully.',
        inquiryId: response.data?.id,
      });
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        service: 'General Inquiry',
        message: '',
      });
    } catch (err) {
      setResult({
        type: 'error',
        message: err.message || 'Unable to submit your inquiry right now. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="glass-card space-y-5 rounded-2xl p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-slate-200">
            Full Name <span className="text-cyanbrand-400">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your full name"
            className="w-full rounded-xl border border-white/15 bg-navy-900/90 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyanbrand-400 focus:outline-none focus:ring-1 focus:ring-cyanbrand-400"
          />
          {fieldErrors.name && <p className="mt-1 text-xs text-rose-400">{fieldErrors.name}</p>}
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-slate-200">
            Email Address <span className="text-cyanbrand-400">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="you@company.com"
            className="w-full rounded-xl border border-white/15 bg-navy-900/90 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyanbrand-400 focus:outline-none focus:ring-1 focus:ring-cyanbrand-400"
          />
          {fieldErrors.email && <p className="mt-1 text-xs text-rose-400">{fieldErrors.email}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-slate-200">
            Phone Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={formData.phone}
            onChange={handleChange}
            placeholder="+91 98765 43210"
            className="w-full rounded-xl border border-white/15 bg-navy-900/90 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyanbrand-400 focus:outline-none focus:ring-1 focus:ring-cyanbrand-400"
          />
          {fieldErrors.phone && <p className="mt-1 text-xs text-rose-400">{fieldErrors.phone}</p>}
        </div>

        <div>
          <label htmlFor="service" className="mb-1.5 block text-sm font-medium text-slate-200">
            Service Interested In
          </label>
          <select
            id="service"
            name="service"
            value={formData.service}
            onChange={handleChange}
            className="w-full rounded-xl border border-white/15 bg-navy-900/90 px-4 py-3 text-sm text-white focus:border-cyanbrand-400 focus:outline-none focus:ring-1 focus:ring-cyanbrand-400"
          >
            {Array.from(new Set(serviceOptions)).map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="subject" className="mb-1.5 block text-sm font-medium text-slate-200">
          Subject <span className="text-cyanbrand-400">*</span>
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          value={formData.subject}
          onChange={handleChange}
          placeholder="How can ZyranovAI help you?"
          className="w-full rounded-xl border border-white/15 bg-navy-900/90 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyanbrand-400 focus:outline-none focus:ring-1 focus:ring-cyanbrand-400"
        />
        {fieldErrors.subject && <p className="mt-1 text-xs text-rose-400">{fieldErrors.subject}</p>}
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-slate-200">
          Message <span className="text-cyanbrand-400">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={formData.message}
          onChange={handleChange}
          placeholder="Tell us about your healthcare innovation idea, software project, or timeline..."
          className="w-full rounded-xl border border-white/15 bg-navy-900/90 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyanbrand-400 focus:outline-none focus:ring-1 focus:ring-cyanbrand-400"
        />
        {fieldErrors.message && <p className="mt-1 text-xs text-rose-400">{fieldErrors.message}</p>}
      </div>

      {result && (
        <div
          role="status"
          className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
            result.type === 'success'
              ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200'
              : 'border-rose-400/30 bg-rose-500/10 text-rose-200'
          }`}
        >
          {result.type === 'success' ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
          ) : (
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
          )}
          <div>
            <p className="font-medium">{result.message}</p>
            {result.inquiryId && (
              <p className="mt-1 text-xs text-emerald-300/80">Reference ID: {result.inquiryId}</p>
            )}
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-zyra-accent px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending Inquiry...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Submit Inquiry
          </>
        )}
      </button>
    </form>
  );
}
