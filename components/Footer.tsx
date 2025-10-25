import React from 'react';
import { useLocalization } from '../hooks/useLocalization';

const Footer: React.FC = () => {
  const { t } = useLocalization();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-gray-400 py-12">
      <div className="container mx-auto px-6 text-center">
        <h3 className="text-2xl font-bold font-serif text-amber-400 mb-4">Bayona Law Group</h3>
        <div className="mb-4">
          <p className="font-semibold text-white">{t('footerContactTitle')}</p>
          <p>{t('footerAddress')}</p>
          <p>Email: <a href="mailto:eberbayona@gmail.com" className="hover:text-amber-400">eberbayona@gmail.com</a></p>
          <p>Phone: <a href="tel:+13236323061" className="hover:text-amber-400">1 (323) 632-3061</a></p>
        </div>
        <p className="text-sm">&copy; {currentYear} Bayona Law Group. {t('footerRights')}</p>
      </div>
    </footer>
  );
};

export default Footer;
