import React, { useEffect, useRef } from 'react';
import { MessageCircle, Users, Star, Zap, ArrowDown } from 'lucide-react';
import ThreeScene from './components/ThreeScene';
import Hero from './components/Hero';
import Features from './components/Features';
import Community from './components/Community';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative">
      <ThreeScene />
      <div className="relative z-10">
        <Hero />
        <Features />
        <Community />
        <Testimonials />
        <Footer />
      </div>
    </div>
  );
}

export default App;