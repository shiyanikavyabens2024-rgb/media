import React, { useState } from 'react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import WhyUs from './components/WhyUs';
import Process from './components/Process';
import GrowthCalculator from './components/GrowthCalculator';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [prefilledService, setPrefilledService] = useState('');
  const [prefilledEstimate, setPrefilledEstimate] = useState(null);

  const handleSelectServiceForContact = (serviceTitle) => {
    setPrefilledService(serviceTitle);
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleApplyEstimate = (estimateData) => {
    setPrefilledEstimate(estimateData);
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#F7F8F6] text-[#101820] font-sans selection:bg-[#398EAA] selection:text-white">
      {/* 1. Cinematic Preloader with Flower Blossom */}
      {loading && <Preloader onComplete={() => setLoading(false)} />}

      {/* 2. Floating Glassmorphism Navbar */}
      <Navbar />

      <main>
        {/* 3. Hero Section with Interactive 3D Chamomile Flower */}
        <Hero />

        {/* 4. About Us: Creativity Meets Strategy */}
        <About />

        {/* 5. Core Services with 3D Tilt Cards & Detail Modals */}
        <Services onSelectServiceForContact={handleSelectServiceForContact} />

        {/* 6. Why Choose Chamomile Media (Agency Comparison & Moat) */}
        <WhyUs />

        {/* 7. Our 5-Stage Creative Process Roadmap */}
        <Process />

        {/* 8. Interactive ROI & Growth Calculator */}
        <GrowthCalculator onApplyEstimate={handleApplyEstimate} />

        {/* 9. Portfolio / Concept Case Studies Showcase */}
        <Portfolio />

        {/* 10. Partner Testimonials Slider */}
        <Testimonials />

        {/* 11. Frequently Asked Questions Accordion */}
        <FAQ />

        {/* 12. Contact Section: Let's Grow Something Beautiful */}
        <Contact 
          prefilledService={prefilledService} 
          prefilledEstimate={prefilledEstimate} 
        />
      </main>

      {/* 13. High-End Agency Footer */}
      <Footer />
    </div>
  );
}
