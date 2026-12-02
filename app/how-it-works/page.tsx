import type { Metadata } from 'next';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { SMS_MESSAGE_TYPES } from '../lib/smsProgram';

export const metadata: Metadata = { title: 'How It Works — Cover Keen' };

const steps = [
  { num: '01', title: 'Your employer enrolls', desc: 'Your employer adds Cover Keen to its benefits and receives a Company ID to share with employees.' },
  { num: '02', title: 'You enroll', desc: 'Sign up at coverkeen.com/enroll with your Company ID, name, work email, mobile number and your current insurer.' },
  { num: '03', title: 'Use your account', desc: 'Get a policy summary, a renewal date tracker, a claims checklist and one-on-one concierge appointments by phone or chat.' },
];

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="py-20" style={{ backgroundColor: '#EEF5F6' }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 style={{ fontWeight: 800, fontSize: 'clamp(2.2rem, 5vw, 3.2rem)' }}>How it works</h1>
          <p className="mt-5 text-lg" style={{ color: '#475569' }}>Simple for employers to offer. Easy for employees to use.</p>
        </div>
      </section>
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6 lg:px-12 grid md:grid-cols-3 gap-10">
          {steps.map((s) => (
            <div key={s.num} className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-xl font-bold text-white" style={{ backgroundColor: '#0F8B8D' }}>{s.num}</div>
              <h3 className="text-lg font-bold mb-3">{s.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#475569' }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="pb-24">
        <div className="max-w-4xl mx-auto px-6 grid md:grid-cols-2 gap-8">
          <div className="p-8 rounded-2xl border" style={{ borderColor: '#E2E8F0' }}>
            <h2 className="text-xl font-bold mb-4">What Cover Keen does</h2>
            <ul className="space-y-2 text-sm list-disc pl-5" style={{ color: '#475569' }}>
              <li>Explains the coverage on your current policy</li>
              <li>Helps you prepare for your renewal</li>
              <li>Guides you through what to do after an accident</li>
              <li>Answers questions in one-on-one appointments</li>
            </ul>
          </div>
          <div className="p-8 rounded-2xl border" style={{ borderColor: '#E2E8F0' }}>
            <h2 className="text-xl font-bold mb-4">What Cover Keen doesn&apos;t do</h2>
            <ul className="space-y-2 text-sm list-disc pl-5" style={{ color: '#475569' }}>
              <li>Sell insurance</li>
              <li>Compare quotes</li>
              <li>Refer you to insurers or agents</li>
              <li>Share your policy details with your employer</li>
            </ul>
          </div>
          <div className="md:col-span-2 p-8 rounded-2xl" style={{ backgroundColor: '#EEF5F6' }}>
            <h2 className="text-xl font-bold mb-3">Optional text alerts</h2>
            <p className="text-sm mb-3" style={{ color: '#475569' }}>When you enroll, you can choose to receive account notification texts:</p>
            <ul className="space-y-1 text-sm list-disc pl-5 mb-4" style={{ color: '#475569' }}>
              {SMS_MESSAGE_TYPES.map((t) => <li key={t}>{t}</li>)}
            </ul>
            <p className="text-sm" style={{ color: '#475569' }}>No marketing texts. See our <Link href="/sms-terms" className="underline" style={{ color: '#0F8B8D' }}>SMS Terms</Link>.</p>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
