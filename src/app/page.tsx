"use client";

import { useState } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CVModal from '@/components/CVModal';
import { useLang } from '@/context/LanguageContext';

export default function HomePage() {
  const { t, isRTL } = useLang();
  const [cvModalOpen, setCvModalOpen] = useState(false);

  const cards = [
    { 
      href: '/about', 
      title: t.home.aboutCard, 
      desc: t.home.aboutCardDesc, 
      icon: '📜',
      gradient: 'from-navy-600 to-navy-700'
    },
    { 
      href: '/experience', 
      title: t.home.expCard, 
      desc: t.home.expCardDesc, 
      icon: '🏛️',
      gradient: 'from-navy-700 to-navy-800'
    },
    { 
      href: '/education', 
      title: t.home.eduCard, 
      desc: t.home.eduCardDesc, 
      icon: '🎓',
      gradient: 'from-navy-600 to-navy-700'
    },
    { 
      href: '/legal', 
      title: t.home.legalCard, 
      desc: t.home.legalCardDesc, 
      icon: '⚖️',
      gradient: 'from-navy-700 to-navy-800'
    },
  ];

  return (
    <>
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-navy-800 via-navy-700 to-navy-900 text-white overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-500 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(212,160,23,0.1),transparent_50%)]" />
        
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className={`flex flex-col items-center text-center gap-6 ${isRTL ? '' : ''}`}>
            {/* Avatar */}
            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full border-4 border-gold-400 bg-navy-600 flex items-center justify-center shadow-2xl">
              <span className="text-5xl sm:text-6xl">👔</span>
            </div>

            {/* Name */}
            <h1 className={`text-3xl sm:text-4xl lg:text-5xl font-serif font-bold leading-tight max-w-4xl ${isRTL ? 'font-sans' : 'font-en-serif'}`}>
              {t.home.heroName}
            </h1>

            {/* Title */}
            <p className={`text-gold-300 text-lg sm:text-xl lg:text-2xl font-semibold max-w-3xl ${isRTL ? 'font-sans' : 'font-en'}`}>
              {t.home.heroTitle}
            </p>

            {/* Subtitle */}
            <p className={`text-navy-200 text-base sm:text-lg max-w-2xl ${isRTL ? 'font-sans' : 'font-en'}`}>
              {t.home.heroSubtitle}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center gap-4 mt-4">
              <Link 
                href="/about" 
                className={`px-7 py-3 rounded-lg bg-gold-500 text-navy-900 font-semibold hover:bg-gold-400 hover:shadow-lg transition-all transform hover:-translate-y-0.5 ${isRTL ? 'font-sans' : 'font-en'}`}
              >
                {t.home.learnMore}
              </Link>
              <Link 
                href="/contact" 
                className={`px-7 py-3 rounded-lg border-2 border-gold-400 text-gold-300 font-semibold hover:bg-navy-600 hover:shadow-lg transition-all transform hover:-translate-y-0.5 ${isRTL ? 'font-sans' : 'font-en'}`}
              >
                {t.home.contactUs}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-navy-900 text-white border-y border-navy-700">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-3 gap-6 text-center">
            <div className="flex flex-col items-center gap-2">
              <span className={`text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-gold-400 ${isRTL ? 'font-sans' : 'font-en-serif'}`}>
                {t.home.stats.years}
              </span>
              <span className={`text-navy-300 text-xs sm:text-sm lg:text-base ${isRTL ? 'font-sans' : 'font-en'}`}>
                {t.home.stats.yearsLabel}
              </span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <span className={`text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-gold-400 ${isRTL ? 'font-sans' : 'font-en-serif'}`}>
                {t.home.stats.positions}
              </span>
              <span className={`text-navy-300 text-xs sm:text-sm lg:text-base ${isRTL ? 'font-sans' : 'font-en'}`}>
                {t.home.stats.positionsLabel}
              </span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <span className={`text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-gold-400 ${isRTL ? 'font-sans' : 'font-en-serif'}`}>
                {t.home.stats.degrees}
              </span>
              <span className={`text-navy-300 text-xs sm:text-sm lg:text-base ${isRTL ? 'font-sans' : 'font-en'}`}>
                {t.home.stats.degreesLabel}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Cards */}
      <section className="py-16 sm:py-20 bg-gradient-to-b from-white to-navy-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`text-3xl sm:text-4xl font-serif font-bold text-navy-900 mb-10 ${isRTL ? 'text-right font-sans' : 'text-left font-en-serif'}`}>
            {t.home.sectionTitle}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {cards.map((card, index) => (
              <Link
                key={card.href}
                href={card.href}
                className="group block bg-white rounded-2xl border-2 border-navy-100 hover:border-gold-400 hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1"
              >
                <div className={`flex items-start gap-5 p-6 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`flex-shrink-0 w-16 h-16 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center text-3xl shadow-lg`}>
                    {card.icon}
                  </div>
                  <div className={`flex-1 ${isRTL ? 'text-right' : 'text-left'}`}>
                    <h3 className={`text-xl font-serif font-semibold text-navy-900 group-hover:text-gold-600 transition-colors mb-2 ${isRTL ? 'font-sans' : 'font-en-serif'}`}>
                      {card.title}
                    </h3>
                    <p className={`text-navy-600 text-sm leading-relaxed ${isRTL ? 'font-sans' : 'font-en'}`}>
                      {card.desc}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CV Download CTA */}
      <section className="bg-navy-50 border-t border-navy-100 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex flex-col sm:flex-row items-center justify-between gap-6 ${isRTL ? 'sm:flex-row-reverse text-center sm:text-right' : 'text-center sm:text-left'}`}>
            <div>
              <h3 className={`text-2xl font-serif font-bold text-navy-900 mb-2 ${isRTL ? 'font-sans' : 'font-en-serif'}`}>
                {t.cv.title}
              </h3>
              <p className={`text-navy-600 ${isRTL ? 'font-sans' : 'font-en'}`}>
                {t.cv.comingSoon}
              </p>
            </div>
            <button
              onClick={() => setCvModalOpen(true)}
              className={`px-8 py-3 rounded-lg bg-navy-900 text-white font-semibold hover:bg-gold-600 hover:shadow-lg transition-all transform hover:-translate-y-0.5 ${isRTL ? 'font-sans' : 'font-en'}`}
            >
              {t.nav.downloadCV}
            </button>
          </div>
        </div>
      </section>

      <Footer />
      <CVModal isOpen={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </>
  );
}
