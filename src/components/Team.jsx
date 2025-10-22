import React from 'react';
import './Team.css';

const Team = () => {
  const founder = {
    name: 'Mr. Satyajit Nayak',
    role: 'Managing Director',
    image: '/founder.jpg',
    bio: 'Visionary leader with 15+ years of experience in technology and business transformation.',
    linkedin: 'https://www.linkedin.com/in/satyajit-nayab3b0/',
    email: 'satyajit@verdynsolutions.co.in'
  };

  const coFounders = [
    {
      name: 'Ms. Priyanka Singh',
      role: 'Co-Founder & CEO',
      image: 'PS',
      bio: 'Technology expert specializing in AI and cloud solutions with a passion for innovation.',
      linkedin: 'https://www.linkedin.com/in/priyanka-singh-6675a729a/',
      email: 'priyanka@verdynsolutions.co.in'
    },
    {
      name: 'Mr. Manohar Kumar',
      role: 'Co-Founder & COO',
      image: 'MK',
      bio: 'Operations specialist focused on delivering excellence and driving organizational growth.',
      linkedin: '#',
      email: 'manohar@verdynsolutions.co.in'
    }
  ];

  return (
    <section id="team" className="team">
      <div className="container">
        <div className="team-header">
          <h2 className="section-title">Our Team</h2>
          <div className="title-underline"></div>
          <p className="team-intro">
            Meet the talented individuals driving innovation and excellence at Verdyn Solutions
          </p>
        </div>

        {/* Founder Section */}
        <div className="founder-section">
          <h3 className="subsection-title">Founder</h3>
          <div className="founder-card">
            <div className="member-avatar founder-avatar">
              <img src={founder.image} alt={founder.name} className="founder-image" />
            </div>
            <div className="founder-info">
              <h4>{founder.name}</h4>
              <p className="member-role">{founder.role}</p>
              <p className="member-bio">{founder.bio}</p>
              <div className="member-contact">
                <a href={`mailto:${founder.email}`} className="contact-link">
                  📧 {founder.email}
                </a>
                <a href={founder.linkedin} className="social-icon" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Co-Founders Section */}
        <div className="cofounders-section">
          <h3 className="subsection-title">Co-Founders</h3>
          <div className="cofounders-grid">
            {coFounders.map((cofounder, index) => (
              <div key={index} className="cofounder-card">
                <div className="member-avatar cofounder-avatar">{cofounder.image}</div>
                <h4>{cofounder.name}</h4>
                <p className="member-role">{cofounder.role}</p>
                <p className="member-bio">{cofounder.bio}</p>
                <div className="member-contact">
                  <a href={`mailto:${cofounder.email}`} className="contact-link">
                    📧 {cofounder.email}
                  </a>
                  <a href={cofounder.linkedin} className="social-icon" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Team Members Section - REMOVED as per user request */}
      </div>
    </section>
  );
};

export default Team;