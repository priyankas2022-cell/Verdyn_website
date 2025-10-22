import React from 'react';
import './Careers.css';

const Careers = () => {
  return (
    <section id="careers" className="careers">
      <div className="container">
        <div className="careers-header">
          <h1>Explore Careers with Verdyn</h1>
          <p>
            Join our dynamic team of innovators, problem-solvers, and technology enthusiasts. 
            At Verdyn Solutions, we're building the future together.
          </p>
        </div>

        <div className="careers-content">
          <div className="careers-info">
            <h2>Why Verdyn Solutions?</h2>
            <p>
              We believe in nurturing talent and providing an environment where creativity and 
              innovation thrive. Our team works on challenging projects that make a real impact 
              in the technology landscape.
            </p>
            <p>
              At Verdyn, you'll have the opportunity to work with cutting-edge technologies, 
              collaborate with industry experts, and grow your career in a supportive and 
              inclusive environment.
            </p>
          </div>
          
          <div className="careers-image">
            <img src="/images/careers_image.png" alt="Verdyn Team Collaboration" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Careers;