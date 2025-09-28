import React from 'react';
import Testimonials from '../components/Testimonials/Testimonials';
import CTA from '../components/CTA/CTA';
import FAQ from '../components/FAQ/FAQ';

const Homeschool = () => {
  const faqs = [
    {
      "question": "Is this program suitable as a Physical Education (P.E.) credit for homeschoolers?",
      "answer": "Yes, our program is designed to meet the physical education needs of homeschool students. Our head instructor has a background as a P.E. and Health teacher, ensuring a structured and effective curriculum."
    },
    {
      "question": "What are the benefits of the Homeschool Program for my child?",
      "answer": "The program emphasizes physical fitness, helps children build strength and flexibility, and provides screen-free classes that promote mental and physical growth in a positive group setting."
    }
  ];

  return (
    <div>
      <section className="text-center py-20 bg-white">
        <h1 className="text-5xl font-bold">Katy Homeschool Martial Arts: Expert Jiu Jitsu Instruction for Physical Education</h1>
        <p className="mt-4 text-lg">A unique program designed for homeschoolers aged 6+, focusing on physical fitness, confidence, and discipline, taught by an expert black belt with a P.E. and Health teacher background.</p>
      </section>

      <div className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-center mb-8">Why Choose Our Homeschool Program?</h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div>
            <h3 className="text-xl font-semibold">Expert Instruction</h3>
            <p>Learn from a Jiu Jitsu black belt who is also an experienced P.E. and Health teacher.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Screen-Free Activity</h3>
            <p>A healthy, engaging, and screen-free environment for your child's development.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Physical & Mental Growth</h3>
            <p>Develop discipline, focus, and physical fitness in a supportive group setting.</p>
          </div>
        </div>
      </div>

      <FAQ faqs={faqs} />
      <Testimonials />
      <CTA />
    </div>
  );
};

export default Homeschool;