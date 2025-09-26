import React from 'react';
import './Testimonials.css';

const testimonialData = [
  {
    image: '/avatar-1.png',
    quote: 'A fantastic place to train. The instructors are world-class and the community is incredibly supportive. My entire family trains here!',
    author: 'John D.',
  },
  {
    image: '/avatar-2.png',
    quote: 'Reign BJJ has transformed my fitness and self-confidence. The adult program is perfect for all levels, from beginner to advanced.',
    author: 'Sarah P.',
  },
  {
    image: '/avatar-3.png',
    quote: 'My kids have learned so much about discipline and respect. The kids program is second to none. Highly recommended!',
    author: 'Mike R.',
  },
];

const Testimonials = () => {
  return (
    <section className="testimonials-section">
      <h2>What Our Members Say</h2>
      <div className="testimonials-container">
        {testimonialData.map((testimonial, index) => (
          <div className="testimonial-card" key={index}>
            <img src={testimonial.image} alt={testimonial.author} className="testimonial-avatar" />
            <p className="testimonial-quote">"{testimonial.quote}"</p>
            <p className="testimonial-author">- {testimonial.author}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;