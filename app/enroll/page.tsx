'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { SMS_CTA_TEXT } from '../lib/smsProgram';

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Publicly viewable enrollment form. The Company ID is required to submit,
// but the page and the full SMS consent language load for anyone, so
// carrier reviewers can see the opt-in without an account.
export default function EnrollPage() {
  const [form, setForm] = useState({ companyId: '', firstName: '', lastName: '', email: '', phone: '', insurer: '' });
  const [smsOptIn, setSmsOptIn] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.companyId.trim()) return setError('Enter the Company ID from your employer.');
    if (!form.firstName.trim() || !form.lastName.trim()) return setError('Enter your first and last name.');
    if (!isValidEmail(form.email)) return setError('Enter a valid work email address.');
    if (smsOptIn && form.phone.replace(/\D/g, '').length < 10) return setError('Enter a valid mobile number to receive text alerts.');
    if (!agreeTerms) return setError('Please agree to the Terms of Service and Privacy Policy.');
    setSubmitting(true);
    setTimeout(() => { setSubmitting(false); setSubmitted(true); }, 1200);
  };

  const input = 'w-full px-4 py-3 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-teal-600/30';
  const label = 'block text-xs font-semibold uppercase tracking-wider mb-2';

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="grid md:grid-cols-2 min-h-[calc(100vh-5rem)]">
        <div className="hidden md:flex flex-col justify-center p-12" style={{ background: 'linear-gradient(160deg, #0E2A47, #0F8B8D)' }}>
          <p className="text-xs font-semibold uppercase tracking-widest mb-6" style={{ color: '#F4A259' }}>Employee enrollment</p>
          <h2 className="text-4xl font-extrabold leading-tight mb-6" style={{ color: '#FFFFFF' }}>Your workplace auto insurance concierge.</h2>
          <p className="leading-relaxed max-w-sm" style={{ color: 'rgba(255,255,255,0.75)' }}>
            Enroll with the Company ID from your employer to get one-on-one help with the car insurance you already have. Free for employees of participating employers.
          </p>
        </div>

        <div className="flex flex-col justify-center px-6 py-16 md:px-12 lg:px-16">
          <div className="max-w-md w-full mx-auto">
            {submitted ? (
              <div className="text-center py-10">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5" style={{ backgroundColor: '#E0F2F1' }}>
                  <svg className="w-8 h-8" style={{ color: '#0F8B8D' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h1 className="text-3xl font-extrabold mb-3">You&apos;re enrolled, {form.firstName}!</h1>
                <p className="text-sm" style={{ color: '#475569' }}>Check your work email for next steps to set up your Cover Keen account.</p>
                {smsOptIn && (
                  <p className="text-xs mt-4" style={{ color: '#64748B' }}>You&apos;re opted in to Cover Keen Account Notifications. Reply STOP at any time to cancel.</p>
                )}
                <Link href="/" className="inline-block mt-8 px-7 py-3 rounded-xl text-white font-semibold" style={{ backgroundColor: '#0F8B8D' }}>Back to Home</Link>
              </div>
            ) : (
              <>
                <h1 className="text-3xl font-extrabold mb-2">Enroll in Cover Keen</h1>
                <p className="text-sm mb-8" style={{ color: '#475569' }}>For employees of participating employers. Your Company ID is in your HR benefits materials.</p>
                <form onSubmit={onSubmit} noValidate className="space-y-4">
                  <div>
                    <label htmlFor="companyId" className={label} style={{ color: '#475569' }}>Company ID *</label>
                    <input id="companyId" name="companyId" value={form.companyId} onChange={onChange} placeholder="e.g. CK-ACME01" className={input} style={{ borderColor: '#CBD5E1' }} />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="firstName" className={label} style={{ color: '#475569' }}>First name *</label>
                      <input id="firstName" name="firstName" autoComplete="given-name" value={form.firstName} onChange={onChange} className={input} style={{ borderColor: '#CBD5E1' }} />
                    </div>
                    <div>
                      <label htmlFor="lastName" className={label} style={{ color: '#475569' }}>Last name *</label>
                      <input id="lastName" name="lastName" autoComplete="family-name" value={form.lastName} onChange={onChange} className={input} style={{ borderColor: '#CBD5E1' }} />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="email" className={label} style={{ color: '#475569' }}>Work email *</label>
                    <input id="email" name="email" type="email" autoComplete="email" value={form.email} onChange={onChange} className={input} style={{ borderColor: '#CBD5E1' }} />
                  </div>
                  <div>
                    <label htmlFor="phone" className={label} style={{ color: '#475569' }}>Mobile number</label>
                    <input id="phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={onChange} className={input} style={{ borderColor: '#CBD5E1' }} />
                  </div>
                  <div>
                    <label htmlFor="insurer" className={label} style={{ color: '#475569' }}>Current auto insurer</label>
                    <input id="insurer" name="insurer" value={form.insurer} onChange={onChange} className={input} style={{ borderColor: '#CBD5E1' }} />
                  </div>

                  <label className="flex items-start gap-3 cursor-pointer pt-2">
                    <input type="checkbox" checked={smsOptIn} onChange={(e) => { setSmsOptIn(e.target.checked); setError(''); }} className="mt-1 w-4 h-4 flex-shrink-0 accent-teal-700" />
                    <span className="text-xs leading-relaxed" style={{ color: '#475569' }}>
                      {SMS_CTA_TEXT} I agree to the{' '}
                      <Link href="/sms-terms" className="underline" style={{ color: '#0F8B8D' }}>SMS Terms</Link>,{' '}
                      <Link href="/terms" className="underline" style={{ color: '#0F8B8D' }}>Terms of Service</Link> and{' '}
                      <Link href="/privacy" className="underline" style={{ color: '#0F8B8D' }}>Privacy Policy</Link>.
                    </span>
                  </label>

                  <label className="flex items-start gap-3 cursor-pointer">
                    <input type="checkbox" checked={agreeTerms} onChange={(e) => { setAgreeTerms(e.target.checked); setError(''); }} className="mt-1 w-4 h-4 flex-shrink-0 accent-teal-700" />
                    <span className="text-xs leading-relaxed" style={{ color: '#475569' }}>
                      I agree to the{' '}
                      <Link href="/terms" className="underline" style={{ color: '#0F8B8D' }}>Terms of Service</Link> and{' '}
                      <Link href="/privacy" className="underline" style={{ color: '#0F8B8D' }}>Privacy Policy</Link>. *
                    </span>
                  </label>

                  {error && <p className="text-xs text-red-600">{error}</p>}

                  <button type="submit" disabled={submitting}
                    className="w-full py-3.5 text-white font-bold rounded-xl transition-opacity hover:opacity-90"
                    style={{ backgroundColor: submitting ? '#94A3B8' : '#0F8B8D' }}>
                    {submitting ? 'Enrolling…' : 'Enroll'}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
