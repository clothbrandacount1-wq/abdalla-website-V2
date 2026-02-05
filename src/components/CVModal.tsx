"use client";

import { useLang } from '@/context/LanguageContext';

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CVModal({ isOpen, onClose }: CVModalProps) {
  const { t, isRTL } = useLang();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 sm:p-8">
        {/* Close Button */}
        <button
          onClick={onClose}
          className={`absolute top-4 ${isRTL ? 'left-4' : 'right-4'} text-navy-400 hover:text-navy-700 transition-colors`}
          aria-label="Close"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Content */}
        <div className={`${isRTL ? 'text-right' : 'text-left'}`}>
          <h2 className={`text-2xl font-serif font-bold text-navy-900 mb-4 ${isRTL ? 'font-sans' : 'font-en-serif'}`}>
            {t.cv.title}
          </h2>
          
          <div className="space-y-3 mb-6">
            <button className={`w-full flex items-center justify-between p-4 rounded-lg border-2 border-navy-200 hover:border-gold-500 hover:bg-gold-50 transition-all group ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
                <svg className="w-6 h-6 text-navy-600 group-hover:text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span className={`font-medium text-navy-700 group-hover:text-gold-700 ${isRTL ? 'font-sans' : 'font-en'}`}>
                  {t.cv.enLabel}
                </span>
              </div>
              <svg className="w-5 h-5 text-navy-400 group-hover:text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isRTL ? "M15 19l-7-7 7-7" : "M9 5l7 7-7 7"} />
              </svg>
            </button>

            <button className={`w-full flex items-center justify-between p-4 rounded-lg border-2 border-navy-200 hover:border-gold-500 hover:bg-gold-50 transition-all group ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
                <svg className="w-6 h-6 text-navy-600 group-hover:text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span className={`font-medium text-navy-700 group-hover:text-gold-700 ${isRTL ? 'font-sans' : 'font-en'}`}>
                  {t.cv.arLabel}
                </span>
              </div>
              <svg className="w-5 h-5 text-navy-400 group-hover:text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isRTL ? "M15 19l-7-7 7-7" : "M9 5l7 7-7 7"} />
              </svg>
            </button>
          </div>

          <p className={`text-sm text-navy-500 ${isRTL ? 'font-sans' : 'font-en'}`}>
            {t.cv.comingSoon}
          </p>
        </div>
      </div>
    </div>
  );
}
