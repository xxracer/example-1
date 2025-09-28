import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  const handleScroll = () => {
    const offset = window.scrollY;
    if (offset > 50) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-logo">
        <Link to="/"><img src="/reign-logo.png" alt="Reign BJJ" /></Link>
      </div>
      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li className="dropdown">
          <span className="nav-link">About</span>
          <ul className="dropdown-menu">
            <li><Link to="/instructors">Instructors</Link></li>
            <li><Link to="/facility">Our Facility</Link></li>
          </ul>
        </li>
        <li className="dropdown">
          <span className="nav-link">Programs</span>
          <ul className="dropdown-menu">
            <li><Link to="/kids-bjj">Kids BJJ</Link></li>
            <li><Link to="/homeschool-bjj">Homeschool BJJ</Link></li>
            <li><Link to="/adult-bjj">Adult BJJ</Link></li>
            <li><Link to="/bjj-fundamentals">BJJ Fundamentals</Link></li>
            <li><Link to="/competition-training">Competition Training</Link></li>
            <li><Link to="/private-lessons">Private Lessons</Link></li>
          </ul>
        </li>
        <li><Link to="/reviews">Reviews</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/contact" className="btn-trial">Book Your Trial</Link></li>
      </ul>
    </nav>
  );
};

export default Navbar;