import React from 'react';
import './App.css';

import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Welcome from './components/Welcome/Welcome';
import Programs from './components/Programs/Programs';
import WhyChooseUs from './components/WhyChooseUs/WhyChooseUs';
import Facility from './components/Facility/Facility';
import CTA from './components/CTA/CTA';
import Instagram from './components/Instagram/Instagram';
import Contact from './components/Contact/Contact';
import Testimonials from './components/Testimonials/Testimonials';
import FAQ from './components/FAQ/FAQ';
import Footer from './components/Footer/Footer';

function App() {
  return (
    <div className="App">
      <Navbar />
      <main>
        <Hero />
        <Welcome />
        <Programs />
        <WhyChooseUs />
        <Facility />
        <CTA />
        <Testimonials />
        <Instagram />
        <Contact />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;