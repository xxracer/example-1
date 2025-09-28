import React from 'react';
import Testimonials from '../components/Testimonials/Testimonials';
import CTA from '../components/CTA/CTA';
import FAQ from '../components/FAQ/FAQ';

const Kids = () => {
  const faqs = [
    {
      "question": "What is the best age for my child to start Jiu Jitsu?",
      "answer": "Our Kids Program is designed for children ages 6 and up. At this age, they can develop foundational skills, discipline, and confidence in a structured environment. We also offer classes for teens and high school students."
    },
    {
      "question": "Does the Kids Jiu Jitsu program help with anti-bullying?",
      "answer": "Yes, a core focus of our curriculum is anti-bullying. Through consistent training, children develop physical competence and the mental confidence needed to avoid confrontations and handle difficult social situations effectively."
    },
    {
      "question": "Are there specialized classes for older children or high school students?",
      "answer": "We offer age-appropriate instruction within our Kids and Adult Programs. High school students may be transitioned into the Fundamentals or Adult Program, depending on their maturity and size, to ensure they receive training suitable for their goals."
    }
  ];

  return (
    <div>
      <section className="text-center py-20 bg-white">
        <h1 className="text-5xl font-bold">High-Quality Kids Jiu Jitsu Training: Confidence, Discipline, and Anti-Bullying in Katy</h1>
        <p className="mt-4 text-lg">Our program builds strength, flexibility, confidence, and discipline, led by an expert black belt with a background as a Physical Education and Health teacher.</p>
      </section>

      <div className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-center mb-8">Program Benefits</h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div>
            <h3 className="text-xl font-semibold">Anti-Bullying</h3>
            <p>We empower children with the skills to handle difficult social situations.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Confidence & Discipline</h3>
            <p>Students develop self-esteem and focus through structured training.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Fitness & Health</h3>
            <p>A fun way to improve physical health, coordination, and strength.</p>
          </div>
        </div>
      </div>

      <FAQ faqs={faqs} />
      <Testimonials />
      <CTA />
    </div>
  );
};

export default Kids;