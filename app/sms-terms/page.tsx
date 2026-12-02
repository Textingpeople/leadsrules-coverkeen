import type { Metadata } from 'next';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { BUSINESS } from '../lib/business';
import { SMS_PROGRAM_NAME, SMS_MESSAGE_TYPES, SMS_NOT_INCLUDED, SMS_PRIVACY_NOTE, SMS_DISCLOSURES, SMS_SAMPLE_MESSAGES } from '../lib/smsProgram';

export const metadata: Metadata = {
  title: 'SMS Terms — GH Trial',
};

export default function SmsTermsPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FFFFFF' }}>
      <Navbar />
      <section className="py-12" style={{ backgroundColor: '#F5F7FA' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold mb-4" style={{ color: '#1F2937' }}>SMS Terms &amp; Conditions</h1>
          <p className="text-lg" style={{ color: '#6B7280' }}>Last Updated: November 9, 2026</p>
        </div>
      </section>
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="prose prose-lg max-w-none">
          <div className="mb-8 p-5 rounded-xl" style={{ backgroundColor: '#F5F7FA', border: '1px solid #E5E7EB' }}>
            <p className="text-sm" style={{ color: '#6B7280' }}>
              {BUSINESS.displayName} ({BUSINESS.legalName}) is an AI-powered legal information platform offered as an employee benefit. {BUSINESS.displayName} is not a law firm and does not provide legal advice or legal representation. SMS opt-in is never required to use the service.
            </p>
          </div>

          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>1. Program Description</h2>
          <p className="mb-4" style={{ color: '#6B7280' }}>
            {BUSINESS.legalName} d/b/a {BUSINESS.displayName} (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) offers the <strong>{SMS_PROGRAM_NAME}</strong> program — automated Account Notifications only — to employees of enrolled employers who separately and affirmatively opt in during enrollment or account setup. Message types include:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2" style={{ color: '#6B7280' }}>
            {SMS_MESSAGE_TYPES.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <p className="mb-6 text-sm" style={{ color: '#6B7280' }}>{SMS_NOT_INCLUDED}</p>
          <p className="mb-6 text-sm" style={{ color: '#6B7280' }}>{SMS_PRIVACY_NOTE}</p>

          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>2. How to Opt In</h2>
          <p className="mb-6" style={{ color: '#6B7280' }}>
            You may opt in by checking the SMS consent checkbox during account enrollment at {BUSINESS.website}/signup. Opting in is optional and not a condition of enrollment or purchase.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>3. Sample Messages</h2>
          <ul className="list-disc pl-6 mb-6 space-y-2" style={{ color: '#6B7280' }}>
            {SMS_SAMPLE_MESSAGES.map((m) => <li key={m}>&quot;{m}&quot;</li>)}
          </ul>

          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>4. Disclosures</h2>
          <ul className="list-disc pl-6 mb-6 space-y-2" style={{ color: '#6B7280' }}>
            {SMS_DISCLOSURES.map((d) => <li key={d}>{d}</li>)}
          </ul>
          <p className="mb-6" style={{ color: '#6B7280' }}>
            To opt out at any time, reply <strong>STOP</strong>. To resubscribe, reply <strong>START</strong>. For help, reply <strong>HELP</strong>, or contact us at {BUSINESS.email} or <a href={`tel:${BUSINESS.phoneE164}`} style={{ color: '#E8622A' }}>{BUSINESS.phoneDisplay}</a>.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>5. Carrier Liability</h2>
          <p className="mb-6" style={{ color: '#6B7280' }}>
            Carriers are not liable for delayed or undelivered messages.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>6. Privacy</h2>
          <p className="mb-6" style={{ color: '#6B7280' }}>
            No mobile information will be shared with or sold to third parties or affiliates for marketing or promotional purposes. Text messaging originator opt-in data and consent will not be shared with any third parties. See our <a href="/privacy" style={{ color: '#E8622A' }}>Privacy Policy</a>, which also governs your use of the SMS program.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>7. Contact</h2>
          <p className="mb-6" style={{ color: '#6B7280' }}>
            {BUSINESS.legalName} d/b/a {BUSINESS.displayName}<br />
            {BUSINESS.address.line1}, {BUSINESS.address.line2}<br />
            Email: <a href={`mailto:${BUSINESS.email}`} style={{ color: '#E8622A' }}>{BUSINESS.email}</a><br />
            Phone: <a href={`tel:${BUSINESS.phoneE164}`} style={{ color: '#E8622A' }}>{BUSINESS.phoneDisplay}</a>
          </p>
        </div>
      </section>
      <Footer />
    </div>
  );
}
