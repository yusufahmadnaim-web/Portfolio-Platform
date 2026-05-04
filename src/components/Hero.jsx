import React from 'react';
import heroImg from '../assets/hero.png';
import './Hero.css';

const Hero = () => {
  return (
    <section id="hero" className="hero">
      <div className="hero-content">
        <h1>Showcase Your Best Projects</h1>
        <p>Create, search, and explore a dynamic collection of personal projects in one elegant landing page.</p>
        <button className="cta-button">Explore Projects</button>
      </div>
      <div className="hero-image">
        <img src={heroImg} alt="Hero" />
      </div>
    </section>
  );
};

export default Hero;