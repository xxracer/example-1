import React, { useState, useEffect } from 'react';
import './Hero.css';

const Hero = () => {
  const [videoLoaded, setVideoLoaded] = useState(false);

  useEffect(() => {
    // Precargar el video
    const video = new Audio();
    video.src = `${process.env.PUBLIC_URL}/videos/reign.mp4`;
    video.load();
    setVideoLoaded(true);
  }, []);

  return (
    <section className="hero">
      {videoLoaded && (
        <video autoPlay loop muted className="hero-video" preload="auto">
          <source src={`${process.env.PUBLIC_URL}/videos/reign.mp4`} type="video/mp4" />
        </video>
      )}
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <div className="rotating-text">
          <span>Discipline</span>
          <span>Respect</span>
          <span>Confidence</span>
        </div>
        <h1>Reign Jiu Jitsu</h1>
        <a href="#trial" className="cta-button">Book a Free Trial</a>
      </div>
    </section>
  );
};

export default Hero;