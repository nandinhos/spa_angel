
import React from 'react';
import Navbar from './components/Navbar.tsx';
import Hero from './components/Hero.tsx';
import Services from './components/Services.tsx';
import About from './components/About.tsx';
import Methodology from './components/Methodology.tsx';
import Pricing from './components/Pricing.tsx';
import Footer from './components/Footer.tsx';
import ChatWidget from './components/ChatWidget.tsx';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col selection:bg-emerald-100 selection:text-emerald-900">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <About />
        <Services />
        <Methodology />
        <Pricing />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
};

export default App;
