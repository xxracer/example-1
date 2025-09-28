import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';

import Home from './pages/Home';
import Kids from './pages/Kids';
import Homeschool from './pages/Homeschool';
import Adult from './pages/Adult';
import Fundamentals from './pages/Fundamentals';
import Competition from './pages/Competition';
import PrivateLessons from './pages/PrivateLessons';
import Instructors from './pages/Instructors';
import Facility from './pages/Facility';
import Contact from './pages/Contact';
import Reviews from './pages/Reviews';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/kids-bjj" element={<Kids />} />
            <Route path="/homeschool-bjj" element={<Homeschool />} />
            <Route path="/adult-bjj" element={<Adult />} />
            <Route path="/bjj-fundamentals" element={<Fundamentals />} />
            <Route path="/competition-training" element={<Competition />} />
            <Route path="/private-lessons" element={<PrivateLessons />} />
            <Route path="/instructors" element={<Instructors />} />
            <Route path="/facility" element={<Facility />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/reviews" element={<Reviews />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;