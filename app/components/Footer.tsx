import Link from 'next/link';
import { BUSINESS, ENTITY_STATEMENT } from '../lib/business';

const company = [
  { label: 'About Us', href: '/about' },
  { label: 'How It Works', href: '/how-it-works' },
  { label: 'For Employers', href: '/employers' },
  { label: 'Employee Enrollment', href: '/enroll' },
  { label: 'Contact Us', href: '/contact' },
];

const legal = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms & Conditions', href: '/terms' },
  { label: 'SMS Terms', href: '/sms-terms' },
];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#0E2A47', color: '#FFFFFF' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="Cover Keen" className="h-10 w-auto mb-5" style={{ filter: 'brightness(0) invert(1)', opacity: 0.9 }} />
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.9rem', lineHeight: 1.7, maxWidth: '300px' }}>
              A workplace auto insurance concierge, offered by employers as a free benefit.
            </p>
            <p className="mt-4 text-sm" style={{ color: 'rgba(255,255,255,0.55)', lineHeight: 1.8 }}>
              <a href={`mailto:${BUSINESS.email}`} style={{ color: 'inherit' }}>{BUSINESS.email}</a><br />
              <a href={`tel:${BUSINESS.phoneE164}`} style={{ color: 'inherit' }}>{BUSINESS.phoneDisplay}</a><br />
              {BUSINESS.address.line1}<br />
              {BUSINESS.address.line2}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: 'rgba(255,255,255,0.4)' }}>Company</p>
            <ul className="space-y-3">
              {company.map(item => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm hover:text-white transition-colors" style={{ color: 'rgba(255,255,255,0.65)' }}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: 'rgba(255,255,255,0.4)' }}>Legal</p>
            <ul className="space-y-3">
              {legal.map(item => (
                <li key={item.label}>
                  <Link href={item.href} className="text-sm hover:text-white transition-colors" style={{ color: 'rgba(255,255,255,0.65)' }}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="pt-8 text-center text-sm" style={{ borderTop: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.45)' }}>
          <p className="mb-2 max-w-2xl mx-auto">Cover Keen doesn&apos;t sell insurance, compare quotes or refer anyone to insurers. It works only with the policy the employee already has.</p>
          <p className="mb-2">{ENTITY_STATEMENT}</p>
          <p>&copy; {new Date().getFullYear()} {BUSINESS.displayName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
