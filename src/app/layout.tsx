import type { Metadata } from 'next';
import { IBM_Plex_Mono, Inter, Sora, Space_Grotesk } from 'next/font/google';
import './globals.css';
import MotionProvider from '@/components/MotionProvider';
import ScrollWrapper from '@/components/ScrollWrapper';
import SmoothScrollManager from '@/components/SmoothScrollManager';
import { CONTACT_INFO } from '@/data/navigation';

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  display: 'swap',
});

const sora = Sora({
  variable: '--font-sora',
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  display: 'swap',
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: '--font-ibm-plex-mono',
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
});

const SITE_URL = 'https://portfolio-lilac-eta-81.vercel.app';
const SITE_TITLE = 'Anthony Barrantes | Software Engineer & Full-Stack Developer';
const SITE_DESCRIPTION =
  'Software engineer focused on building reliable digital products through full-stack development, financial technology, and quality automation.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  authors: [{ name: CONTACT_INFO.name, url: CONTACT_INFO.githubUrl }],
  keywords: [
    'Anthony Barrantes',
    'Software Engineer',
    'Full-Stack Developer',
    'Fintech',
    'QA Automation',
    'Next.js',
    'TypeScript',
    'Costa Rica',
  ],
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: 'Anthony Barrantes Portfolio',
    type: 'website',
    images: [
      {
        url: '/assets/images/hero-core.jpg',
        width: 1408,
        height: 768,
        alt: 'Anthony Barrantes Software Engineer Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/assets/images/hero-core.jpg'],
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

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: CONTACT_INFO.fullName,
  jobTitle: 'Software Engineer',
  url: SITE_URL,
  email: `mailto:${CONTACT_INFO.email}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'San Pedro',
    addressCountry: 'CR',
  },
  sameAs: [CONTACT_INFO.githubUrl, CONTACT_INFO.linkedinUrl],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${spaceGrotesk.variable} ${sora.variable} ${inter.variable} ${ibmPlexMono.variable} antialiased bg-midnight text-soft-white selection:bg-electric/35 selection:text-white`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-electric focus:text-white focus:font-medium focus:shadow-lg"
        >
          Skip to main content
        </a>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />

        <MotionProvider>
          <SmoothScrollManager />
          {children}
          <ScrollWrapper />
        </MotionProvider>
      </body>
    </html>
  );
}
