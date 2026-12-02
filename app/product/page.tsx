import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle, Scale, Shield, Users, FileText, Home, Heart, BookOpen, Sparkles } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export const metadata: Metadata = {
  title: 'Product — GH Trial',
};

export default function ProductPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F8F5F1', fontFamily: 'Inter, sans-serif' }}>
      <Navbar />

      {/* Hero */}
      <section className="py-20" style={{ backgroundColor: '#F8F5F1' }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8" style={{ backgroundColor: '#DCE8E2', color: '#1C2E5B' }}>
            <Sparkles className="w-4 h-4" style={{ color: '#E9632B' }} />
            The GH Trial Legal Information Benefit
          </div>
          <h1 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 'clamp(2.25rem, 5vw, 3.5rem)', color: '#1C2E5B', lineHeight: 1.1, marginBottom: '1.25rem' }}>
            Access to legal benefits for every employee.
          </h1>
          <p style={{ fontSize: '1.15rem', color: '#26334A', maxWidth: '600px', margin: '0 auto 2.5rem', lineHeight: 1.7 }}>
            GH Trial is a voluntary employee benefit that gives your workforce an AI-powered legal information assistant for the everyday legal questions that affect their lives — with self-enrollment and automated notifications.
          </p>
          <Link href="/signup" className="inline-block px-8 py-4 rounded-xl font-semibold text-white text-lg transition-opacity hover:opacity-90"
            style={{ backgroundColor: '#E9632B', fontFamily: 'Inter, sans-serif' }}>
            Book a Demo
          </Link>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-14">
            <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: '#1C2E5B', marginBottom: '1rem' }}>
              What&apos;s included in the benefit
            </h2>
            <p style={{ fontSize: '1.05rem', color: '#26334A', maxWidth: '520px', margin: '0 auto', lineHeight: 1.7 }}>
              Employees get access to legal information across a wide range of personal and family legal topics.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Heart, title: 'Family matters', desc: 'Plain-language information on divorce, custody, adoption, and name changes.' },
              { icon: Home, title: 'Housing & leases', desc: 'Guidance on landlord disputes, lease reviews, and neighbor issues.' },
              { icon: FileText, title: 'Estate planning basics', desc: 'Checklists and templates for wills, powers of attorney, and advance directives.' },
              { icon: Scale, title: 'Consumer rights', desc: 'Plain-language information on identity theft and consumer rights.' },
              { icon: BookOpen, title: 'Traffic matters', desc: 'Plain-language information to help employees understand traffic-related issues.' },
              { icon: Sparkles, title: 'AI-powered assistant', desc: 'Instant, plain-language answers to everyday legal questions, any time.' },
              { icon: FileText, title: 'Document organization', desc: 'Help organizing documents, timelines, and questions before talking to a lawyer.' },
              { icon: Users, title: 'Attorney & legal aid referrals', desc: 'Pointers to licensed attorneys, state bar referral services, and legal aid resources.' },
              { icon: Shield, title: 'Automated notifications', desc: 'Automated reminders and account notifications, sent automatically.' },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-4 p-6 rounded-2xl bg-white border" style={{ borderColor: '#E8E4DF' }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#F8F5F1' }}>
                  <item.icon className="w-5 h-5" style={{ color: '#1C2E5B', strokeWidth: 1.75 }} />
                </div>
                <div>
                  <h3 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '0.95rem', color: '#1C2E5B', marginBottom: '0.35rem' }}>{item.title}</h3>
                  <p style={{ fontSize: '0.875rem', color: '#26334A', lineHeight: 1.6 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20" style={{ backgroundColor: '#F8F5F1' }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: '#1C2E5B', marginBottom: '1rem', textAlign: 'center' }}>
            How the benefit works
          </h2>
          <p style={{ fontSize: '1.05rem', color: '#26334A', textAlign: 'center', marginBottom: '3rem', lineHeight: 1.7 }}>
            Simple for employers to offer. Easy for employees to use.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { num: '01', title: 'Employer adds GH Trial', desc: 'Add GH Trial to your benefits package. Our team handles setup — no IT required.' },
              { num: '02', title: 'Employees self-enroll', desc: 'Employees enter their unique Employee ID from HR and activate their benefit in minutes.' },
              { num: '03', title: 'Ask the AI assistant anytime', desc: 'Employees get instant, plain-language answers and referrals to licensed attorneys when needed.' },
            ].map((step) => (
              <div key={step.num} className="text-center p-8 bg-white rounded-2xl border" style={{ borderColor: '#E8E4DF' }}>
                <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5 text-xl font-bold text-white" style={{ backgroundColor: '#1C2E5B', fontFamily: 'Manrope, sans-serif' }}>
                  {step.num}
                </div>
                <h3 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '1.05rem', color: '#1C2E5B', marginBottom: '0.75rem' }}>{step.title}</h3>
                <p style={{ fontSize: '0.9rem', color: '#26334A', lineHeight: 1.7 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Employer Benefits */}
      <section className="py-20" style={{ backgroundColor: '#1C2E5B' }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: 'white', marginBottom: '1.25rem' }}>
                Why employers choose GH Trial
              </h2>
              <p style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.7, marginBottom: '2rem' }}>
                A voluntary benefit that&apos;s simple to administer and delivers real value to your workforce.
              </p>
              <Link href="/signup" className="inline-block px-7 py-3.5 rounded-xl font-semibold text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: '#E9632B', fontFamily: 'Inter, sans-serif' }}>
                Book a Demo
              </Link>
            </div>
            <div className="space-y-4">
              {[
                { title: 'Automated onboarding', desc: 'Enrollment and account alerts are handled automatically.' },
                { title: 'Zero IT setup required', desc: 'Employees self-enroll using their unique Employee ID. No integration needed.' },
                { title: 'Immediate access', desc: 'Employees have access to legal benefits from day one of enrollment.' },
                { title: 'Dedicated HR support', desc: 'Our team supports your HR department throughout implementation and beyond.' },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4 p-5 rounded-2xl" style={{ backgroundColor: 'rgba(255,255,255,0.07)' }}>
                  <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: '#E9632B' }} />
                  <div>
                    <p style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '0.95rem', color: 'white', marginBottom: '0.25rem' }}>{item.title}</p>
                    <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.6)', lineHeight: 1.6 }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ backgroundColor: '#F8F5F1' }}>
        <div className="max-w-3xl mx-auto px-6 lg:px-12 text-center">
          <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)', color: '#1C2E5B', marginBottom: '1.25rem' }}>
            Ready to add GH Trial to your benefits?
          </h2>
          <p style={{ fontSize: '1.05rem', color: '#26334A', lineHeight: 1.7, marginBottom: '2.5rem' }}>
            Book a demo and our team will walk you through everything.
          </p>
          <Link href="/signup" className="inline-block px-8 py-4 rounded-xl font-semibold text-white text-lg transition-opacity hover:opacity-90"
            style={{ backgroundColor: '#E9632B', fontFamily: 'Inter, sans-serif' }}>
            Book a Demo
          </Link>
          <p className="mt-8 max-w-xl mx-auto" style={{ fontSize: '0.8rem', color: '#26334A', opacity: 0.7, lineHeight: 1.6 }}>
            GH Trial is an AI-powered legal information service and is not a law firm. GH Trial does not provide legal advice or legal representation, and use of GH Trial does not create an attorney-client relationship. GH Trial is available only to employees of enrolled employers.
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
