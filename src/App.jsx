import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Mission from './components/Mission';
import Impact from './components/Impact';
import Donors from './components/Donors';
import Contact from './components/Contact';
import Donate from './components/Donate';
import Footer from './components/Footer';

export default function App() {
  const [currentSection, setCurrentSection] = useState('Home');

  return (
    <div className="min-h-screen bg-white">
      <Navigation currentSection={currentSection} setCurrentSection={setCurrentSection} />

      {currentSection === 'Home' && (
        <>
          <Hero setCurrentSection={setCurrentSection} />
          <About />
          <Mission setCurrentSection={setCurrentSection} />
          <Impact />
          <Donors />
          <Contact />
        </>
      )}

      {currentSection === 'About' && (
        <div className="pt-24">
          <About />
          <Mission setCurrentSection={setCurrentSection} />
        </div>
      )}

      {currentSection === 'Mission' && (
        <div className="pt-24">
          <Mission setCurrentSection={setCurrentSection} />
          <About />
        </div>
      )}

      {currentSection === 'Impact' && (
        <div className="pt-24">
          <Impact />
          <Donors />
        </div>
      )}

      {currentSection === 'Contact' && (
        <div className="pt-24">
          <Contact />
        </div>
      )}

      {currentSection === 'Donate' && (
        <Donate setCurrentSection={setCurrentSection} />
      )}

      <Footer />
    </div>
  );
}
