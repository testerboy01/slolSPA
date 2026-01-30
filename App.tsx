
import React, { useState, useEffect } from 'react';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Services from './components/Services';
import ResultsGallery from './components/ResultsGallery';
import ClinicStory from './components/ClinicStory';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import AIAdvisor from './components/AIAdvisor';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAdvisorOpen, setIsAdvisorOpen] = useState(false);

  useEffect(() => {
    if (isModalOpen || isAdvisorOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isModalOpen, isAdvisorOpen]);
  
  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const handleOpenAdvisor = () => setIsAdvisorOpen(true);
  const handleCloseAdvisor = () => setIsAdvisorOpen(false);


  return (
    <div className="bg-[#FDFBF8] font-sans text-brand-text antialiased">
      <Hero onBookNowClick={handleOpenModal} onAdvisorClick={handleOpenAdvisor} />
      <main>
        <TrustBar />
        <Services />
        <ResultsGallery />
        <ClinicStory />
      </main>
      <Footer />
      {/* AI Advisor FAB */}
      <div
        onClick={handleOpenAdvisor}
        title="AI Skin Advisor"
        className="fixed bottom-6 start-6 z-40 p-4 bg-white/80 backdrop-blur-sm border border-white/30 rounded-full shadow-lg cursor-pointer hover:bg-white transition-all duration-300">
         <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-brand-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
      </div>
      {/* Booking FAB (Mobile) */}
      <div
        onClick={handleOpenModal}
        title="Book Appointment"
        className="fixed bottom-6 end-6 z-40 md:hidden p-4 bg-brand-gold rounded-full shadow-lg cursor-pointer hover:bg-brand-gold-light transition-all duration-300">
         <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
      </div>
      <BookingModal isOpen={isModalOpen} onClose={handleCloseModal} />
      <AIAdvisor isOpen={isAdvisorOpen} onClose={handleCloseAdvisor} />
    </div>
  );
};

export default App;
