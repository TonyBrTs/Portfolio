import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import MotionProvider from '@/components/MotionProvider';
import ScrollWrapper from '@/components/ScrollWrapper';
import SmoothScrollManager from '@/components/SmoothScrollManager';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Anthony Barrantes | Software Engineer',
  description:
    'Software Engineer Portfolio — Designing and engineering reliable, high-performance digital experiences and scalable architectures.',
  openGraph: {
    title: 'Anthony Barrantes | Software Engineer',
    description:
      'Software Engineer Portfolio — Designing and engineering reliable, high-performance digital experiences and scalable architectures.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Anthony Barrantes | Software Engineer',
    description:
      'Software Engineer Portfolio — Designing and engineering reliable, high-performance digital experiences and scalable architectures.',
  },
  icons: {
    icon: [
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <MotionProvider>
          <SmoothScrollManager />
          {children}
          <ScrollWrapper />
        </MotionProvider>
      </body>
    </html>
  );
}
