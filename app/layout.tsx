import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cover Keen — Workplace Auto Insurance Concierge",
  description: "Cover Keen is a workplace auto insurance concierge employers offer as a free benefit. Employees get one-on-one help understanding and managing the car insurance they already have.",
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
