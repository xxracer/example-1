import React from 'react';
import './Instagram.css';

const instagramImages = [
  '/insta-1.jpg',
  '/insta-2.jpg',
  '/insta-3.jpg',
  '/insta-4.jpg',
  '/insta-5.jpg',
  '/insta-6.jpg',
];

const Instagram = () => {
  return (
    <section className="instagram-section">
      <h2>Latest on Instagram</h2>
      <div className="instagram-grid">
        {instagramImages.map((image, index) => (
          <a href="https://www.instagram.com/reignbjjkaty" target="_blank" rel="noopener noreferrer" className="instagram-image-link" key={index}>
            <img src={image} alt={`Instagram post ${index + 1}`} />
          </a>
        ))}
      </div>
    </section>
  );
};

export default Instagram;