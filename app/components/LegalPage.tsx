import Navbar from './Navbar';
import Footer from './Footer';
import { BUSINESS } from '../lib/business';
import { SMS_PROGRAM_NAME, SMS_MESSAGE_TYPES, SMS_NOT_INCLUDED, SMS_DISCLOSURES, SMS_SAMPLE_MESSAGES, SMS_KEYWORD_RESPONSES } from '../lib/smsProgram';

export const LAST_UPDATED = 'December 2, 2026';

export function H2({ id, children }: { id?: string; children: React.ReactNode }) {
  return <h2 id={id} className="text-2xl font-bold mt-10 mb-4 scroll-mt-24">{children}</h2>;
}

export function P({ children }: { children: React.ReactNode }) {
  return <p className="mb-5 leading-relaxed" style={{ color: '#475569' }}>{children}</p>;
}

export function UL({ items }: { items: readonly string[] }) {
  return (
    <ul className="list-disc pl-6 mb-5 space-y-2" style={{ color: '#475569' }}>
      {items.map((i) => <li key={i}>{i}</li>)}
    </ul>
  );
}

export function A({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} className="underline" style={{ color: '#0F8B8D' }}>{children}</a>;
}

export function ContactBlock() {
  return (
    <P>
      {BUSINESS.legalName} d/b/a {BUSINESS.displayName}<br />
      {BUSINESS.address.line1}, {BUSINESS.address.line2}<br />
      Email: <A href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</A><br />
      Phone: <A href={`tel:${BUSINESS.phoneE164}`}>{BUSINESS.phoneDisplay}</A>
    </P>
  );
}

/** Shared SMS program section used in Terms, Privacy and SMS Terms. */
export function SmsProgramDetails() {
  return (
    <>
      <P>
        {BUSINESS.displayName} offers the <strong>{SMS_PROGRAM_NAME}</strong> program, automated account notification text messages, to employees of participating employers who separately and affirmatively opt in by checking the optional SMS consent checkbox at {BUSINESS.website}/enroll. The checkbox is never pre-checked. Messages include:
      </P>
      <UL items={SMS_MESSAGE_TYPES} />
      <P>{SMS_NOT_INCLUDED}</P>
      <UL items={SMS_DISCLOSURES} />
      <p className="mb-3 font-semibold" style={{ color: '#0E2A47' }}>Sample messages:</p>
      <UL items={SMS_SAMPLE_MESSAGES.map((m) => `“${m}”`)} />
      <p className="mb-3 font-semibold" style={{ color: '#0E2A47' }}>Keyword responses:</p>
      <UL items={Object.entries(SMS_KEYWORD_RESPONSES).map(([k, v]) => `${k}: “${v}”`)} />
      <P>Carriers are not liable for delayed or undelivered messages.</P>
    </>
  );
}

export default function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="py-14" style={{ backgroundColor: '#EEF5F6' }}>
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl font-extrabold mb-3">{title}</h1>
          <p style={{ color: '#64748B' }}>Last Updated: {LAST_UPDATED}</p>
        </div>
      </section>
      <section className="max-w-4xl mx-auto px-6 py-12">{children}</section>
      <Footer />
    </div>
  );
}
