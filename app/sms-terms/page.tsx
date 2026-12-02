import type { Metadata } from 'next';
import LegalPage, { H2, P, A, ContactBlock, SmsProgramDetails } from '../components/LegalPage';
import { BUSINESS } from '../lib/business';

export const metadata: Metadata = { title: 'SMS Terms — Cover Keen' };

export default function SmsTermsPage() {
  return (
    <LegalPage title="SMS Terms & Conditions">
      <H2>1. Program Description</H2>
      <SmsProgramDetails />
      <H2>2. How to Opt In</H2>
      <P>
        Employees of participating employers enroll at {BUSINESS.website}/enroll with the Company ID from their employer, then check the optional, unchecked SMS consent checkbox and submit. Opting in is optional and not a condition of enrollment or employment.
      </P>
      <H2>3. How to Opt Out</H2>
      <P>
        Reply <strong>STOP</strong> at any time to cancel. You will receive one confirmation message and no further messages. Reply <strong>START</strong> to resubscribe. Reply <strong>HELP</strong> for help, or contact us at <A href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</A> or <A href={`tel:${BUSINESS.phoneE164}`}>{BUSINESS.phoneDisplay}</A>.
      </P>
      <H2>4. Privacy</H2>
      <P>
        No mobile information will be shared with or sold to third parties or affiliates for marketing or promotional purposes. Text messaging originator opt-in data and consent will not be shared with any third parties. See our <A href="/privacy">Privacy Policy</A>.
      </P>
      <H2>5. Contact</H2>
      <ContactBlock />
    </LegalPage>
  );
}
