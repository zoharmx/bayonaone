import React, { useState } from 'react';
import { useLocalization } from '../hooks/useLocalization';

const Contact: React.FC = () => {
  const { t } = useLocalization();
  const [status, setStatus] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would trigger a WhatsApp message via Twilio and save to a DB.
    // For this MVP, we'll simulate a successful submission.
    setStatus('success');
    setTimeout(() => setStatus(''), 5000);
  };

  return (
    <section id="contact" className="py-20 bg-slate-800">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-amber-400">{t('contactTitle')}</h2>
          <p className="text-lg text-gray-300 mt-2">{t('contactSubtitle')}</p>
        </div>
        <form onSubmit={handleSubmit} className="bg-slate-900 p-8 rounded-lg shadow-2xl space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">{t('contactName')}</label>
              <input type="text" id="name" required className="w-full bg-slate-700 text-white rounded-md p-3 border border-slate-600 focus:ring-2 focus:ring-amber-400 focus:outline-none transition" />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">{t('contactPhone')}</label>
              <input type="tel" id="phone" required className="w-full bg-slate-700 text-white rounded-md p-3 border border-slate-600 focus:ring-2 focus:ring-amber-400 focus:outline-none transition" />
            </div>
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">{t('contactEmail')}</label>
            <input type="email" id="email" required className="w-full bg-slate-700 text-white rounded-md p-3 border border-slate-600 focus:ring-2 focus:ring-amber-400 focus:outline-none transition" />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">{t('contactMessage')}</label>
            <textarea id="message" rows={5} required className="w-full bg-slate-700 text-white rounded-md p-3 border border-slate-600 focus:ring-2 focus:ring-amber-400 focus:outline-none transition"></textarea>
          </div>
          <p className="text-xs text-gray-500">{t('formConsent')}</p>
          <div className="text-center">
            <button type="submit" className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold py-3 px-8 rounded-full text-lg transition-transform transform hover:scale-105 duration-300 shadow-lg">
              {t('contactSend')}
            </button>
          </div>
          {status === 'success' && <p className="text-center text-green-400 mt-4">{t('contactSuccess')}</p>}
          {status === 'error' && <p className="text-center text-red-400 mt-4">{t('contactError')}</p>}
        </form>
      </div>
    </section>
  );
};

export default Contact;
