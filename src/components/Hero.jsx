import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-background-image"></div>
      <div className="hero-overlay"></div>
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            Welcome to <span className="highlight">Verdyn Solutions</span>
          </h1>
          <p className="hero-subtitle">
            Empowering businesses through innovative technology solutions
          </p>
          <p className="hero-description">
            We deliver excellence in consulting, software development, AI solutions, 
            client staffing, and comprehensive digital transformation services.
          </p>
          <div className="hero-buttons">
            <a href="#services" className="btn btn-primary">Our Services</a>
            <a href="#contact" className="btn btn-secondary">Get in Touch</a>
          </div>
        </div>
      </div>
      <div className="hero-scroll-indicator">
        <div className="scroll-arrow"></div>
      </div>
    </section>
  );
};

export default Hero;