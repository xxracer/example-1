import React from 'react';
import CTA from '../components/CTA/CTA';
import Testimonials from '../components/Testimonials/Testimonials';

const Facility = () => {
  return (
    <div>
      <section className="text-center py-20 bg-white">
        <h1 className="text-5xl font-bold">State-of-the-Art Jiu Jitsu Training Facility and Clean Mats in Katy, TX</h1>
        <p className="mt-4 text-lg">Our facility at 1648A S Mason Rd, Katy, is designed to provide a clean, safe, and professional training environment.</p>
      </section>

      <div className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-center mb-8">Our Commitment to Excellence</h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div>
            <h3 className="text-xl font-semibold">Pristine Hygiene</h3>
            <p>We adhere to the highest standards of cleanliness, with mats disinfected daily to ensure a safe training space.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Quality Equipment</h3>
            <p>Our facility is equipped with high-quality mats, weights, and training tools to support your Jiu Jitsu journey.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Convenient Location</h3>
            <p>Located on Mason Road, our gym is easily accessible for residents of Katy, Cinco Ranch, and Fulshear.</p>
          </div>
        </div>
        <div className="mt-8">
          {/* Placeholder for an image gallery */}
          <img src="https://via.placeholder.com/1200x400" alt="Reign BJJ Facility" className="rounded-lg shadow-lg" />
        </div>
      </div>

      <Testimonials />
      <CTA />
    </div>
  );
};

export default Facility;