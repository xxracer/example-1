import React from 'react';
import CTA from '../components/CTA/CTA';
import Testimonials from '../components/Testimonials/Testimonials';

const Instructors = () => {
  return (
    <div>
      <section className="text-center py-20 bg-white">
        <h1 className="text-5xl font-bold">Meet World Champion Pablo Silva: Black Belt Jiu Jitsu Instruction in Katy, Texas</h1>
        <p className="mt-4 text-lg">Learn from one of the best in the world. Pablo Silva is a decorated Jiu Jitsu Black Belt with a passion for teaching.</p>
      </section>

      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <img src="https://via.placeholder.com/500" alt="Pablo Silva" className="rounded-lg shadow-lg" />
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-4">Pablo Silva's Credentials</h2>
            <ul className="list-disc list-inside space-y-2">
              <li>IBJJF World Champion (2010)</li>
              <li>Multiple IBJJF World Masters Champion (2016, 2017)</li>
              <li>Pan American Champion</li>
              <li>Background as a Physical Education and Health Teacher</li>
              <li>Black Belt under Marcelo Azevedo</li>
            </ul>
            <p className="mt-4">Pablo Silva's extensive competition experience and teaching background ensure that students at Reign BJJ receive the highest quality instruction available in the Katy area. His approach focuses on strong fundamentals, technical precision, and a supportive learning environment.</p>
          </div>
        </div>
      </div>

      <Testimonials />
      <CTA />
    </div>
  );
};

export default Instructors;