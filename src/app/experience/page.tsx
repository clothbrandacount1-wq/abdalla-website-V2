"use client";

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useLang } from '@/context/LanguageContext';

export default function ExperiencePage() {
  const { t, isRTL } = useLang();

  return (
    <>
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-navy-800 to-navy-900 text-white py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
            <h1 className={`text-4xl sm:text-5xl font-serif font-bold mb-4 ${isRTL ? 'font-sans' : 'font-en-serif'}`}>
              {t.experience.title}
            </h1>
            <p className={`text-xl text-gold-300 font-semibold ${isRTL ? 'font-sans' : 'font-en'}`}>
              {t.experience.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-12 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className={`text-lg text-navy-700 leading-relaxed ${isRTL ? 'text-right font-sans' : 'text-left font-en'}`}>
            {t.experience.intro}
          </p>
        </div>
      </section>

      {/* Positions List */}
      <section className="py-8 pb-16 bg-navy-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {t.experience.positions.map((position, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl p-6 sm:p-8 shadow-sm hover:shadow-lg transition-all border border-navy-100 hover:border-gold-400"
              >
                <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
                  {/* Title and Organization */}
                  <div className="mb-4">
                    <h3 className={`text-2xl font-serif font-bold text-navy-900 mb-2 ${isRTL ? 'font-sans' : 'font-en-serif'}`}>
                      {position.title}
                    </h3>
                    <p className={`text-lg text-gold-600 font-semibold mb-1 ${isRTL ? 'font-sans' : 'font-en'}`}>
                      {position.org}
                    </p>
                    <p className={`text-sm text-navy-500 font-medium ${isRTL ? 'font-sans' : 'font-en'}`}>
                      {position.period}
                    </p>
                  </div>

                  {/* Description */}
                  <p className={`text-navy-700 leading-relaxed ${isRTL ? 'font-sans' : 'font-en'}`}>
                    {position.desc}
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
