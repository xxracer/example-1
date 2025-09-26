import React from 'react';
import './Programs.css';

const programData = [
  {
    image: '/kids-program.jpg',
    title: 'Kids Program',
    description: 'Confidence, anti-bullying and discipline for kids ages 4–13.'
  },
  {
    image: '/adult-program.jpg',
    title: 'Adult Program',
    description: 'Self-defense, weight loss, fitness, and competition.'
  },
  {
    image: '/competition-training.jpg',
    title: 'Competition Training',
    description: 'Advanced sparring and techniques for competition preparation.'
  }
];

const Programs = () => {
  return (
    <section className="programs">
      <h2>Our Programs</h2>
      <div className="programs-grid">
        {programData.map((program, index) => (
          <div className="program-card" key={index}>
            <img src={program.image} alt={program.title} />
            <div className="program-card-content">
              <h3>{program.title}</h3>
              <p>{program.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Programs;