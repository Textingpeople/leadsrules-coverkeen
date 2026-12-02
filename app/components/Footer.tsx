import Link from 'next/link';
import Image from 'next/image';
import { BUSINESS } from '../lib/business';

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#1C2E5B', color: '#FFFFFF' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          {/* Brand — uses the actual uploaded PNG logo (inverted for dark bg) */}
          <div className="md:col-span-2">
            <div className="mb-5">
              <Image
                src="/logo.png"
                alt="GH Trial"
                width={130}
                height={44}
                className="h-11 w-auto object-contain"
                style={{ filter: 'brightness(0) invert(1)', opacity: 0.9 }}
              />
            </div>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.9rem', lineHeight: 1.7, maxWidth: '280px', fontFamily: 'Inter, sans-serif' }}>
              Access to legal benefits for every employee.
            </p>
            <p className="mt-4 text-sm" style={{ color: 'rgba(255,255,255,0.45)', fontFamily: 'Inter, sans-serif' }}>
              <a href={`mailto:${BUSINESS.email}`} style={{ color: 'inherit' }}>{BUSINESS.email}</a><br />
              <a href={`tel:${BUSINESS.phoneE164}`} style={{ color: 'inherit' }}>{BUSINESS.phoneDisplay}</a><br />
              {BUSINESS.address.line1}<br />
              {BUSINESS.address.line2}
            </p>
          </div>

          {/* Company */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Inter, sans-serif' }}>Company</p>
            <ul className="space-y-3">
              {[
                { label: 'About Us', href: '/about' },
                { label: 'Book a Demo', href: '/signup' },
                { label: 'Contact Us', href: '/contact' },
              ].map(item => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm hover:text-white transition-colors" style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'Inter, sans-serif' }}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-5" style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'Inter, sans-serif' }}>Legal</p>
            <ul className="space-y-3">
              {[
                { label: 'Privacy Policy', href: '/privacy' },
                { label: 'Terms of Service', href: '/terms' },
                { label: 'SMS Terms', href: '/sms-terms' },
                { label: 'Short Code Program Summary', href: '/sms-compliance' },
                { label: 'Contact', href: '/contact' },
              ].map(item => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm hover:text-white transition-colors" style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'Inter, sans-serif' }}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <p className="text-center mb-4" style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem', lineHeight: 1.6, maxWidth: '640px', margin: '0 auto 1rem' }}>
            GH Trial is an AI-powered legal information service and is not a law firm. GH Trial does not provide legal advice or legal representation, and use of GH Trial does not create an attorney-client relationship. GH Trial is available only to employees of enrolled employers.
          </p>
          <p className="text-center text-sm" style={{ color: 'rgba(255,255,255,0.35)', fontFamily: 'Inter, sans-serif' }}>
            &copy; {new Date().getFullYear()} {BUSINESS.displayName}. All rights reserved. {BUSINESS.legalName}.
          </p>
        </div>
      </div>
    </footer>
  );
}
