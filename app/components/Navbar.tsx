'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/how-it-works', label: 'How It Works' },
  { href: '/employers', label: 'For Employers' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b" style={{ borderColor: '#E2E8F0' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" alt="Cover Keen" className="h-10 w-auto" />
          </Link>
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ href, label }) => (
              <Link key={href} href={href} className="px-4 py-2 rounded-lg text-sm transition-colors"
                style={{ color: pathname === href ? '#0F8B8D' : '#334155', fontWeight: pathname === href ? 600 : 500 }}>
                {label}
              </Link>
            ))}
            <Link href="/enroll" className="ml-4 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: '#0F8B8D' }}>
              Employee Enrollment
            </Link>
          </div>
          <button className="md:hidden p-2 rounded-lg" aria-label="Menu" onClick={() => setMobileOpen(!mobileOpen)} style={{ color: '#0E2A47' }}>
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        {mobileOpen && (
          <div className="md:hidden pb-4 border-t" style={{ borderColor: '#E2E8F0' }}>
            <div className="pt-4 space-y-1">
              {navLinks.map(({ href, label }) => (
                <Link key={href} href={href} className="block px-4 py-3 rounded-lg text-sm font-medium"
                  style={{ color: pathname === href ? '#0F8B8D' : '#334155' }} onClick={() => setMobileOpen(false)}>
                  {label}
                </Link>
              ))}
              <Link href="/enroll" className="block mt-3 px-4 py-3 rounded-xl text-sm font-semibold text-white text-center"
                style={{ backgroundColor: '#0F8B8D' }} onClick={() => setMobileOpen(false)}>
                Employee Enrollment
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
