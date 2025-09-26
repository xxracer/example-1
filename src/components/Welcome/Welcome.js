import React from 'react';
import './Welcome.css';

const Welcome = () => {
  return (
    <section className="welcome">
      <div className="welcome-content">
        <h2>Welcome to Reign Jiu Jitsu – Katy, TX</h2>
        <p>
          Reign Jiu Jitsu is a prestigious martial arts academy dedicated to fostering personal growth and discipline through Brazilian Jiu Jitsu. Located centrally in Katy, Texas, we cater to all ages—from young children eager to learn confidence, to adults seeking self-defense, fitness, or elite competition preparation. Our family-oriented atmosphere, expert instructors, and comprehensive programs make us the premier choice for Jiu Jitsu in the Greater Houston area. Join Reign Jiu Jitsu today and take advantage of our free trial to start your journey with excellence.
        </p>
      </div>
      <div className="welcome-image">
        <img src="/welcome-image.jpg" alt="Jiu Jitsu class" />
      </div>
    </section>
  );
};

export default Welcome;