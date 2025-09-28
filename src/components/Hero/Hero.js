import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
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
        <h1>Reign BJJ Katy: World Champion Jiu Jitsu Instruction & Family Programs</h1>
        <Link to="/contact" className="cta-button">BOOK YOUR TRIAL CLASS</Link>
      </div>
    </section>
  );
};

export default Hero;