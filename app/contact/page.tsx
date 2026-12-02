'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { BUSINESS } from '../lib/business';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => { setSubmitting(false); setSubmitted(true); }, 1200);
  };

  const input = 'block w-full px-4 py-3 rounded-xl text-sm border focus:outline-none';

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <section className="py-14" style={{ backgroundColor: '#EEF5F6' }}>
        <div className="max-w-5xl mx-auto px-6">
          <h1 className="text-4xl font-extrabold mb-3">Contact Us</h1>
          <p className="text-lg" style={{ color: '#475569' }}>Employers interested in offering Cover Keen, or employees with questions about their account — we&apos;re here to help.</p>
        </div>
      </section>
      <section className="max-w-5xl mx-auto px-6 py-14 grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-2xl font-bold mb-6">Send us a message</h2>
          {submitted ? (
            <div className="rounded-2xl p-8 text-center" style={{ backgroundColor: '#E0F2F1' }}>
              <h3 className="text-xl font-bold mb-2">Message sent!</h3>
              <p style={{ color: '#475569' }}>Thanks for reaching out. We&apos;ll get back to you within 1–2 business days.</p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-1">Full name *</label>
                <input id="name" name="name" required value={form.name} onChange={onChange} className={input} style={{ borderColor: '#CBD5E1' }} />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-1">Email *</label>
                <input id="email" name="email" type="email" required value={form.email} onChange={onChange} className={input} style={{ borderColor: '#CBD5E1' }} />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-1">Message *</label>
                <textarea id="message" name="message" required rows={5} value={form.message} onChange={onChange} className={input} style={{ borderColor: '#CBD5E1' }} />
              </div>
              <button type="submit" disabled={submitting} className="w-full py-3 rounded-xl text-white font-semibold" style={{ backgroundColor: submitting ? '#94A3B8' : '#0F8B8D' }}>
                {submitting ? 'Sending…' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
        <div className="space-y-6">
          <h2 className="text-2xl font-bold mb-6">Get in touch</h2>
          {[
            { icon: Mail, label: 'Email', value: BUSINESS.email, href: `mailto:${BUSINESS.email}` },
            { icon: Phone, label: 'Phone', value: BUSINESS.phoneDisplay, href: `tel:${BUSINESS.phoneE164}` },
            { icon: MapPin, label: 'Address', value: `${BUSINESS.address.line1}, ${BUSINESS.address.line2}` },
          ].map((c) => (
            <div key={c.label} className="flex gap-4">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#E0F2F1' }}>
                <c.icon className="w-5 h-5" style={{ color: '#0F8B8D' }} />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#64748B' }}>{c.label}</p>
                {c.href ? <a href={c.href} className="font-medium" style={{ color: '#0E2A47' }}>{c.value}</a> : <p className="font-medium" style={{ color: '#0E2A47' }}>{c.value}</p>}
              </div>
            </div>
          ))}
          <p className="text-sm pt-4" style={{ color: '#64748B' }}>{BUSINESS.legalName} d/b/a {BUSINESS.displayName}</p>
        </div>
      </section>
      <Footer />
    </div>
  );
}
