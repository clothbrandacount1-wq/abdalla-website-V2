"use client";

import { useLang } from '@/context/LanguageContext';

export default function Footer() {
  const { t, isRTL } = useLang();

  return (
    <footer className="bg-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className={`flex flex-col sm:flex-row justify-between items-center gap-4 ${isRTL ? 'text-center sm:text-right' : 'text-center sm:text-left'}`}>
          <p className={`text-navy-200 text-sm ${isRTL ? 'font-sans' : 'font-en'}`}>
            {t.footer.copyright}
          </p>
          <p className={`text-gold-400 text-sm font-medium ${isRTL ? 'font-sans' : 'font-en'}`}>
            {t.footer.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
