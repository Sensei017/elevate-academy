import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Elevate Academy | Build the clarity. Earn the confidence.',
  description:
    'Thoughtful teaching, meaningful practice and personal guidance for students preparing for IIT JEE, NEET and Foundation programmes.',
  applicationName: 'Elevate Academy',
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title: 'Elevate Academy',
    description: 'Build the clarity. Earn the confidence.',
    type: 'website',
    locale: 'en_IN',
  },
};

export const viewport: Viewport = {
  themeColor: '#3A0F34',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
