import type { Metadata } from 'next';
import LegalPage, { H2, P, UL, A, ContactBlock, SmsProgramDetails } from '../components/LegalPage';
import { BUSINESS } from '../lib/business';

export const metadata: Metadata = { title: 'Privacy Policy — Cover Keen' };

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <H2>1. Introduction</H2>
      <P>
        {BUSINESS.legalName} d/b/a {BUSINESS.displayName} (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) respects your privacy. This Privacy Policy explains how we collect, use and protect information when you visit {BUSINESS.website} or enroll in the Cover Keen employee benefit.
      </P>
      <H2>2. Information We Collect</H2>
      <UL items={[
        'Name, work email, mobile number and Company ID you enter when you enroll',
        'Your current auto insurer and policy details you choose to add to your account',
        'Messages you send through our contact form',
        'Your SMS consent preference and the date, time and page of your opt-in',
        'Basic technical data such as browser type and pages visited',
      ]} />
      <H2>3. How We Use Your Information</H2>
      <UL items={[
        'To provide your concierge benefit: policy reviews, renewal tracking and claims checklists',
        'To send account notification text messages you have opted in to receive',
        'To answer questions you send us',
        'To improve our website and comply with legal obligations',
      ]} />
      <H2 id="sms">4. SMS Messaging</H2>
      <SmsProgramDetails />
      <P>
        <strong>Mobile information will not be shared with third parties or affiliates for marketing or promotional purposes.</strong> Text messaging originator opt-in data and consent will not be shared with any third parties. All the above categories exclude text messaging originator opt-in data and consent.
      </P>
      <H2>5. Sharing</H2>
      <P>
        We do not sell your personal information and we do not share it with insurers or agents. We share information only with service providers who help us operate our website and messaging (subject to the SMS restrictions above), or when required by law. We do not share your policy details with your employer.
      </P>
      <H2>6. Your Choices</H2>
      <P>
        You can opt out of text messages at any time by replying STOP. To access or delete your information, email <A href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</A>.
      </P>
      <H2>7. Contact Us</H2>
      <ContactBlock />
    </LegalPage>
  );
}
