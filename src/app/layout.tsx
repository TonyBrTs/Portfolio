import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import ScrollWrapper from '@/components/ScrollWrapper';
import SmoothScrollManager from '@/components/SmoothScrollManager';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Anthony | Software Engineer',
  description:
    'Senior Software Engineer Portfolio - Transforming complex logic into digital experiences.',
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
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased selection:bg-blue-100 selection:text-blue-900`}
      >
        <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden bg-[#f4f7fb]">
          {/* Global GPU-accelerated ambient color accents */}
          <div className="absolute top-[-5%] left-[-15%] w-[80%] md:w-[50%] h-[40%] md:h-[50%] bg-blue-500/25 md:bg-blue-400/15 rounded-full blur-[70px] md:blur-[140px] pointer-events-none transform-gpu" />
          <div className="absolute top-[35%] right-[-15%] w-[75%] md:w-[45%] h-[40%] md:h-[50%] bg-purple-500/25 md:bg-purple-400/15 rounded-full blur-[70px] md:blur-[140px] pointer-events-none transform-gpu" />
          <div className="absolute bottom-[-5%] left-[10%] w-[80%] md:w-[50%] h-[35%] md:h-[45%] bg-indigo-500/20 md:bg-indigo-400/12 rounded-full blur-[70px] md:blur-[140px] pointer-events-none transform-gpu" />

          <div>
            <div
              className="absolute top-[10%] left-[5%] w-[70%] md:w-[60%] h-[40%] md:h-[60%] bg-blue-500/20 rounded-full blur-[60px] md:blur-[120px] animate-pulse-blur"
              style={{
                mixBlendMode: 'multiply',
                '--base-opacity': '0.28',
                '--pulse-duration': '15s',
                willChange: 'transform, opacity',
                transform: 'translateZ(0)'
              } as React.CSSProperties}
            />

            <div
              className="absolute top-[45%] -right-[5%] w-[70%] md:w-[55%] h-[40%] md:h-[55%] bg-purple-400/25 rounded-full blur-[60px] md:blur-[120px] animate-pulse-blur"
              style={{
                mixBlendMode: 'multiply',
                '--base-opacity': '0.25',
                '--pulse-duration': '18s',
                '--pulse-delay': '2s',
                willChange: 'transform, opacity',
                transform: 'translateZ(0)'
              } as React.CSSProperties}
            />
          </div>
        </div>

        <SmoothScrollManager />
        {children}
        <ScrollWrapper />
      </body>
    </html>
  );
}