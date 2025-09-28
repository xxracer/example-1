import React from 'react';
import Testimonials from '../components/Testimonials/Testimonials';
import CTA from '../components/CTA/CTA';
import FAQ from '../components/FAQ/FAQ';

const PrivateLessons = () => {
  const faqs = [
    {
      "question": "What is the cost of a private lesson?",
      "answer": "Private lessons are priced at $170 per session. This provides one-on-one instruction tailored to your specific goals, ensuring accelerated learning and technique refinement."
    },
    {
      "question": "Who are private lessons best suited for?",
      "answer": "Private lessons are ideal for all ages. Kids can quickly build confidence and essential skills, while adults can gain a solid foundation or perfect advanced competition techniques much faster than in group classes."
    }
  ];

  return (
    <div>
      <section className="text-center py-20 bg-white">
        <h1 className="text-5xl font-bold">Private Jiu Jitsu Lessons in Katy: Accelerated Learning with World-Class Instruction</h1>
        <p className="mt-4 text-lg">Benefit from personalized technique correction and faster results in a supportive one-on-one environment for all ages and skill levels, priced at $170 per session.</p>
      </section>

      <div className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-center mb-8">Why Choose Private Lessons?</h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div>
            <h3 className="text-xl font-semibold">Personalized Attention</h3>
            <p>Receive instruction tailored specifically to your body type, skill level, and goals.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Accelerated Growth</h3>
            <p>Master techniques and concepts at a much faster pace than in a group setting.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Flexible Scheduling</h3>
            <p>Book sessions at times that are most convenient for you and your family.</p>
          </div>
        </div>
      </div>

      <FAQ faqs={faqs} />
      <Testimonials />
      <CTA />
    </div>
  );
};

export default PrivateLessons;