"use client";

import { useState, FormEvent } from 'react';
import { useLang } from '@/context/LanguageContext';

interface ContactFormProps {
  variant?: 'contact' | 'legal';
}

export default function ContactForm({ variant = 'contact' }: ContactFormProps) {
  const { t, isRTL } = useLang();
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const formData = variant === 'legal' ? t.legal.form : t.contact.form;

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch('https://formspree.io/f/xgveevgv', {
        method: 'POST',
        body: data,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setStatus('success');
        form.reset();
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 5000);
      }
    } catch (error) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Name Field */}
      <div>
        <label 
          htmlFor="name" 
          className={`block text-sm font-medium text-navy-700 mb-2 ${isRTL ? 'text-right font-sans' : 'text-left font-en'}`}
        >
          {formData.name}
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          disabled={status === 'submitting'}
          className={`w-full px-4 py-3 rounded-lg border border-navy-200 focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-all disabled:opacity-50 disabled:cursor-not-allowed ${isRTL ? 'text-right font-sans' : 'text-left font-en'}`}
        />
      </div>

      {/* Email Field */}
      <div>
        <label 
          htmlFor="email" 
          className={`block text-sm font-medium text-navy-700 mb-2 ${isRTL ? 'text-right font-sans' : 'text-left font-en'}`}
        >
          {formData.email}
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          disabled={status === 'submitting'}
          className={`w-full px-4 py-3 rounded-lg border border-navy-200 focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-all disabled:opacity-50 disabled:cursor-not-allowed ${isRTL ? 'text-right font-sans' : 'text-left font-en'}`}
        />
      </div>

      {/* Subject Field */}
      <div>
        <label 
          htmlFor="subject" 
          className={`block text-sm font-medium text-navy-700 mb-2 ${isRTL ? 'text-right font-sans' : 'text-left font-en'}`}
        >
          {formData.subject}
        </label>
        <input
          type="text"
          id="subject"
          name="subject"
          required
          disabled={status === 'submitting'}
          className={`w-full px-4 py-3 rounded-lg border border-navy-200 focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-all disabled:opacity-50 disabled:cursor-not-allowed ${isRTL ? 'text-right font-sans' : 'text-left font-en'}`}
        />
      </div>

      {/* Message Field */}
      <div>
        <label 
          htmlFor="message" 
          className={`block text-sm font-medium text-navy-700 mb-2 ${isRTL ? 'text-right font-sans' : 'text-left font-en'}`}
        >
          {formData.message}
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          disabled={status === 'submitting'}
          className={`w-full px-4 py-3 rounded-lg border border-navy-200 focus:ring-2 focus:ring-gold-500 focus:border-transparent transition-all resize-none disabled:opacity-50 disabled:cursor-not-allowed ${isRTL ? 'text-right font-sans' : 'text-left font-en'}`}
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={status === 'submitting'}
        className={`w-full px-6 py-3 rounded-lg bg-navy-900 text-white font-semibold hover:bg-gold-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed ${isRTL ? 'font-sans' : 'font-en'}`}
      >
        {status === 'submitting' 
          ? (isRTL ? 'جارٍ الإرسال...' : 'Sending...') 
          : formData.submit
        }
      </button>

      {/* Success/Error Messages */}
      {status === 'success' && (
        <div className={`p-4 rounded-lg bg-green-50 border border-green-200 ${isRTL ? 'text-right' : 'text-left'}`}>
          <p className={`text-sm text-green-800 ${isRTL ? 'font-sans' : 'font-en'}`}>
            {formData.success}
          </p>
        </div>
      )}

      {status === 'error' && (
        <div className={`p-4 rounded-lg bg-red-50 border border-red-200 ${isRTL ? 'text-right' : 'text-left'}`}>
          <p className={`text-sm text-red-800 ${isRTL ? 'font-sans' : 'font-en'}`}>
            {formData.error}
          </p>
        </div>
      )}
    </form>
  );
}
