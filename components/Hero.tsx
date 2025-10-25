import React from 'react';
import { useLocalization } from '../hooks/useLocalization';

interface HeroProps {
  onConsultationClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onConsultationClick }) => {
  const { t } = useLocalization();

  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center text-white px-6">
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1599249303258-907b873d1d89?q=80&w=2940&auto=format&fit=crop')", filter: 'brightness(0.3)' }}></div>
      <div className="relative z-10 max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-bold font-serif leading-tight mb-4 text-amber-400">
          {t('heroTitle')}
        </h1>
        <p className="text-lg md:text-2xl text-gray-200 mb-8 max-w-2xl mx-auto">
          {t('heroSubtitle')}
        </p>
        <button
          onClick={onConsultationClick}
          className="bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold py-4 px-8 rounded-full text-lg transition-transform transform hover:scale-105 duration-300 shadow-lg"
        >
          {t('heroCTA')}
        </button>
      </div>
    </section>
  );
};

export default Hero;
