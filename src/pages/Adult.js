import React from 'react';
import Testimonials from '../components/Testimonials/Testimonials';
import CTA from '../components/CTA/CTA';
import FAQ from '../components/FAQ/FAQ';

const Adult = () => {
  const faqs = [
    {
      "question": "Is Jiu Jitsu effective for weight loss and fitness?",
      "answer": "Absolutely. Jiu Jitsu is a comprehensive fitness program that promotes sustainable weight loss, lean muscle gain, improved confidence, and better sleep by reducing stress. It offers a total body workout unlike typical gym routines."
    },
    {
      "question": "Does the adult program focus on Gi or No-Gi Jiu Jitsu?",
      "answer": "Our Unlimited Membership includes access to both Gi (traditional uniform) and No-Gi (rash guard/shorts) classes. This ensures a complete martial arts education, preparing students for self-defense and competition."
    },
    {
      "question": "Do you offer Women's Self-Defense classes?",
      "answer": "While our core Adult Program teaches highly effective self-defense techniques, we also offer specialized one-on-one private lessons focusing exclusively on Women’s Self-Defense techniques as needed. "
    }
  ];

  return (
    <div>
      <section className="text-center py-20 bg-white">
        <h1 className="text-5xl font-bold">Adult Jiu Jitsu Classes in Katy: Fitness, Self-Defense, and Stress Reduction</h1>
        <p className="mt-4 text-lg">Achieve your fitness goals with our adult BJJ program, designed for sustainable weight loss, lean muscle gain, and stress relief.</p>
      </section>

      <div className="container mx-auto px-4 py-8">
        <h2 className="text-3xl font-bold text-center mb-8">Benefits of Our Adult Program</h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div>
            <h3 className="text-xl font-semibold">Sustainable Fitness</h3>
            <p>A dynamic workout that helps you lose weight, build muscle, and improve cardiovascular health.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Practical Self-Defense</h3>
            <p>Learn effective techniques to protect yourself and your loved ones in real-world scenarios.</p>
          </div>
          <div>
            <h3 className="text-xl font-semibold">Stress Reduction</h3>
            <p>Improve mental clarity, focus, and sleep patterns through disciplined training.</p>
          </div>
        </div>
      </div>

      <FAQ faqs={faqs} />
      <Testimonials />
      <CTA />
    </div>
  );
};

export default Adult;