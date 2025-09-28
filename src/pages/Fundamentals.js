import React from 'react';
import Testimonials from '../components/Testimonials/Testimonials';
import CTA from '../components/CTA/CTA';
import FAQ from '../components/FAQ/FAQ';

const Fundamentals = () => {
  const faqs = [
    {
      "question": "I've never done martial arts before. Is this program for me?",
      "answer": "Yes, the Fundamentals Program is specifically designed for beginners. We provide a safe, structured curriculum to help you learn the core techniques of Jiu Jitsu at your own pace."
    },
    {
      "question": "What is the difference between Gi and No-Gi training?",
      "answer": "Gi training involves wearing the traditional uniform, which can be grabbed to control an opponent. No-Gi training is done in shorts and a rash guard, focusing on body mechanics and control without uniform grips. Our Fundamentals Program introduces concepts applicable to both."
    }
  ];

  return (
    <div>
      <section className="text-center py-20 bg-white">
        <h1 className="text-5xl font-bold">Beginner Jiu Jitsu Fundamentals Program: Start Your Journey in Katy, TX</h1>
        <p className="mt-4 text-lg">Our curriculum is designed to be safe, clear, and supportive, ensuring beginners build a strong foundation in Jiu Jitsu.</p>
      </section>

      <div className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-center mb-8">What You'll Learn</h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div>
            <h3 className="text-xl font-semibold">Core Positions</h3>
            <p>Master essential positions like guard, mount, and side control.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Basic Submissions</h3>
            <p>Learn fundamental submissions in a safe and controlled environment.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Self-Defense Concepts</h3>
            <p>Understand how to apply Jiu Jitsu techniques for personal safety.</p>
          </div>
        </div>
      </div>

      <FAQ faqs={faqs} />
      <Testimonials />
      <CTA />
    </div>
  );
};

export default Fundamentals;