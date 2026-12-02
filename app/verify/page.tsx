'use client';

import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';

// Standalone phone verification page. Stores nothing. Requires ?destination=.
// On submit, sends the visitor to the destination URL, dropping the `phone`
// param and keeping every other query param.

function parseDestination(raw: string | null): URL | null {
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return null;
    return url;
  } catch {
    return null;
  }
}

function VerifyContent() {
  const searchParams = useSearchParams();
  const destination = parseDestination(searchParams.get('destination'));
  const [phone, setPhone] = useState(searchParams.get('phone') ?? '');
  const [error, setError] = useState('');
  const [redirecting, setRedirecting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination) return;
    if (phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid mobile phone number.');
      return;
    }
    setError('');
    setRedirecting(true);

    const target = new URL(destination.toString());
    searchParams.forEach((value, key) => {
      if (key === 'destination' || key === 'phone') return;
      target.searchParams.append(key, value);
    });
    target.searchParams.delete('phone');
    window.location.href = target.toString();
  };

  return (
    <div className="w-full max-w-md">
      <div className="flex justify-center mb-8">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.svg" alt="Cover Keen" className="h-12 w-auto" />
      </div>

      <div className="bg-white rounded-2xl p-8 border" style={{ borderColor: '#E2E8F0' }}>
        {destination ? (
          <form onSubmit={handleSubmit} noValidate>
            <p className="text-xs font-semibold uppercase tracking-widest mb-4" style={{ color: '#0F8B8D' }}>Phone Verification</p>
            <h1 className="text-3xl font-extrabold mb-2" style={{ color: '#0E2A47' }}>Verify your phone number.</h1>
            <p className="text-sm leading-relaxed mb-8" style={{ color: '#334155' }}>
              Enter your mobile phone number to continue.
            </p>

            <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: '#334155' }}>
              Mobile Phone *
            </label>
            <input
              id="phone" type="tel" name="phone" autoComplete="tel" required
              value={phone}
              onChange={(e) => { setPhone(e.target.value); setError(''); }}
              placeholder="(555) 555-5555"
              className="w-full px-4 py-3 rounded-xl text-sm border focus:outline-none"
              style={{ borderColor: error ? '#DC2626' : '#E5E7EB', color: '#111827' }}
            />
            {error && <p className="text-xs text-red-600 mt-1">{error}</p>}

            <button
              type="submit" disabled={redirecting}
              className="w-full mt-6 py-3 text-white font-bold rounded-xl transition-opacity hover:opacity-90"
              style={{ backgroundColor: redirecting ? '#9CA3AF' : '#0F8B8D', cursor: redirecting ? 'not-allowed' : 'pointer' }}
            >
              {redirecting ? 'Continuing…' : 'Continue →'}
            </button>
          </form>
        ) : (
          <div className="text-center py-4">
            <h1 className="text-2xl font-extrabold mb-3" style={{ color: '#0E2A47' }}>We couldn&apos;t load this page.</h1>
            <p className="text-sm leading-relaxed" style={{ color: '#334155' }}>
              This verification link is missing or has an invalid destination. Please return to where you started and try the link again.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function VerifyPage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-12" style={{ backgroundColor: '#EEF5F6' }}>
      <Suspense fallback={null}>
        <VerifyContent />
      </Suspense>
    </main>
  );
}
