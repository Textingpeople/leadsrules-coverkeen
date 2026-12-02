import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Your Account — Cover Keen' };

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return children;
}
