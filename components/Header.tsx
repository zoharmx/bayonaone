import React, { useState } from 'react';
import { useLocalization } from '../hooks/useLocalization';

const Header: React.FC = () => {
  const { t, language, setLanguage } = useLocalization();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);

  // FIX: Updated keys to camelCase to match translation keys and added 'as const' for type safety.
  const navLinks = [
    { key: 'about', href: '#about' },
    { key: 'practiceAreas', href: '#practice-areas' },
    { key: 'caseResults', href: '#case-results' },
    { key: 'testimonials', href: '#testimonials' },
    { key: 'contact', href: '#contact' },
  ] as const;

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-slate-900/80 backdrop-blur-sm sticky top-0 z-50 shadow-lg shadow-slate-900/50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#" className="text-2xl font-bold font-serif text-amber-400">Bayona Law</a>
        <nav className="hidden md:flex items-center space-x-6">
          {navLinks.map(link => (
            // FIX: Simplified t() call since link.key is now a valid TranslationKey.
            <a key={link.key} href={link.href} onClick={(e) => handleScroll(e, link.href)} className="text-gray-200 hover:text-amber-400 transition-colors duration-300">{t(link.key)}</a>
          ))}
           <div className="relative">
            <button onClick={() => setIsLangOpen(!isLangOpen)} className="flex items-center text-gray-200 hover:text-amber-400 transition-colors duration-300">
              {language.toUpperCase()}
              <svg className={`w-4 h-4 ml-1 transform transition-transform ${isLangOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </button>
            {isLangOpen && (
              <div className="absolute right-0 mt-2 w-32 bg-slate-800 rounded-md shadow-lg py-1">
                <button onClick={() => { setLanguage('en'); setIsLangOpen(false); }} className="w-full text-left px-4 py-2 text-sm text-gray-200 hover:bg-slate-700">English</button>
                <button onClick={() => { setLanguage('es'); setIsLangOpen(false); }} className="w-full text-left px-4 py-2 text-sm text-gray-200 hover:bg-slate-700">Español</button>
              </div>
            )}
          </div>
        </nav>
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-200 focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" /></svg>
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <div className="md:hidden bg-slate-900">
          <nav className="flex flex-col items-center space-y-4 py-4">
             {navLinks.map(link => (
              // FIX: Simplified t() call since link.key is now a valid TranslationKey.
              <a key={link.key} href={link.href} onClick={(e) => handleScroll(e, link.href)} className="text-gray-200 hover:text-amber-400 transition-colors duration-300">{t(link.key)}</a>
            ))}
            <div className="relative">
              <button onClick={() => setIsLangOpen(!isLangOpen)} className="flex items-center text-gray-200 hover:text-amber-400 transition-colors duration-300">
                 {language.toUpperCase()}
                 <svg className={`w-4 h-4 ml-1 transform transition-transform ${isLangOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </button>
              {isLangOpen && (
                <div className="absolute right-0 mt-2 w-32 bg-slate-800 rounded-md shadow-lg py-1">
                  <button onClick={() => { setLanguage('en'); setIsLangOpen(false); setIsMenuOpen(false); }} className="w-full text-left px-4 py-2 text-sm text-gray-200 hover:bg-slate-700">English</button>
                  <button onClick={() => { setLanguage('es'); setIsLangOpen(false); setIsMenuOpen(false); }} className="w-full text-left px-4 py-2 text-sm text-gray-200 hover:bg-slate-700">Español</button>
                </div>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;