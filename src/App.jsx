// src/App.js
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProblemSection from './components/ProblemSection';
import SolutionSection from './components/SolutionSection';
import VisionSection from './components/VisionSection';
import StatusSection from './components/StatusSection';
import RevenueSection from './components/RevenueSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import './styles/animations.css';

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [visibleSections, setVisibleSections] = useState(new Set());

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Intersection Observer for section visibility
      const sections = document.querySelectorAll('[data-section]');
      const visible = new Set();
      
      sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.8) {
          visible.add(section.dataset.section);
        }
      });
      
      setVisibleSections(visible);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="App">
      <Header isScrolled={isScrolled} />
      <HeroSection visibleSections={visibleSections} />
      <ProblemSection visibleSections={visibleSections} />
      <SolutionSection visibleSections={visibleSections} />
      <VisionSection visibleSections={visibleSections} />
      <StatusSection visibleSections={visibleSections} />
      <RevenueSection visibleSections={visibleSections} />
      <ContactSection visibleSections={visibleSections} />
      <Footer />
    </div>

    
  );
};

export default App;