import type { Metadata } from 'next';
import { LanguageProvider } from '@/context/LanguageContext';
import './globals.css';

export const metadata: Metadata = {
  title: 'Abdullah Abaker Muhammad Khammis | عبد الله أبكر محمد خميس',
  description: 'Distinguished Sudanese Government Administrator, Legal Expert & Humanitarian Professional with over 30 years of public service.',
  keywords: 'Abdullah Khammis, Sudan, Legal Expert, Government Administrator, Humanitarian, Darfur, Law, Arbitration',
  authors: [{ name: 'Abdullah Abaker Muhammad Khammis' }],
  openGraph: {
    title: 'Abdullah Abaker Muhammad Khammis',
    description: 'Distinguished Sudanese Government Administrator, Legal Expert & Humanitarian Professional',
    type: 'website',
    locale: 'ar_SD',
    alternateLocale: 'en_US',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="min-h-screen bg-white text-navy-900 antialiased">
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
