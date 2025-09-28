import React from 'react';
import Testimonials from '../components/Testimonials/Testimonials';
import CTA from '../components/CTA/CTA';

const Reviews = () => {
  return (
    <div>
      <section className="text-center py-20 bg-white">
        <h1 className="text-5xl font-bold">Reviews & Testimonials</h1>
        <p className="mt-4 text-lg">See what our students and their families have to say about training at Reign BJJ.</p>
      </section>

      <Testimonials />

      <div className="container mx-auto px-4 py-8">
        {/* Placeholder for more reviews */}
      </div>

      <CTA />
    </div>
  );
};

export default Reviews;