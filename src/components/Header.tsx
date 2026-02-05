"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useLang } from '@/context/LanguageContext';

export default function Header() {
  const { t, lang, setLang, isRTL } = useLang();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/about', label: t.nav.about },
    { href: '/experience', label: t.nav.experience },
    { href: '/education', label: t.nav.education },
    { href: '/legal', label: t.nav.legal },
    { href: '/contact', label: t.nav.contact },
  ];

  const toggleLanguage = () => {
    setLang(lang === 'ar' ? 'en' : 'ar');
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-navy-100 shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Name */}
          <Link 
            href="/" 
            className={`text-lg sm:text-xl font-serif font-bold text-navy-900 hover:text-gold-600 transition-colors ${isRTL ? 'font-sans' : 'font-en-serif'}`}
          >
            {lang === 'ar' ? 'عبد الله خميس' : 'A. Khammis'}
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-6 space-x-reverse">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium text-navy-700 hover:text-gold-600 transition-colors ${isRTL ? 'font-sans' : 'font-en'}`}
              >
                {link.label}
              </Link>
            ))}
            
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium bg-navy-900 text-white hover:bg-gold-600 transition-colors ${isRTL ? 'font-sans' : 'font-en'}`}
              aria-label="Switch language"
            >
              {t.nav.switchLang}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-navy-700 hover:bg-navy-50 transition-colors"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden py-4 border-t border-navy-100">
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-4 py-2 text-navy-700 hover:bg-navy-50 hover:text-gold-600 rounded-lg transition-colors ${isRTL ? 'text-right font-sans' : 'text-left font-en'}`}
                >
                  {link.label}
                </Link>
              ))}
              <button
                onClick={() => {
                  toggleLanguage();
                  setMobileMenuOpen(false);
                }}
                className={`px-4 py-2 mx-4 rounded-lg bg-navy-900 text-white hover:bg-gold-600 transition-colors ${isRTL ? 'font-sans' : 'font-en'}`}
              >
                {t.nav.switchLang}
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
