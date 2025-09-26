import React from 'react';
import './WhyChooseUs.css';

const whyChooseUsData = [
  'Practical self-defense skills tailored for all ages and fitness levels.',
  'Comprehensive fitness programs to build lean muscle and endurance.',
  'Confidence and discipline skills, invaluable both on and off the mats.',
  'A supportive and family-friendly community fostering growth and success.'
];

const WhyChooseUs = () => {
  return (
    <section className="why-choose-us">
      <h2>Why Choose Reign Jiu Jitsu?</h2>
      <div className="why-choose-us-list">
        {whyChooseUsData.map((item, index) => (
          <div className="why-choose-us-item" key={index}>
            <p>{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseUs;