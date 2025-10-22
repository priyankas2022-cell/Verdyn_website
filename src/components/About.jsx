import React, { useState, useEffect } from 'react';
import { FaBullseye, FaHandshake, FaLightbulb, FaRocket } from 'react-icons/fa';
import './About.css';

const About = () => {
  const [counters, setCounters] = useState({
    projects: 0,
    clients: 0,
    team: 0,
    years: 0
  });

  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const aboutSection = document.getElementById('about');
      if (aboutSection) {
        const sectionPosition = aboutSection.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (sectionPosition < screenPosition && !animated) {
          setAnimated(true);
          animateCounters();
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [animated]);

  const animateCounters = () => {
    const targets = {
      projects: 500,
      clients: 200,
      team: 50,
      years: 10
    };

    const duration = 2000; // Animation duration in ms
    const frameDuration = 1000 / 60; // ~60fps
    const totalFrames = Math.round(duration / frameDuration);

    const countersToUpdate = Object.keys(targets);

    countersToUpdate.forEach(counter => {
      const targetValue = targets[counter];
      const increment = targetValue / totalFrames;

      let currentFrame = 0;
      const counterTimer = setInterval(() => {
        currentFrame++;
        const progress = currentFrame / totalFrames;
        const currentValue = Math.round(targetValue * progress);

        setCounters(prev => ({
          ...prev,
          [counter]: currentValue
        }));

        if (currentFrame === totalFrames) {
          clearInterval(counterTimer);
        }
      }, frameDuration);
    });
  };

  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Verdyn Solutions</h2>
        <div className="about-content">
          <div className="about-card">
            <p>
              At Verdyn Solutions, we are passionate about transforming businesses through 
              cutting-edge technology and innovative solutions. With years of expertise in the IT industry, 
              we specialize in delivering comprehensive services that drive growth, efficiency, and 
              digital transformation.
            </p>
            <p>
              Our team of skilled professionals is dedicated to understanding your unique business needs 
              and crafting tailored solutions that exceed expectations. From strategic consulting to 
              complete software development, AI integration, and staffing solutions, we partner with 
              you every step of the way to ensure your success in the digital age.
            </p>
          </div>
          
          <div className="about-image">
            {/* Video element for Verdyn Solutions */}
            <video 
              src="/videos/Verdyn_Video.mp4" 
              alt="Verdyn Solutions" 
              className="about-video"
              autoPlay
              loop
              muted
              playsInline
            />
          </div>
        </div>

        <div className="stats-container">
          <div className="stat-card">
            <h3>{counters.projects}+</h3>
            <p>Projects Completed</p>
          </div>
          <div className="stat-card">
            <h3>{counters.clients}+</h3>
            <p>Happy Clients</p>
          </div>
          <div className="stat-card">
            <h3>{counters.team}+</h3>
            <p>Expert Team</p>
          </div>
          <div className="stat-card">
            <h3>{counters.years}+</h3>
            <p>Years Experience</p>
          </div>
        </div>

        <div className="core-values">
          <h2>Our Core Values</h2>
          <div className="values-container">
            <div className="value-card">
              <div className="value-icon">
                <FaBullseye />
              </div>
              <h3>Excellence</h3>
              <p>We strive for excellence in every project, delivering quality solutions that exceed expectations.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <FaHandshake />
              </div>
              <h3>Integrity</h3>
              <p>We build trust through transparent communication and ethical business practices.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <FaLightbulb />
              </div>
              <h3>Innovation</h3>
              <p>We embrace new technologies and creative solutions to solve complex challenges.</p>
            </div>
            <div className="value-card">
              <div className="value-icon">
                <FaRocket />
              </div>
              <h3>Growth</h3>
              <p>We are committed to continuous learning and helping our clients achieve their goals.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;