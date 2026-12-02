import Link from 'next/link';
import { FileSearch, CalendarClock, ClipboardList, Headphones, Building2, UserCheck, CheckCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { POSITIONING } from './lib/smsProgram';

const features = [
  { icon: FileSearch, title: 'Policy review', desc: 'A concierge walks you through the policy you already have: what liability, collision and comprehensive cover, your deductibles and your limits.' },
  { icon: CalendarClock, title: 'Renewal tracker', desc: 'Add your renewal date and get a reminder ahead of time, so you can review your coverage summary before it renews.' },
  { icon: ClipboardList, title: 'Claims checklist', desc: 'Step-by-step guidance on what to do after an accident: photos to take, information to collect and how to contact your insurer.' },
  { icon: Headphones, title: 'Concierge appointments', desc: 'Book one-on-one time by phone or chat whenever you have a question about your own car insurance.' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* HERO */}
      <section style={{ background: 'linear-gradient(135deg, #0E2A47 0%, #12406A 60%, #0F8B8D 100%)' }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-12 py-24 lg:py-28 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-6" style={{ backgroundColor: 'rgba(244,162,89,0.18)', color: '#F4A259' }}>
              A free benefit from your employer
            </p>
            <h1 style={{ fontWeight: 800, fontSize: 'clamp(2.4rem, 5vw, 3.6rem)', lineHeight: 1.1, color: '#FFFFFF' }}>
              Your workplace auto insurance concierge.
            </h1>
            <p className="mt-6 text-lg leading-relaxed max-w-lg" style={{ color: 'rgba(255,255,255,0.82)' }}>
              One-on-one help understanding and managing the car insurance you already have: reviewing your policy, preparing for renewal and knowing what to do after an accident.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/enroll" className="px-7 py-3.5 rounded-xl font-semibold transition-opacity hover:opacity-90" style={{ backgroundColor: '#F4A259', color: '#0E2A47' }}>
                Enroll as an employee
              </Link>
              <Link href="/employers" className="px-7 py-3.5 rounded-xl font-semibold text-white border-2 border-white/40 hover:border-white transition-colors">
                Offer it to your team
              </Link>
            </div>
          </div>
          <div className="hidden lg:flex justify-end">
            <div className="rounded-3xl p-8 w-full max-w-sm" style={{ backgroundColor: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)' }}>
              {['Free for enrolled employees', 'Works with your current policy', 'No sales, no quotes, no referrals'].map((t) => (
                <div key={t} className="flex items-center gap-3 py-4 border-b last:border-b-0" style={{ borderColor: 'rgba(255,255,255,0.12)' }}>
                  <CheckCircle className="w-5 h-5 flex-shrink-0" style={{ color: '#F4A259' }} />
                  <p className="text-white font-semibold">{t}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AT A GLANCE */}
      <section className="py-16" style={{ backgroundColor: '#EEF5F6' }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-widest mb-5" style={{ color: '#0F8B8D' }}>At a glance</p>
          <p className="text-lg leading-relaxed" style={{ color: '#334155' }}>{POSITIONING}</p>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <h2 style={{ fontWeight: 800, fontSize: 'clamp(2rem, 4vw, 2.6rem)' }}>What enrolled employees get</h2>
            <p className="mt-4 text-lg max-w-xl mx-auto" style={{ color: '#475569' }}>Everything is built around the policy you already have.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((f) => (
              <div key={f.title} className="flex gap-5 p-8 rounded-2xl border" style={{ borderColor: '#E2E8F0' }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#E0F2F1' }}>
                  <f.icon className="w-6 h-6" style={{ color: '#0F8B8D' }} />
                </div>
                <div>
                  <h3 className="text-lg font-bold mb-2">{f.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#475569' }}>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TWO AUDIENCES */}
      <section className="py-24" style={{ backgroundColor: '#0E2A47' }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-12 grid md:grid-cols-2 gap-8">
          <div className="rounded-2xl p-10" style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}>
            <Building2 className="w-8 h-8 mb-5" style={{ color: '#F4A259' }} />
            <h3 className="text-2xl font-bold mb-3" style={{ color: '#FFFFFF' }}>For employers</h3>
            <p className="mb-6" style={{ color: 'rgba(255,255,255,0.72)' }}>Add a practical, everyday benefit for employees who drive. Enroll your company and share your Company ID with your team.</p>
            <Link href="/employers" className="font-semibold" style={{ color: '#F4A259' }}>Learn more →</Link>
          </div>
          <div className="rounded-2xl p-10" style={{ backgroundColor: 'rgba(255,255,255,0.06)' }}>
            <UserCheck className="w-8 h-8 mb-5" style={{ color: '#F4A259' }} />
            <h3 className="text-2xl font-bold mb-3" style={{ color: '#FFFFFF' }}>For employees</h3>
            <p className="mb-6" style={{ color: 'rgba(255,255,255,0.72)' }}>If your employer offers Cover Keen, enroll with the Company ID from your HR team and add your current insurer.</p>
            <Link href="/enroll" className="font-semibold" style={{ color: '#F4A259' }}>Enroll now →</Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
