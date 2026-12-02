import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { BUSINESS } from '../lib/business';

export const metadata: Metadata = { title: 'For Employers — Cover Keen' };

const benefits = [
  { title: 'Free for your employees', desc: 'Cover Keen is offered as a no-cost benefit for employees who drive.' },
  { title: 'Simple to roll out', desc: 'Enroll your company, then share your Company ID with your team. Employees sign themselves up.' },
  { title: 'Private by design', desc: 'Employees’ policy details stay between them and their concierge. We do not share them with you.' },
  { title: 'No sales to your team', desc: 'Cover Keen doesn’t sell insurance, compare quotes or refer anyone to insurers.' },
];

export default function EmployersPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="py-24" style={{ backgroundColor: '#0E2A47' }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 style={{ fontWeight: 800, fontSize: 'clamp(2.2rem, 5vw, 3.2rem)', color: '#FFFFFF', lineHeight: 1.15 }}>A practical benefit for employees who drive.</h1>
          <p className="mt-6 text-lg" style={{ color: 'rgba(255,255,255,0.75)' }}>
            Give your team one-on-one help with the car insurance they already have — policy reviews, renewal reminders and accident checklists.
          </p>
        </div>
      </section>
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-6">
          {benefits.map((b) => (
            <div key={b.title} className="flex gap-4 p-7 rounded-2xl border" style={{ borderColor: '#E2E8F0' }}>
              <CheckCircle className="w-6 h-6 flex-shrink-0 mt-0.5" style={{ color: '#0F8B8D' }} />
              <div>
                <h3 className="font-bold mb-1">{b.title}</h3>
                <p className="text-sm" style={{ color: '#475569' }}>{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-14">
          <Link href="/contact" className="inline-block px-8 py-4 rounded-xl font-semibold text-white" style={{ backgroundColor: '#0F8B8D' }}>Contact us to enroll your company</Link>
          <p className="mt-4 text-sm" style={{ color: '#64748B' }}>Or call <a href={`tel:${BUSINESS.phoneE164}`} className="underline">{BUSINESS.phoneDisplay}</a></p>
        </div>
      </section>
      <Footer />
    </div>
  );
}
