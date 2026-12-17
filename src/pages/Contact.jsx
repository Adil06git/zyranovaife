import { useSearchParams } from 'react-router-dom';
import { Mail, MapPin, Clock, ShieldCheck } from 'lucide-react';
import SEO from '../components/SEO';
import SectionTitle from '../components/SectionTitle';
import ContactForm from '../components/ContactForm';
import { useFetchData } from '../hooks/useFetchData';
import { fetchServices } from '../services/serviceService';

export default function Contact() {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || '';
  const { data: services } = useFetchData(() => fetchServices(), []);

  return (
    <>
      <SEO
        title="Contact Us"
        description="Contact ZyranovAI in Kerala, India for AI healthcare collaborations, software development, web & mobile applications, and cybersecurity services."
      />

      <section className="relative overflow-hidden bg-zyra-gradient py-16 sm:py-20">
        <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Contact ZyranovAI"
            title="Let's Build Intelligent Solutions Together."
            subtitle="Reach out to discuss AI healthcare R&D partnerships, custom software engineering, or digital transformation initiatives."
          />
        </div>
      </section>

      <section className="border-t border-white/10 bg-navy-950 py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-5">
            <div className="glass-card rounded-2xl p-6">
              <h2 className="font-display text-xl font-bold text-white">Direct Channels</h2>
              <p className="mt-2 text-sm text-slate-300">
                Every inquiry submitted here is securely persisted and routed directly to the
                ZyranovAI team.
              </p>

              <div className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyanbrand-500/15 text-cyanbrand-300">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400">Official Email</p>
                    <a
                      href="mailto:zyranovai.pvt.ltd@gmail.com"
                      className="font-medium text-white hover:text-cyanbrand-300"
                    >
                      zyranovai.pvt.ltd@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purplebrand-500/15 text-purplebrand-300">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400">Location</p>
                    <p className="font-medium text-white">Kerala, India</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-electric-500/15 text-electric-300">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400">Response Window</p>
                    <p className="font-medium text-white">Within 1–2 Business Days</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center gap-2.5 text-cyanbrand-300">
                <ShieldCheck className="h-5 w-5" />
                <h3 className="font-display text-base font-semibold text-white">
                  Privacy &amp; Security First
                </h3>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Your contact information is validated on both client and server, protected by rate
                limiting, and used strictly to respond to your inquiry.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm services={services || []} preselectedService={preselectedService} />
          </div>
        </div>
      </section>
    </>
  );
}
