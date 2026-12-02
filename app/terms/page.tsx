import type { Metadata } from 'next';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { BUSINESS } from '../lib/business';
import { SMS_PROGRAM_NAME, SMS_MESSAGE_TYPES, SMS_NOT_INCLUDED, SMS_PRIVACY_NOTE, SMS_DISCLOSURES, SMS_SAMPLE_MESSAGES } from '../lib/smsProgram';

export const metadata: Metadata = {
  title: 'Terms of Service — GH Trial',
};

export default function TermsPage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FFFFFF' }}>
      <Navbar />
      <section className="py-12" style={{ backgroundColor: '#F5F7FA' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold mb-4" style={{ color: '#1F2937' }}>Terms of Service</h1>
          <p className="text-lg" style={{ color: '#6B7280' }}>Last Updated: November 9, 2026</p>
        </div>
      </section>
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="prose prose-lg max-w-none">
          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>1. Acceptance of Terms</h2>
          <p className="mb-6" style={{ color: '#6B7280' }}>
            By accessing or using {BUSINESS.displayName}&apos;s service (&quot;Service&quot;), you agree to be bound by these Terms of Service (&quot;Terms&quot;). If you do not agree to these Terms, you may not access or use the Service.
          </p>
          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>2. Description of Service</h2>
          <p className="mb-6" style={{ color: '#6B7280' }}>
            {BUSINESS.displayName} is an AI-powered legal information platform offered as an employee benefit through enrolled employers, accessible through {BUSINESS.website}. Only employees of enrolled employers, verified by a valid Employee ID, may enroll — there is no public or consumer signup.
          </p>
          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>3. Not Legal Advice; No Attorney-Client Relationship</h2>
          <p className="mb-6" style={{ color: '#6B7280' }}>
            {BUSINESS.displayName} is NOT a law firm. {BUSINESS.displayName} does not provide legal advice, legal representation, or attorney consultations, and does not perform attorney review of documents. The Service is intended to provide general, plain-language legal information, document and timeline organization assistance, checklists and templates, and referrals to licensed attorneys, state bar referral services, and legal aid organizations. Use of the Service does not create an attorney-client relationship between you and {BUSINESS.displayName} or any attorney referenced by the Service.
          </p>
          <div className="mb-6 p-5 rounded-xl" style={{ backgroundColor: '#FEF2F2', border: '1px solid #FECACA' }}>
            <p className="text-sm mb-2" style={{ color: '#991B1B' }}>
              If you have a court date, filing deadline, arrest, or other urgent legal matter, contact a licensed attorney or your local legal aid office right away. In an emergency, call 911.
            </p>
            <p className="text-sm" style={{ color: '#991B1B' }}>
              GH Trial&apos;s assistant uses artificial intelligence. AI responses can contain errors. Always verify important information with a licensed attorney.
            </p>
          </div>
          <h2 id="sms" className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>4. SMS Communications — {SMS_PROGRAM_NAME}</h2>
          <p className="mb-4" style={{ color: '#6B7280' }}>
            By separately and affirmatively opting in via the web form checkbox at enrollment, you agree to receive automated Account Notification text messages from {BUSINESS.displayName} as part of the <strong>{SMS_PROGRAM_NAME}</strong> program, including:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2" style={{ color: '#6B7280' }}>
            {SMS_MESSAGE_TYPES.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <p className="mb-4 text-sm" style={{ color: '#6B7280' }}>{SMS_NOT_INCLUDED}</p>
          <p className="mb-4 text-sm" style={{ color: '#6B7280' }}>{SMS_PRIVACY_NOTE}</p>
          <ul className="list-disc pl-6 mb-4 space-y-2" style={{ color: '#6B7280' }}>
            {SMS_DISCLOSURES.map((d) => <li key={d}>{d}</li>)}
          </ul>
          <p className="mb-4 text-sm font-semibold" style={{ color: '#1F2937' }}>Sample messages:</p>
          <ul className="list-disc pl-6 mb-6 space-y-2" style={{ color: '#6B7280' }}>
            {SMS_SAMPLE_MESSAGES.map((m) => <li key={m}>&quot;{m}&quot;</li>)}
          </ul>
          <p className="mb-6" style={{ color: '#6B7280' }}>
            See our <a href="/sms-terms" style={{ color: '#E8622A' }}>SMS Terms &amp; Conditions</a> for full details.
          </p>
          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>5. Limitation of Liability</h2>
          <p className="mb-6" style={{ color: '#6B7280' }}>
            {BUSINESS.displayName} shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the Service.
          </p>
          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>6. Contact</h2>
          <p className="mb-6" style={{ color: '#6B7280' }}>
            For questions about these Terms, contact us at <a href={`mailto:${BUSINESS.email}`} style={{ color: '#E8622A' }}>{BUSINESS.email}</a>, <a href={`tel:${BUSINESS.phoneE164}`} style={{ color: '#E8622A' }}>{BUSINESS.phoneDisplay}</a>, or {BUSINESS.address.line1}, {BUSINESS.address.line2}.
          </p>
        </div>
      </section>
      <Footer />
    </div>
  );
}
