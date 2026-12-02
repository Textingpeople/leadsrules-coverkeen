'use client';

import { useState } from 'react';
import Link from 'next/link';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Account sign-in. Sample text messages link here, so it must load publicly.
export default function AccountPage() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="py-24" style={{ backgroundColor: '#EEF5F6' }}>
        <div className="max-w-md mx-auto px-6">
          <div className="bg-white rounded-2xl p-8 border" style={{ borderColor: '#E2E8F0' }}>
            <h1 className="text-3xl font-extrabold mb-2">Your account</h1>
            <p className="text-sm mb-6" style={{ color: '#475569' }}>Sign in to see your policy summary, renewal date, claims checklist and concierge appointments.</p>
            {sent ? (
              <p className="text-sm" style={{ color: '#0F8B8D' }}>If {email} is enrolled, we sent a sign-in link to it.</p>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); if (email) setSent(true); }} className="space-y-4">
                <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider" style={{ color: '#475569' }}>Work email</label>
                <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3 rounded-xl text-sm border focus:outline-none" style={{ borderColor: '#CBD5E1' }} />
                <button type="submit" className="w-full py-3 rounded-xl text-white font-semibold" style={{ backgroundColor: '#0F8B8D' }}>Email me a sign-in link</button>
              </form>
            )}
            <p className="text-xs mt-6" style={{ color: '#64748B' }}>Not enrolled yet? <Link href="/enroll" className="underline" style={{ color: '#0F8B8D' }}>Enroll with your Company ID</Link>.</p>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
