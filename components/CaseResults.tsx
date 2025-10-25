import React from 'react';
import { useLocalization } from '../hooks/useLocalization';
import { caseResults } from '../data/caseResults';

const CaseResults: React.FC = () => {
  const { t, language } = useLocalization();

  return (
    <section id="case-results" className="py-20 bg-slate-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-amber-400">{t('caseResultsTitle')}</h2>
          <p className="text-lg text-gray-300 mt-2">{t('caseResultsSubtitle')}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseResults.slice(0, 9).map((result, index) => (
            <div key={index} className="bg-slate-900 rounded-lg shadow-lg p-6 flex flex-col justify-between transform hover:scale-105 transition-transform duration-300">
              <div>
                <p className="text-4xl font-bold text-amber-400 mb-3">{result.amount}</p>
                <h3 className="text-xl font-semibold text-white mb-2">{result.title[language]}</h3>
              </div>
              <p className="text-gray-400 text-sm mt-4">{result.description[language]}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseResults;
