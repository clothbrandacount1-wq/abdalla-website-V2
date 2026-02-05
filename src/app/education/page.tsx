"use client";

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useLang } from '@/context/LanguageContext';

export default function EducationPage() {
  const { t, isRTL } = useLang();

  return (
    <>
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-navy-800 to-navy-900 text-white py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
            <h1 className={`text-4xl sm:text-5xl font-serif font-bold mb-4 ${isRTL ? 'font-sans' : 'font-en-serif'}`}>
              {t.education.title}
            </h1>
            <p className={`text-xl text-gold-300 font-semibold ${isRTL ? 'font-sans' : 'font-en'}`}>
              {t.education.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Academic Degrees */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`text-3xl font-serif font-bold text-navy-900 mb-8 ${isRTL ? 'text-right font-sans' : 'text-left font-en-serif'}`}>
            {t.education.degreesTitle}
          </h2>
          
          <div className="grid gap-6">
            {t.education.degrees.map((degree, index) => (
              <div 
                key={index}
                className="bg-gradient-to-r from-navy-50 to-white rounded-xl p-6 border-l-4 border-gold-500 shadow-sm hover:shadow-md transition-all"
                style={isRTL ? {borderLeft: 'none', borderRight: '4px solid #d4a017'} : {}}
              >
                <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
                  <h3 className={`text-xl font-serif font-bold text-navy-900 mb-2 ${isRTL ? 'font-sans' : 'font-en-serif'}`}>
                    {degree.degree}
                  </h3>
                  <p className={`text-gold-600 font-semibold mb-1 ${isRTL ? 'font-sans' : 'font-en'}`}>
                    {degree.institution}
                  </p>
                  <p className={`text-navy-500 font-medium ${isRTL ? 'font-sans' : 'font-en'}`}>
                    {degree.year}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Training */}
      <section className="py-16 bg-navy-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`text-3xl font-serif font-bold text-navy-900 mb-8 ${isRTL ? 'text-right font-sans' : 'text-left font-en-serif'}`}>
            {t.education.trainingTitle}
          </h2>
          
          <div className="grid sm:grid-cols-2 gap-4">
            {t.education.training.map((item, index) => (
              <div 
                key={index}
                className={`bg-white rounded-lg p-4 border border-navy-200 hover:border-gold-400 hover:shadow-md transition-all ${isRTL ? 'text-right' : 'text-left'}`}
              >
                <div className={`flex items-start gap-3 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gold-100 flex items-center justify-center mt-0.5">
                    <svg className="w-4 h-4 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className={`text-navy-700 leading-relaxed ${isRTL ? 'font-sans' : 'font-en'}`}>
                    {item}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* International Conferences */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`text-3xl font-serif font-bold text-navy-900 mb-8 ${isRTL ? 'text-right font-sans' : 'text-left font-en-serif'}`}>
            {t.education.conferencesTitle}
          </h2>
          
          <div className="grid gap-4">
            {t.education.conferences.map((item, index) => (
              <div 
                key={index}
                className={`bg-navy-50 rounded-lg p-5 border-2 border-navy-100 hover:border-gold-400 hover:bg-white transition-all ${isRTL ? 'text-right' : 'text-left'}`}
              >
                <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gold-500 flex items-center justify-center">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                    </svg>
                  </div>
                  <p className={`text-navy-700 font-medium ${isRTL ? 'font-sans' : 'font-en'}`}>
                    {item}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
