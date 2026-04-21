import React from 'react';
import type { Metadata, Viewport } from 'next';
import { Tajawal } from 'next/font/google';
import '../styles/globals.css';
import Providers from './providers';

const tajawal = Tajawal({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '700'],
  variable: '--font-tajawal',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://sugarbeauty.com'),
  title: {
    default: 'شوقر بيوتي - متجر مستحضرات التجميل والعناية',
    template: '%s | شوقر بيوتي'
  },
  description: 'اكتشفي أفضل مستحضرات التجميل والعناية بالبشرة والشعر. منتجات أصلية بأفضل الأسعار مع توصيل سريع.',
  keywords: ['مستحضرات تجميل', 'عناية بالبشرة', 'عناية بالشعر', 'مكياج', 'إكسسوارات تجميل', 'شوقر بيوتي', 'Sugar Beauty'],
  authors: [{ name: 'Sugar Beauty' }],
  creator: 'Sugar Beauty',
  publisher: 'Sugar Beauty',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'ar_SA',
    url: 'https://sugarbeauty.com',
    title: 'شوقر بيوتي - متجر مستحضرات التجميل والعناية',
    description: 'اكتشفي أفضل مستحضرات التجميل والعناية بالبشرة والشعر.',
    siteName: 'شوقر بيوتي',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className={`${tajawal.variable} font-tajawal bg-sugar-bg text-text-primary antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
