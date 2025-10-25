import React from 'react';
import { useLocalization } from '../hooks/useLocalization';
import { practiceAreas } from '../data/practiceAreas';

const PracticeAreas: React.FC = () => {
  const { t, language } = useLocalization();

  return (
    <section id="practice-areas" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-amber-400">{t('practiceAreasTitle')}</h2>
          <p className="text-lg text-gray-300 mt-2">{t('practiceAreasSubtitle')}</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {practiceAreas.map((area, index) => (
            <div key={index} className="bg-slate-800 rounded-lg shadow-lg p-6 flex flex-col items-center text-center transform hover:-translate-y-2 transition-transform duration-300">
              <div className="text-amber-400 mb-4">
                <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24" dangerouslySetInnerHTML={{ __html: area.icon }} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{area.title[language]}</h3>
              <p className="text-gray-400 text-sm">{area.description[language]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PracticeAreas;
