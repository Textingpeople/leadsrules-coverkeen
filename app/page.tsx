import Link from 'next/link';
import { Scale, Users, Shield, CheckCircle, FileText, Home, Heart, Briefcase, BookOpen, Sparkles } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

export default function HomePage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F8F5F1', fontFamily: 'Inter, sans-serif' }}>
      <Navbar />

      {/* ── HERO ── */}
      <section className="relative overflow-hidden" style={{ backgroundColor: '#F8F5F1' }}>
        {/* Protective arch background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full border-2 opacity-10" style={{ borderColor: '#1C2E5B' }} />
          <div className="absolute -top-16 -right-16 w-[480px] h-[480px] rounded-full border-2 opacity-8" style={{ borderColor: '#1C2E5B' }} />
          <div className="absolute top-0 right-0 w-[360px] h-[360px] rounded-full border opacity-5" style={{ borderColor: '#E9632B' }} />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 lg:px-12 py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: Text */}
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8" style={{ backgroundColor: '#DCE8E2', color: '#1C2E5B', fontFamily: 'Inter, sans-serif' }}>
                <Sparkles className="w-4 h-4" style={{ color: '#E9632B' }} />
                AI-Powered Legal Information Benefit
              </div>
              <h1 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 'clamp(2.5rem, 5vw, 3.75rem)', lineHeight: 1.1, color: '#1C2E5B', marginBottom: '1.5rem' }}>
                Access to legal benefits for every employee.
              </h1>
              <p style={{ fontSize: '1.1rem', lineHeight: 1.7, color: '#26334A', marginBottom: '2.5rem', maxWidth: '480px' }}>
                Give your team an AI-powered legal information assistant for life&apos;s everyday legal questions — with automated reminders and instant, plain-language answers. A valuable employee benefit, offered through employers only.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/signup"
                  className="px-7 py-3.5 rounded-xl text-white font-semibold transition-opacity hover:opacity-90"
                  style={{ backgroundColor: '#E9632B', fontFamily: 'Inter, sans-serif', fontSize: '1rem' }}
                >
                  Book a Demo
                </Link>
                <Link
                  href="/about"
                  className="px-7 py-3.5 rounded-xl font-semibold transition-colors hover:bg-white"
                  style={{ border: '2px solid #1C2E5B', color: '#1C2E5B', fontFamily: 'Inter, sans-serif', fontSize: '1rem' }}
                >
                  Explore Benefits
                </Link>
              </div>
            </div>

            {/* Right: Shield composition */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                {/* Outer arch rings */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-80 h-80 rounded-full border-2 opacity-15" style={{ borderColor: '#1C2E5B' }} />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-64 h-64 rounded-full border opacity-10" style={{ borderColor: '#E9632B' }} />
                </div>
                {/* Center shield */}
                <div className="relative w-72 h-72 flex items-center justify-center">
                  <div className="w-48 h-48 rounded-3xl flex items-center justify-center shadow-xl" style={{ backgroundColor: '#1C2E5B' }}>
                    <svg width="80" height="90" viewBox="0 0 36 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M18 0L0 7V20C0 30.5 7.8 40 18 40C28.2 40 36 30.5 36 20V7L18 0Z" fill="white" opacity="0.15"/>
                      <path d="M18 4L4 10V20C4 28.5 10.4 36.5 18 38C25.6 36.5 32 28.5 32 20V10L18 4Z" fill="white" opacity="0.1"/>
                      <text x="18" y="26" textAnchor="middle" fill="white" fontSize="13" fontWeight="700" fontFamily="Manrope, sans-serif">GH</text>
                    </svg>
                  </div>
                  {/* Floating badges */}
                  <div className="absolute -top-4 -right-4 bg-white rounded-xl px-3 py-2 shadow-md text-xs font-semibold" style={{ color: '#1C2E5B', fontFamily: 'Inter, sans-serif' }}>
                    ✓ Access to Legal Benefits
                  </div>
                  <div className="absolute -bottom-4 -left-4 bg-white rounded-xl px-3 py-2 shadow-md text-xs font-semibold" style={{ color: '#E9632B', fontFamily: 'Inter, sans-serif' }}>
                    ✓ AI-Powered Assistant
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── AT A GLANCE ── */}
      <section className="py-16" style={{ backgroundColor: '#DCE8E2' }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <p className="text-center text-xs font-bold uppercase tracking-widest mb-8" style={{ color: '#1C2E5B' }}>At a Glance</p>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '1rem', color: '#1C2E5B', marginBottom: '0.5rem' }}>What it is</h3>
              <p style={{ fontSize: '0.9rem', color: '#26334A', lineHeight: 1.6 }}>
                An AI-powered legal information benefit offered through employers — not a law firm, insurance plan, or legal advice service.
              </p>
            </div>
            <div>
              <h3 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '1rem', color: '#1C2E5B', marginBottom: '0.5rem' }}>How it works</h3>
              <p style={{ fontSize: '0.9rem', color: '#26334A', lineHeight: 1.6 }}>
                Employees self-enroll with an Employee ID and ask the AI assistant plain-language questions, anytime.
              </p>
            </div>
            <div>
              <h3 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '1rem', color: '#1C2E5B', marginBottom: '0.5rem' }}>Text alerts</h3>
              <p style={{ fontSize: '0.9rem', color: '#26334A', lineHeight: 1.6 }}>
                Optional automated Account Alerts — confirmations, codes, and reminders only. No marketing texts.
              </p>
            </div>
          </div>
          <div className="flex justify-center gap-6 mt-8">
            <Link href="/about" className="text-sm font-semibold hover:underline" style={{ color: '#1C2E5B' }}>Learn more about GH Trial →</Link>
            <Link href="/sms-compliance" className="text-sm font-semibold hover:underline" style={{ color: '#1C2E5B' }}>View SMS program summary →</Link>
          </div>
        </div>
      </section>

      {/* ── WHY LEGAL BENEFITS MATTER ── */}
      <section className="py-24" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 'clamp(2rem, 4vw, 2.75rem)', color: '#1C2E5B', marginBottom: '1rem' }}>
              Why legal benefits matter
            </h2>
            <p style={{ fontSize: '1.1rem', color: '#26334A', maxWidth: '560px', margin: '0 auto', lineHeight: 1.7 }}>
              Everyday legal questions can be confusing and hard to know where to start — GH Trial helps employees get clear, plain-language answers.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                headline: 'Everyday legal questions, answered',
                body: 'From landlord disputes to family matters, employees can ask GH Trial\u2019s AI assistant questions in plain language, any time.',
              },
              {
                icon: Briefcase,
                headline: 'Organized and ready for next steps',
                body: 'GH Trial helps employees organize documents, timelines, and questions before talking to a lawyer.',
              },
              {
                icon: Shield,
                headline: 'A benefit employees can use',
                body: 'Self-enrollment and automated notifications make it simple for employees to get started and stay informed.',
              },
            ].map((card) => (
              <div key={card.headline} className="p-8 rounded-2xl border" style={{ borderColor: '#E8E4DF', backgroundColor: '#FFFFFF' }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5" style={{ backgroundColor: '#DCE8E2' }}>
                  <card.icon className="w-6 h-6" style={{ color: '#1C2E5B', strokeWidth: 1.75 }} />
                </div>
                <h3 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '1.15rem', color: '#1C2E5B', marginBottom: '0.75rem' }}>
                  {card.headline}
                </h3>
                <p style={{ fontSize: '0.95rem', color: '#26334A', lineHeight: 1.7 }}>{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EVERYDAY LEGAL SUPPORT ── */}
      <section className="py-24" style={{ backgroundColor: '#F8F5F1' }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 'clamp(2rem, 4vw, 2.75rem)', color: '#1C2E5B', marginBottom: '1rem' }}>
              Everyday legal information
            </h2>
            <p style={{ fontSize: '1.1rem', color: '#26334A', maxWidth: '520px', margin: '0 auto', lineHeight: 1.7 }}>
              GH Trial&apos;s AI-powered assistant helps employees understand the legal topics that come up in everyday life.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: Heart, title: 'Family matters', desc: 'Plain-language information on divorce, custody, and adoption basics.' },
              { icon: Home, title: 'Housing & leases', desc: 'Guidance on landlord disputes and understanding lease terms.' },
              { icon: FileText, title: 'Estate planning basics', desc: 'Checklists and templates for wills and powers of attorney.' },
              { icon: Scale, title: 'Consumer rights', desc: 'Plain-language information on consumer rights and identity theft.' },
              { icon: BookOpen, title: 'Traffic matters', desc: 'Information to help employees understand traffic-related issues.' },
              { icon: Users, title: 'Attorney referrals', desc: 'Pointers to licensed attorneys, state bar referral services, and legal aid.' },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-4 p-6 rounded-2xl bg-white border" style={{ borderColor: '#E8E4DF' }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#F8F5F1' }}>
                  <item.icon className="w-5 h-5" style={{ color: '#1C2E5B', strokeWidth: 1.75 }} />
                </div>
                <div>
                  <h3 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '0.95rem', color: '#1C2E5B', marginBottom: '0.35rem' }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '0.875rem', color: '#26334A', lineHeight: 1.6 }}>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-24" style={{ backgroundColor: '#FFFFFF' }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 'clamp(2rem, 4vw, 2.75rem)', color: '#1C2E5B', marginBottom: '1rem' }}>
              How it works
            </h2>
            <p style={{ fontSize: '1.1rem', color: '#26334A', maxWidth: '480px', margin: '0 auto', lineHeight: 1.7 }}>
              Simple for employers to offer. Easy for employees to use.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-10 left-1/4 right-1/4 h-px" style={{ backgroundColor: '#DCE8E2' }} />
            {[
              { num: '01', title: 'Employers offer GH Trial', desc: 'Add GH Trial to your employee benefits package. Simple setup, no IT required.' },
              { num: '02', title: 'Employees self-enroll', desc: 'Employees enter their Employee ID from HR to activate their legal information benefit.' },
              { num: '03', title: 'Ask the AI assistant anytime', desc: 'Employees get instant, plain-language answers, checklists, and referrals to licensed attorneys when needed.' },
            ].map((step) => (
              <div key={step.num} className="text-center relative">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-xl font-bold" style={{ backgroundColor: '#1C2E5B', color: 'white', fontFamily: 'Manrope, sans-serif' }}>
                  {step.num}
                </div>
                <h3 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: '1.1rem', color: '#1C2E5B', marginBottom: '0.75rem' }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: '0.95rem', color: '#26334A', lineHeight: 1.7 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BENEFITS FOR EMPLOYERS ── */}
      <section className="py-24" style={{ backgroundColor: '#1C2E5B' }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 700, fontSize: 'clamp(2rem, 4vw, 2.75rem)', color: 'white', marginBottom: '1.25rem' }}>
                Built for employers who care.
              </h2>
              <p style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.7, marginBottom: '2.5rem' }}>
                GH Trial is a voluntary employee benefit that&apos;s simple to administer and meaningful to employees. Add it to your benefits package and give your team access to legal information when they need it.
              </p>
              <Link
                href="/signup"
                className="inline-block px-7 py-3.5 rounded-xl font-semibold text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: '#E9632B', fontFamily: 'Inter, sans-serif', fontSize: '1rem' }}
              >
                Book a Demo
              </Link>
            </div>
            <div className="space-y-5">
              {[
                { title: 'Always available', desc: 'Employees can ask the AI assistant questions anytime.' },
                { title: 'Instant AI-powered answers', desc: 'Employees get plain-language legal information any time, day or night.' },
                { title: 'Automated notifications', desc: 'Automated reminders and account notifications keep employees informed.' },
                { title: 'Simple benefit administration', desc: 'Easy to set up, easy to manage. Employees self-enroll using their unique Employee ID.' },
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

      {/* ── FINAL CTA ── */}
      <section className="relative py-24 overflow-hidden" style={{ backgroundColor: '#F8F5F1' }}>
        {/* Subtle arch decoration */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full border-2 opacity-10" style={{ borderColor: '#1C2E5B' }} />
          <div className="absolute -bottom-12 -left-12 w-72 h-72 rounded-full border opacity-8" style={{ borderColor: '#E9632B' }} />
        </div>
        <div className="relative max-w-3xl mx-auto px-6 lg:px-12 text-center">
          <h2 style={{ fontFamily: 'Manrope, sans-serif', fontWeight: 800, fontSize: 'clamp(2rem, 4vw, 2.75rem)', color: '#1C2E5B', marginBottom: '1.25rem' }}>
            Give your employees access to legal information when they need it.
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#26334A', lineHeight: 1.7, marginBottom: '2.5rem' }}>
            Discover how GH Trial can complement your employee benefits package.
          </p>
          <Link
            href="/signup"
            className="inline-block px-8 py-4 rounded-xl font-semibold text-white text-lg transition-opacity hover:opacity-90"
            style={{ backgroundColor: '#E9632B', fontFamily: 'Inter, sans-serif' }}
          >
            Book a Demo
          </Link>
          <p className="mt-8 max-w-xl mx-auto" style={{ fontSize: '0.8rem', color: '#26334A', opacity: 0.7, lineHeight: 1.6 }}>
            GH Trial is an AI-powered legal information service and is not a law firm. GH Trial does not provide legal advice or legal representation, and use of GH Trial does not create an attorney-client relationship. GH Trial is available only to employees of enrolled employers.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
