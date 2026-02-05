"use client";

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useLang } from '@/context/LanguageContext';

export default function AboutPage() {
  const { t, isRTL } = useLang();

  return (
    <>
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-navy-800 to-navy-900 text-white py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
            <h1 className={`text-4xl sm:text-5xl font-serif font-bold mb-4 ${isRTL ? 'font-sans' : 'font-en-serif'}`}>
              {t.about.title}
            </h1>
            <p className={`text-xl text-gold-300 font-semibold ${isRTL ? 'font-sans' : 'font-en'}`}>
              {t.about.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Biography Section */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`space-y-6 text-lg leading-relaxed ${isRTL ? 'text-right font-sans' : 'text-left font-en'}`}>
            <p className="text-navy-700">
              {t.about.intro}
            </p>
            <p className="text-navy-700">
              {t.about.mission}
            </p>
            <p className="text-navy-700">
              {t.about.legal}
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-16 bg-navy-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`text-3xl font-serif font-bold text-navy-900 mb-10 ${isRTL ? 'text-right font-sans' : 'text-left font-en-serif'}`}>
            {t.about.philosophyTitle}
          </h2>
          
          <div className="grid gap-6">
            {t.about.philosophy.map((item, index) => (
              <div 
                key={index}
                className={`bg-white rounded-xl p-6 border-l-4 ${isRTL ? 'border-r-4 border-l-0' : ''} border-gold-500 shadow-sm hover:shadow-md transition-shadow`}
              >
                <div className={`flex items-start gap-4 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gold-100 flex items-center justify-center">
                    <span className="text-gold-600 font-bold text-lg">{index + 1}</span>
                  </div>
                  <p className={`text-navy-700 leading-relaxed flex-1 ${isRTL ? 'text-right font-sans' : 'text-left font-en'}`}>
                    {item}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`text-3xl font-serif font-bold text-navy-900 mb-12 ${isRTL ? 'text-right font-sans' : 'text-left font-en-serif'}`}>
            {t.about.timelineTitle}
          </h2>
          
          <div className="space-y-8">
            {t.about.timeline.map((item, index) => (
              <div 
                key={index}
                className="timeline-item"
              >
                <div className="timeline-dot" />
                <div className={`${isRTL ? 'pr-8' : 'pl-8'}`}>
                  <div className={`flex items-baseline gap-4 mb-2 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
                    <span className={`text-2xl font-serif font-bold text-gold-600 ${isRTL ? 'font-sans' : 'font-en-serif'}`}>
                      {item.year}
                    </span>
                    <h3 className={`text-xl font-serif font-semibold text-navy-900 ${isRTL ? 'text-right font-sans' : 'text-left font-en-serif'}`}>
                      {item.title}
                    </h3>
                  </div>
                  <p className={`text-navy-600 leading-relaxed ${isRTL ? 'text-right font-sans' : 'text-left font-en'}`}>
                    {item.desc}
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
