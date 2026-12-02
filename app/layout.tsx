import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GH Trial — AI-Powered Legal Information Benefit for Employees",
  description: "GH Trial gives employees of enrolled employers an AI-powered legal information benefit with plain-language answers, document checklists, and referrals to licensed attorneys and legal aid resources. Not a law firm — no legal advice or representation.",
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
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
