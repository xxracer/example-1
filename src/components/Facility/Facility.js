import React from 'react';
import './Facility.css';

const facilityImages = [
  '/facility-1.jpg',
  '/facility-2.jpg',
  '/facility-3.jpg',
];

const Facility = () => {
  return (
    <section className="facility">
      <h2>Our Facility</h2>
      <div className="facility-gallery">
        {facilityImages.map((image, index) => (
          <div className="facility-image-wrapper" key={index}>
            <img src={image} alt={`Facility view ${index + 1}`} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Facility;