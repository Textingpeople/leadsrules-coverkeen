import type { Metadata } from 'next';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { BUSINESS } from '../lib/business';
import { SMS_PROGRAM_NAME, SMS_MESSAGE_TYPES, SMS_NOT_INCLUDED, SMS_PRIVACY_NOTE, SMS_DISCLOSURES, SMS_SAMPLE_MESSAGES, SMS_KEYWORD_RESPONSES } from '../lib/smsProgram';

export const metadata: Metadata = {
  title: 'Carrier & Short Code Program Summary — GH Trial',
};

export default function SmsCompliancePage() {
  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FFFFFF' }}>
      <Navbar />
      <section className="py-12" style={{ backgroundColor: '#F5F7FA' }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-extrabold mb-4" style={{ color: '#1F2937' }}>Carrier &amp; Short Code Program Summary</h1>
          <p className="text-lg" style={{ color: '#6B7280' }}>For wireless carrier and CTIA review.</p>
        </div>
      </section>
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="prose prose-lg max-w-none">

          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>Business Information</h2>
          <table className="w-full text-sm mb-6" style={{ color: '#6B7280' }}>
            <tbody>
              <tr><td className="pr-4 py-1 font-semibold" style={{ color: '#1F2937' }}>Legal Entity Name</td><td>{BUSINESS.legalName}</td></tr>
              <tr><td className="pr-4 py-1 font-semibold" style={{ color: '#1F2937' }}>Display / Brand Name</td><td>{BUSINESS.displayName}</td></tr>
              <tr><td className="pr-4 py-1 font-semibold" style={{ color: '#1F2937' }}>Program Name</td><td>{SMS_PROGRAM_NAME}</td></tr>
              <tr><td className="pr-4 py-1 font-semibold" style={{ color: '#1F2937' }}>Address</td><td>{BUSINESS.address.line1}, {BUSINESS.address.line2}</td></tr>
              <tr><td className="pr-4 py-1 font-semibold" style={{ color: '#1F2937' }}>Phone</td><td><a href={`tel:${BUSINESS.phoneE164}`} style={{ color: '#E8622A' }}>{BUSINESS.phoneDisplay}</a></td></tr>
              <tr><td className="pr-4 py-1 font-semibold" style={{ color: '#1F2937' }}>Email</td><td><a href={`mailto:${BUSINESS.email}`} style={{ color: '#E8622A' }}>{BUSINESS.email}</a></td></tr>
              <tr><td className="pr-4 py-1 font-semibold" style={{ color: '#1F2937' }}>Website</td><td>{BUSINESS.website}</td></tr>
              <tr><td className="pr-4 py-1 font-semibold" style={{ color: '#1F2937' }}>Industry / Vertical</td><td>Professional &amp; Legal Information Services (Employee Benefits)</td></tr>
            </tbody>
          </table>

          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>Use Case</h2>
          <p className="mb-4" style={{ color: '#6B7280' }}>
            {BUSINESS.displayName} is an AI-powered legal information platform offered as a voluntary employee benefit through enrolled employers. {BUSINESS.displayName} is not a law firm and does not provide legal advice or legal representation. The <strong>{SMS_PROGRAM_NAME}</strong> program sends automated Account Notifications only, to employees who have separately and affirmatively opted in. Message types include:
          </p>
          <ul className="list-disc pl-6 mb-4 space-y-2" style={{ color: '#6B7280' }}>
            {SMS_MESSAGE_TYPES.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <p className="mb-6 text-sm" style={{ color: '#6B7280' }}>{SMS_NOT_INCLUDED}</p>
          <p className="mb-6 text-sm" style={{ color: '#6B7280' }}>{SMS_PRIVACY_NOTE}</p>

          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>Opt-In Flow</h2>
          <ol className="list-decimal pl-6 mb-6 space-y-2" style={{ color: '#6B7280' }}>
            <li>Employee of an enrolled employer visits {BUSINESS.website}/signup and enters their name, work email, and Employee ID supplied by HR.</li>
            <li>Employee reviews and agrees to the Privacy Policy and Terms of Service (required to enroll).</li>
            <li>On the same confirmation step, the employee is presented with a separate, unchecked web form SMS consent checkbox describing message types, disclosures, and opt-out/help instructions. Opting in is optional and not a condition of enrollment or purchase.</li>
            <li>If checked, the employee&apos;s mobile number and opt-in timestamp are recorded, and a welcome/confirmation message is sent.</li>
          </ol>

          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>Opt-In Keywords</h2>
          <p className="mb-6" style={{ color: '#6B7280' }}>Web form checkbox opt-in only (see above). No keyword-based opt-in is used.</p>

          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>Opt-Out &amp; Help Keywords</h2>
          <ul className="list-disc pl-6 mb-6 space-y-2" style={{ color: '#6B7280' }}>
            <li><strong>Opt-out:</strong> STOP, STOPALL, UNSUBSCRIBE, CANCEL, END, QUIT</li>
            <li><strong>Resubscribe:</strong> START</li>
            <li><strong>Help:</strong> HELP, INFO</li>
          </ul>

          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>Sample Messages</h2>
          <ul className="list-disc pl-6 mb-4 space-y-2" style={{ color: '#6B7280' }}>
            {SMS_SAMPLE_MESSAGES.map((m) => <li key={m}>&quot;{m}&quot;</li>)}
          </ul>
          <p className="mb-2 text-sm font-semibold" style={{ color: '#1F2937' }}>START, HELP and STOP auto-replies:</p>
          <ul className="list-disc pl-6 mb-6 space-y-2" style={{ color: '#6B7280' }}>
            <li><strong>START:</strong> &quot;{SMS_KEYWORD_RESPONSES.START}&quot;</li>
            <li><strong>HELP:</strong> &quot;{SMS_KEYWORD_RESPONSES.HELP}&quot;</li>
            <li><strong>STOP:</strong> &quot;{SMS_KEYWORD_RESPONSES.STOP}&quot;</li>
          </ul>

          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>Disclosures</h2>
          <ul className="list-disc pl-6 mb-6 space-y-2" style={{ color: '#6B7280' }}>
            {SMS_DISCLOSURES.map((d) => <li key={d}>{d}</li>)}
          </ul>

          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>Data Sharing</h2>
          <p className="mb-6" style={{ color: '#6B7280' }}>
            No mobile information is shared with or sold to third parties or affiliates for marketing or promotional purposes. Text messaging originator opt-in data and consent will not be shared with any third parties. See our <a href="/privacy" style={{ color: '#E8622A' }}>Privacy Policy</a> and <a href="/sms-terms" style={{ color: '#E8622A' }}>SMS Terms &amp; Conditions</a> for full details.
          </p>

          <h2 className="text-2xl font-bold mt-8 mb-4" style={{ color: '#1F2937' }}>Links</h2>
          <ul className="list-disc pl-6 mb-6 space-y-2" style={{ color: '#6B7280' }}>
            <li><a href="/privacy" style={{ color: '#E8622A' }}>Privacy Policy</a></li>
            <li><a href="/terms" style={{ color: '#E8622A' }}>Terms of Service</a></li>
            <li><a href="/sms-terms" style={{ color: '#E8622A' }}>SMS Terms &amp; Conditions</a></li>
            <li><a href="/signup" style={{ color: '#E8622A' }}>Opt-In Form (Signup)</a></li>
          </ul>

        </div>
      </section>
      <Footer />
    </div>
  );
}
