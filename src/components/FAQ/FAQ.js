import React, { useState } from 'react';
import './FAQ.css';

const faqData = [
  {
    question: 'What should I wear to my first class?',
    answer: 'For your trial class, comfortable athletic wear like shorts and a t-shirt is perfectly fine. Once you become a member, you will need a Gi (kimono), which is available for purchase at our academy.'
  },
  {
    question: 'Do I need to be in shape to start Jiu Jitsu?',
    answer: 'Not at all! Jiu Jitsu is an incredible workout and a great way to get in shape. Our classes are designed to accommodate all fitness levels, and you will build your fitness as you train.'
  },
  {
    question: 'Is Jiu Jitsu safe?',
    answer: 'Yes. Safety is our top priority. We maintain a clean and professional training environment, and our instructors emphasize controlled, technical training to minimize the risk of injury. We have a structured curriculum that allows for progressive learning.'
  },
  {
    question: 'How often should I train?',
    answer: 'We recommend training 2-3 times per week for consistent progress. However, our flexible schedule allows you to train as often as fits your lifestyle.'
  }
];

const FAQItem = ({ faq, index, toggleFAQ }) => {
  return (
    <div
      className={"faq-item " + (faq.open ? 'open' : '')}
      key={index}
      onClick={() => toggleFAQ(index)}
    >
      <div className="faq-question">
        {faq.question}
        <span className="faq-toggle">{faq.open ? '-' : '+'}</span>
      </div>
      <div className="faq-answer">
        {faq.answer}
      </div>
    </div>
  )
}

const FAQ = () => {
  const [faqs, setFaqs] = useState(
    faqData.map(faq => ({
      ...faq,
      open: false
    }))
  );

  const toggleFAQ = index => {
    setFaqs(faqs.map((faq, i) => {
      if (i === index) {
        faq.open = !faq.open
      } else {
        faq.open = false;
      }
      return faq;
    }));
  }

  return (
    <section className="faq-section">
      <h2>Frequently Asked Questions</h2>
      <div className="faq-container">
        {faqs.map((faq, index) => (
          <FAQItem faq={faq} index={index} key={index} toggleFAQ={toggleFAQ} />
        ))}
      </div>
    </section>
  );
};

export default FAQ;