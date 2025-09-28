import React, { useState, useEffect } from 'react';
import './FAQ.css';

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

const FAQ = ({ faqs: faqData }) => {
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

  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.innerHTML = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqData.map(faq => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    });
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    }
  }, [faqData]);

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