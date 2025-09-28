import React from 'react';
import Hero from '../components/Hero/Hero';
import Welcome from '../components/Welcome/Welcome';
import WhyChooseUs from '../components/WhyChooseUs/WhyChooseUs';
import Programs from '../components/Programs/Programs';
import Testimonials from '../components/Testimonials/Testimonials';
import Instagram from '../components/Instagram/Instagram';
import CTA from '../components/CTA/CTA';

const Home = () => {
  return (
    <>
      <Hero />
      <Welcome />
      <WhyChooseUs />
      <Programs />
      <Testimonials />
      <Instagram />
      <CTA />
    </>
  );
};

export default Home;