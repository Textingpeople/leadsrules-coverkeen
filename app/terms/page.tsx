import type { Metadata } from 'next';
import LegalPage, { H2, P, A, ContactBlock, SmsProgramDetails } from '../components/LegalPage';
import { BUSINESS } from '../lib/business';
import { POSITIONING } from '../lib/smsProgram';

export const metadata: Metadata = { title: 'Terms & Conditions — Cover Keen' };

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions">
      <H2>1. Acceptance of Terms</H2>
      <P>
        By using {BUSINESS.website} (the &quot;Site&quot;), operated by {BUSINESS.legalName} d/b/a {BUSINESS.displayName}, you agree to these Terms &amp; Conditions. If you do not agree, please do not use the Site.
      </P>
      <H2>2. Our Service</H2>
      <P>
        {POSITIONING} The service is available only to current employees of participating employers who enroll with a Company ID. {BUSINESS.displayName} is not an insurance company, agent or broker.
      </P>
      <H2>3. Accuracy of Information</H2>
      <P>
        You agree to provide accurate information when you enroll. Concierge guidance is general information about the policy you already have and is not legal or financial advice. Your insurer&apos;s policy documents control your coverage.
      </P>
      <H2 id="sms">4. SMS Terms</H2>
      <SmsProgramDetails />
      <P>See our <A href="/sms-terms">SMS Terms &amp; Conditions</A> for full details.</P>
      <H2>5. Limitation of Liability</H2>
      <P>
        To the extent permitted by law, {BUSINESS.displayName} is not liable for indirect, incidental or consequential damages arising from your use of the Site.
      </P>
      <H2>6. Changes</H2>
      <P>We may update these Terms from time to time. The date above shows when they were last updated.</P>
      <H2>7. Contact</H2>
      <ContactBlock />
    </LegalPage>
  );
}
