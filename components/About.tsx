import React from 'react';
import { useLocalization } from '../hooks/useLocalization';

const About: React.FC = () => {
  const { t } = useLocalization();

  return (
    <section id="about" className="py-20 bg-slate-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-amber-400">{t('aboutTitle')}</h2>
          <p className="text-lg text-gray-300 mt-2">{t('aboutSubtitle')}</p>
        </div>
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/3 flex justify-center">
            <img 
              src="https://media.licdn.com/dms/image/C5603AQF43v-Yj8w-aw/profile-displayphoto-shrink_800_800/0/1586737517621?e=2147483647&v=beta&t=tU7UuV8x3-c8v3Z9y9Q0f3e3R1g7f1K8X5Y3f4g3q3Y" 
              alt="Eber Bayona" 
              className="rounded-full w-64 h-64 md:w-80 md:h-80 object-cover shadow-2xl border-4 border-amber-400"
            />
          </div>
          <div className="md:w-2/3 text-gray-300 space-y-4 text-lg">
            <p>{t('aboutBio1')}</p>
            <p>{t('aboutBio2')}</p>
            <div className="mt-6 pt-6 border-t border-slate-700">
              <h3 className="text-2xl font-semibold text-amber-400 mb-3">{t('education')}</h3>
              <ul className="list-disc list-inside space-y-2">
                <li>{t('education1')}</li>
                <li>{t('education2')}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
