import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import './globals.css';

const SHEET_URL =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261129_065447_3be331e2-131d-4a8a-9536-15be32842c1a.png&w=2400&q=85';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: 'Lumen & Wick — Slow light candles',
  description:
    'More than a candle. Lumen & Wick creates moments of calm with pure ingredients, timeless design and the gentle glow of nature’s own light.',
  openGraph: {
    title: 'Lumen & Wick — Slow light candles',
    description:
      'More than a candle. Lumen & Wick creates moments of calm with pure ingredients, timeless design and the gentle glow of nature’s own light.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lumen & Wick — Slow light candles',
    description:
      'More than a candle. Lumen & Wick creates moments of calm with pure ingredients, timeless design and the gentle glow of nature’s own light.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" as="image" href={SHEET_URL} />
      </head>
      <body suppressHydrationWarning>
        {children}
        <Script
          src="https://unpkg.com/lenis@1.1.13/dist/lenis.min.js"
          strategy="beforeInteractive"
        />
      </body>
    </html>
  );
}
