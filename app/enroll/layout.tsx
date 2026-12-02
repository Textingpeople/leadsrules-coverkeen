import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Employee Enrollment — Cover Keen' };

export default function EnrollLayout({ children }: { children: React.ReactNode }) {
  return children;
}
