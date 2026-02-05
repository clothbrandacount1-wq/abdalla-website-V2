"use client";

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import { useLang } from '@/context/LanguageContext';

export default function ContactPage() {
  const { t, isRTL } = useLang();

  return (
    <>
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-navy-800 to-navy-900 text-white py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
            <h1 className={`text-4xl sm:text-5xl font-serif font-bold mb-4 ${isRTL ? 'font-sans' : 'font-en-serif'}`}>
              {t.contact.title}
            </h1>
            <p className={`text-xl text-gold-300 font-semibold ${isRTL ? 'font-sans' : 'font-en'}`}>
              {t.contact.subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-12 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className={`text-lg text-navy-700 leading-relaxed text-center max-w-3xl mx-auto ${isRTL ? 'font-sans' : 'font-en'}`}>
            {t.contact.intro}
          </p>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="py-8 pb-16 bg-navy-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-navy-200">
                <ContactForm variant="contact" />
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-6">
              {/* Email Card */}
              <div className="bg-white rounded-xl p-6 shadow-md border border-navy-200 hover:border-gold-400 transition-all">
                <div className={`flex items-start gap-4 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gold-100 flex items-center justify-center">
                    <svg className="w-6 h-6 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className={`flex-1 ${isRTL ? 'text-right' : 'text-left'}`}>
                    <h3 className={`text-sm font-semibold text-navy-500 uppercase mb-2 ${isRTL ? 'font-sans' : 'font-en'}`}>
                      {t.contact.info.emailLabel}
                    </h3>
                    <a 
                      href={`mailto:${t.contact.info.email}`}
                      className={`text-navy-900 font-medium hover:text-gold-600 transition-colors break-all ${isRTL ? 'font-sans' : 'font-en'}`}
                    >
                      {t.contact.info.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Location Card */}
              <div className="bg-white rounded-xl p-6 shadow-md border border-navy-200 hover:border-gold-400 transition-all">
                <div className={`flex items-start gap-4 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gold-100 flex items-center justify-center">
                    <svg className="w-6 h-6 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div className={`flex-1 ${isRTL ? 'text-right' : 'text-left'}`}>
                    <h3 className={`text-sm font-semibold text-navy-500 uppercase mb-2 ${isRTL ? 'font-sans' : 'font-en'}`}>
                      {t.contact.info.locationLabel}
                    </h3>
                    <p className={`text-navy-900 font-medium ${isRTL ? 'font-sans' : 'font-en'}`}>
                      {t.contact.info.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Professional Services Note */}
              <div className="bg-gradient-to-br from-navy-900 to-navy-800 text-white rounded-xl p-6 shadow-lg">
                <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-gold-500 flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h3 className={`text-lg font-semibold ${isRTL ? 'font-sans' : 'font-en'}`}>
                      {isRTL ? 'استشارات قانونية' : 'Legal Consultations'}
                    </h3>
                  </div>
                  <p className={`text-sm text-navy-200 leading-relaxed ${isRTL ? 'font-sans' : 'font-en'}`}>
                    {isRTL 
                      ? 'للاستشارات القانونية والتحكيم، يرجى ملء النموذج مع تفاصيل حالتك وسنتواصل معك في أقرب وقت ممكن.'
                      : 'For legal consultations and arbitration services, please fill out the form with details about your case and we will contact you as soon as possible.'
                    }
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
