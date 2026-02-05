"use client";

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import { useLang } from '@/context/LanguageContext';

export default function LegalPage() {
  const { t, isRTL } = useLang();

  return (
    <>
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-navy-800 to-navy-900 text-white py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
            <h1 className={`text-4xl sm:text-5xl font-serif font-bold mb-4 ${isRTL ? 'font-sans' : 'font-en-serif'}`}>
              {t.legal.title}
            </h1>
            <p className={`text-xl text-gold-300 font-semibold ${isRTL ? 'font-sans' : 'font-en'}`}>
              {t.legal.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className={`text-lg text-navy-700 leading-relaxed ${isRTL ? 'text-right font-sans' : 'text-left font-en'}`}>
            {t.legal.overview}
          </p>
        </div>
      </section>

      {/* Arbitration Services */}
      <section className="py-16 bg-navy-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gold-200">
            <div className={`flex items-start gap-6 mb-6 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className="flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
                </svg>
              </div>
              <div className={`flex-1 ${isRTL ? 'text-right' : 'text-left'}`}>
                <h2 className={`text-2xl font-serif font-bold text-navy-900 mb-3 ${isRTL ? 'font-sans' : 'font-en-serif'}`}>
                  {t.legal.arbitrationTitle}
                </h2>
                <p className={`text-navy-700 leading-relaxed ${isRTL ? 'font-sans' : 'font-en'}`}>
                  {t.legal.arbitrationDesc}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Areas of Practice */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`text-3xl font-serif font-bold text-navy-900 mb-10 ${isRTL ? 'text-right font-sans' : 'text-left font-en-serif'}`}>
            {t.legal.practiceTitle}
          </h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {t.legal.practice.map((area, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-navy-900 to-navy-800 text-white rounded-xl p-6 hover:shadow-2xl hover:scale-105 transition-all"
              >
                <div className={`flex items-start gap-4 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gold-500 flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className={`text-base font-semibold flex-1 ${isRTL ? 'text-right font-sans' : 'text-left font-en'}`}>
                    {area}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Credentials */}
      <section className="py-16 bg-navy-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`text-3xl font-serif font-bold text-navy-900 mb-8 ${isRTL ? 'text-right font-sans' : 'text-left font-en-serif'}`}>
            {t.legal.credentialsTitle}
          </h2>
          
          <div className="grid gap-4">
            {t.legal.credentials.map((credential, index) => (
              <div 
                key={index}
                className={`bg-white rounded-lg p-5 border-l-4 border-gold-500 hover:shadow-md transition-all ${isRTL ? 'border-r-4 border-l-0' : ''} ${isRTL ? 'text-right' : 'text-left'}`}
              >
                <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gold-100 flex items-center justify-center">
                    <svg className="w-4 h-4 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                  </div>
                  <p className={`text-navy-700 font-medium ${isRTL ? 'font-sans' : 'font-en'}`}>
                    {credential}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultation Form */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`text-center mb-10 ${isRTL ? '' : ''}`}>
            <h2 className={`text-3xl font-serif font-bold text-navy-900 mb-4 ${isRTL ? 'font-sans' : 'font-en-serif'}`}>
              {t.legal.inquiryTitle}
            </h2>
            <p className={`text-navy-600 ${isRTL ? 'font-sans' : 'font-en'}`}>
              {t.legal.inquiryDesc}
            </p>
          </div>
          
          <div className="bg-navy-50 rounded-2xl p-8 border border-navy-200">
            <ContactForm variant="legal" />
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
