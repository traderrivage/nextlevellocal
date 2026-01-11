import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import OnlinePresence from './components/OnlinePresence';
import AIProductivity from './components/AIProductivity';
import AIGenerator from './components/AIGenerator';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-grow">
        <Hero />
        <OnlinePresence />
        <AIProductivity />
        <AIGenerator />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;