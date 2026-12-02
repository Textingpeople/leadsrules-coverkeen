import type { Metadata } from 'next';
import Link from 'next/link';
import { Shield, CheckCircle, Scale, FileText, Sparkles, XCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata: Metadata = {
  title: 'About — GH Trial',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F8F5F1', fontFamily: 'Inter, sans-serif' }}>
      <Navbar />

      {/* Hero */}
      <section className="py-24" style={{ backgroundColor: '#F8F5F1' }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8" style={{ backgroundColor: '#DCE8E2', color: '#1C2E5B' }}>
            <Shield className="w-4 h-4" style={{ color: '#E9632B' }} />
            About GH Trial
          </div>
          <h1 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', color: '#1C2E5B', lineHeight: 1.1, marginBottom: '1.5rem' }}>
            Legal information shouldn&apos;t be a luxury.
          </h1>
          <p style={{ fontSize: '1.15rem', color: '#26334A', maxWidth: '600px', margin: '0 auto', lineHeight: 1.7 }}>
            GH Trial helps employees understand everyday legal topics and find the right help. GH Trial is an AI-powered legal information platform, offered as an employee benefit through enrolled employers.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: '#1C2E5B', marginBottom: '1.25rem' }}>
                Our mission
              </h2>
              <p style={{ fontSize: '1rem', color: '#26334A', lineHeight: 1.8, marginBottom: '1.25rem' }}>
                Everyday legal matters — from landlord disputes and traffic questions to family matters and estate planning basics — affect employees across all income levels. Plain-language legal information isn&apos;t always easy to find.
              </p>
              <p style={{ fontSize: '1rem', color: '#26334A', lineHeight: 1.8, marginBottom: '1.25rem' }}>
                GH Trial partners with employers to offer an AI-powered legal information benefit that gives every enrolled employee access to legal benefits as part of their workplace benefits package.
              </p>
              <p style={{ fontSize: '1rem', color: '#26334A', lineHeight: 1.8 }}>
                The result: employees who feel supported, and employers who demonstrate they genuinely care about their team&apos;s wellbeing.
              </p>
            </div>
            <div className="rounded-2xl p-10" style={{ backgroundColor: '#1C2E5B' }}>
              <h3 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '1.4rem', color: 'white', marginBottom: '2rem' }}>
                How GH Trial helps
              </h3>
              <div className="space-y-6">
                {[
                  { icon: Sparkles, stat: 'AI-powered assistant', label: 'explains everyday legal topics in plain language' },
                  { icon: FileText, stat: 'Document organization', label: 'checklists, templates, and next steps for common matters' },
                  { icon: Shield, stat: 'Automated notifications', label: 'reminders and account updates, sent automatically' },
                  { icon: Scale, stat: 'Attorney referrals', label: 'pointers to licensed attorneys and legal aid resources' },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: 'rgba(233,99,43,0.2)' }}>
                      <item.icon className="w-5 h-5" style={{ color: '#E9632B' }} />
                    </div>
                    <div>
                      <p style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '0.95rem', color: '#E9632B' }}>{item.stat}</p>
                      <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.6 }}>{item.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Topics */}
      <section className="py-24" style={{ backgroundColor: '#F8F5F1' }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: '#1C2E5B', marginBottom: '1rem', textAlign: 'center' }}>
            Access to legal benefits for every employee
          </h2>
          <p style={{ fontSize: '1.05rem', color: '#26334A', textAlign: 'center', marginBottom: '3rem', lineHeight: 1.7 }}>
            GH Trial&apos;s AI-powered assistant helps employees understand everyday legal topics in plain language.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              'Estate planning basics',
              'Traffic matters',
              'Family matters',
              'Housing & leases',
              'Identity theft information',
              'Consumer rights',
              'Document checklists & templates',
              'Attorney & legal aid referrals',
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 p-4 bg-white rounded-xl border" style={{ borderColor: '#E8E4DF' }}>
                <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: '#E9632B' }} />
                <span style={{ fontSize: '0.9rem', fontWeight: 500, color: '#26334A' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What GH Trial is — and isn't */}
      <section className="py-24" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: '#1C2E5B', marginBottom: '2rem', textAlign: 'center' }}>
            What GH Trial is — and isn&apos;t
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-2xl p-8" style={{ backgroundColor: '#DCE8E2' }}>
              <h3 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '1.1rem', color: '#1C2E5B', marginBottom: '1rem' }}>GH Trial IS</h3>
              <ul className="space-y-3">
                {[
                  'An AI-powered legal information platform',
                  'An employee benefit offered through employers',
                  'Plain-language explanations, checklists, and document organizers',
                  'Referrals to licensed attorneys and legal aid',
                  'Automated account alerts',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: '#1C2E5B' }} />
                    <span style={{ fontSize: '0.9rem', color: '#26334A' }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl p-8" style={{ backgroundColor: '#F8F5F1', border: '1px solid #E8E4DF' }}>
              <h3 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '1.1rem', color: '#1C2E5B', marginBottom: '1rem' }}>GH Trial IS NOT</h3>
              <ul className="space-y-3">
                {[
                  'A law firm',
                  'A provider of legal advice or representation',
                  'An insurance or prepaid legal plan',
                  'A debt relief or collections service',
                  'A public or consumer signup service',
                  'A sender of marketing texts',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <XCircle className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: '#E9632B' }} />
                    <span style={{ fontSize: '0.9rem', color: '#26334A' }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* For Employers */}
      <section className="py-24" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: '#1C2E5B', marginBottom: '1.25rem' }}>
            Built for employers who care
          </h2>
          <p style={{ fontSize: '1.05rem', color: '#26334A', lineHeight: 1.7, marginBottom: '2.5rem' }}>
            GH Trial is a voluntary employee benefit — simple to administer, and meaningful to employees. Add it to your benefits package and give your team access to legal information when they need it.
          </p>
          <Link
            href="/signup"
            className="inline-block px-8 py-4 rounded-xl font-semibold text-white text-lg transition-opacity hover:opacity-90"
            style={{ backgroundColor: '#E9632B', fontFamily: 'Inter, sans-serif' }}
          >
            Book a Demo
          </Link>
          <p className="mt-8 max-w-xl mx-auto" style={{ fontSize: '0.8rem', color: '#26334A', opacity: 0.7, lineHeight: 1.6 }}>
            GH Trial is an AI-powered legal information service and is not a law firm. GH Trial does not provide legal advice or legal representation, and use of GH Trial does not create an attorney-client relationship.
          </p>
          <div className="mt-8 max-w-xl mx-auto p-5 rounded-xl text-left" style={{ backgroundColor: '#FEF2F2', border: '1px solid #FECACA' }}>
            <p className="text-sm mb-2" style={{ color: '#991B1B' }}>
              If you have a court date, filing deadline, arrest, or other urgent legal matter, contact a licensed attorney or your local legal aid office right away. In an emergency, call 911.
            </p>
            <p className="text-sm" style={{ color: '#991B1B' }}>
              GH Trial&apos;s assistant uses artificial intelligence. AI responses can contain errors. Always verify important information with a licensed attorney.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
