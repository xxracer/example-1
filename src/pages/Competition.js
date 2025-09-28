import React from 'react';
import Testimonials from '../components/Testimonials/Testimonials';
import CTA from '../components/CTA/CTA';
import FAQ from '../components/FAQ/FAQ';

const Competition = () => {
  const faqs = [
    {
      "question": "Is this program suitable for all belt levels?",
      "answer": "Yes, our Competition Training is open to dedicated students of all levels who are serious about competing. Coach Pablo Silva provides customized coaching to address individual strengths and weaknesses."
    },
    {
      "question": "What does the competition training involve?",
      "answer": "The program includes advanced drilling, live sparring (rolling), conditioning, and strategic coaching to prepare you for the physical and mental challenges of Jiu Jitsu tournaments."
    }
  ];

  return (
    <div>
      <section className="text-center py-20 bg-white">
        <h1 className="text-5xl font-bold">High-Performance Competition Training for Jiu Jitsu in Katy: Led by a World Champion</h1>
        <p className="mt-4 text-lg">Elevate your performance with customized fitness, nutrition strategies, and flexible training schedules under the guidance of IBJJF World Champion Pablo Silva.</p>
      </section>

      <div className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-center mb-8">Train to Win</h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div>
            <h3 className="text-xl font-semibold">World-Class Coaching</h3>
            <p>Direct access to Pablo Silva's championship-winning strategies and techniques.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Customized Programs</h3>
            <p>Personalized fitness and nutrition plans to help you peak for competition.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Proven Results</h3>
            <p>Join a team with a track record of success in local and international tournaments.</p>
          </div>
        </div>
      </div>

      <FAQ faqs={faqs} />
      <Testimonials />
      <CTA />
    </div>
  );
};

export default Competition;