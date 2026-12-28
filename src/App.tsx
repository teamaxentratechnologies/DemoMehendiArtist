import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { BridalSpecialSection } from './components/BridalSpecialSection';
import { ProcessAndTrustSection } from './components/ProcessAndTrustSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FaqSection } from './components/FaqSection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { CustomCursor } from './components/CustomCursor';

export function App() {
  const [selectedService, setSelectedService] = useState<string>('Bridal Mehendi');
  const [prefillNote, setPrefillNote] = useState<string>('');

  const scrollToSection = useCallback((selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleBookClick = useCallback(() => {
    scrollToSection('#booking');
  }, [scrollToSection]);

  const handleExploreClick = useCallback(() => {
    scrollToSection('#portfolio');
  }, [scrollToSection]);

  const handleSelectService = useCallback(
    (serviceTitle: string) => {
      setSelectedService(serviceTitle);
      setPrefillNote('');
      scrollToSection('#booking');
    },
    [scrollToSection]
  );

  const handleEnquireDesign = useCallback(
    (serviceHint: string, designTitle: string) => {
      setSelectedService(serviceHint);
      setPrefillNote(`Interested in a design inspired by: "${designTitle}".`);
      scrollToSection('#booking');
    },
    [scrollToSection]
  );

  const handleEnquireBridal = useCallback(() => {
    setSelectedService('Bridal Mehendi');
    setPrefillNote(
      'Interested in customized bridal mehendi including couple name and wedding date details.'
    );
    scrollToSection('#booking');
  }, [scrollToSection]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF6EE] text-[#2C221B] has-custom-cursor">
        <CustomCursor />
        <Header onBookClick={handleBookClick} />

        <main>
          <HeroSection
            onExploreClick={handleExploreClick}
            onBookClick={handleBookClick}
          />
          <AboutSection onBookClick={handleBookClick} />
          <ServicesSection onSelectService={handleSelectService} />
          <PortfolioSection onEnquireDesign={handleEnquireDesign} />
          <BridalSpecialSection onEnquireBridal={handleEnquireBridal} />
          <ProcessAndTrustSection />
          <TestimonialsSection />
          <FaqSection />
          <BookingSection
            preselectedService={selectedService}
            prefillNote={prefillNote}
          />
        </main>

        <Footer onSelectService={handleSelectService} />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}

export default App;
