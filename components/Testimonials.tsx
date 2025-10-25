import React from 'react';
import { useLocalization } from '../hooks/useLocalization';
import { testimonials } from '../data/testimonials';

const Testimonials: React.FC = () => {
  const { t } = useLocalization();

  return (
    <section id="testimonials" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold font-serif text-amber-400">{t('testimonialsTitle')}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-slate-800 rounded-lg shadow-lg p-8">
              <p className="text-gray-300 italic mb-6">"{testimonial.quote}"</p>
              <div className="flex items-center">
                <div className="font-bold text-amber-400">{testimonial.name}</div>
                <div className="text-gray-500 ml-auto">{testimonial.location}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
