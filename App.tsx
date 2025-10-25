import React, { useState, useCallback } from 'react';
import { LanguageProvider } from './hooks/useLocalization';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import PracticeAreas from './components/PracticeAreas';
import CaseResults from './components/CaseResults';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIAssistant from './components/AIAssistant';
import { translations } from './data/translations';

const App: React.FC = () => {
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);

  const toggleAssistant = useCallback(() => {
    setIsAssistantOpen(prev => !prev);
  }, []);

  return (
    <LanguageProvider>
      <div className="relative overflow-x-hidden">
        <Header />
        <main>
          <Hero onConsultationClick={toggleAssistant} />
          <About />
          <PracticeAreas />
          <CaseResults />
          <Testimonials />
          <Contact />
        </main>
        <Footer />
        <AIAssistant isOpen={isAssistantOpen} onClose={toggleAssistant} />
      </div>
    </LanguageProvider>
  );
};

export default App;
