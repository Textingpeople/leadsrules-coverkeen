import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, Wallet, MessageSquare, BookOpen } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { ENTITY_STATEMENT } from '../lib/business';
import { POSITIONING } from '../lib/smsProgram';

export const metadata: Metadata = { title: 'About — Cover Keen' };

const values = [
  { icon: ShieldCheck, title: 'Your policy, explained', desc: 'Liability, collision, comprehensive, deductibles and limits on the policy you already have, in plain language.' },
  { icon: Wallet, title: 'No sales', desc: 'We don’t sell insurance, compare quotes or refer anyone to insurers. Our only job is helping you understand your coverage.' },
  { icon: BookOpen, title: 'Ready for the unexpected', desc: 'A claims checklist so you know what to do after an accident, before you need it.' },
  { icon: MessageSquare, title: 'Alerts you choose', desc: 'Enrolled employees can opt in to account notifications: enrollment confirmations, appointment reminders and renewal reminders.' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="py-24" style={{ backgroundColor: '#EEF5F6' }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: '#0F8B8D' }}>About Cover Keen</p>
          <h1 style={{ fontWeight: 800, fontSize: 'clamp(2.25rem, 5vw, 3.4rem)', lineHeight: 1.1 }}>Help with the car insurance you already have.</h1>
          <p className="mt-6 text-lg leading-relaxed" style={{ color: '#475569' }}>
            {POSITIONING}
          </p>
        </div>
      </section>
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6 lg:px-12 grid md:grid-cols-2 gap-8">
          {values.map((v) => (
            <div key={v.title} className="flex gap-5 p-8 rounded-2xl border" style={{ borderColor: '#E2E8F0' }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#E0F2F1' }}>
                <v.icon className="w-6 h-6" style={{ color: '#0F8B8D' }} />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-2">{v.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#475569' }}>{v.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="py-20 text-center" style={{ backgroundColor: '#0E2A47' }}>
        <div className="max-w-3xl mx-auto px-6">
          <h2 style={{ fontWeight: 800, fontSize: 'clamp(1.8rem, 3.5vw, 2.4rem)', color: '#FFFFFF' }}>Does your employer offer Cover Keen?</h2>
          <Link href="/enroll" className="inline-block mt-8 px-8 py-4 rounded-xl font-semibold" style={{ backgroundColor: '#F4A259', color: '#0E2A47' }}>Enroll Now</Link>
          <p className="mt-8 text-sm" style={{ color: 'rgba(255,255,255,0.55)' }}>{ENTITY_STATEMENT}</p>
        </div>
      </section>
      <Footer />
    </div>
  );
}
