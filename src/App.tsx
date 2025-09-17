import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import Results from './components/Results';
import Showcase from './components/Showcase';
import Testimonial from './components/Testimonial';
import Vision from './components/Vision';
import CTA from './components/CTA';
import ParticleBackground from './components/ParticleBackground';

function App() {
  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <ParticleBackground />
      <Hero />
      <About />
      <Features />
      <Results />
      <Showcase />
      <Testimonial />
      <Vision />
      <CTA />
    </div>
  );
}

export default App;