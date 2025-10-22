import React, { useState, useEffect } from 'react';
import './Services.css';
import { FaCogs, FaChartLine, FaSync, FaDigitalTachograph, FaLaptopCode, FaMobileAlt, FaBuilding, FaCloud, FaRobot, FaChartBar, FaComments, FaEye, FaDesktop, FaPalette, FaShoppingCart, FaEdit, FaUserFriends, FaUserPlus, FaUsers, FaNetworkWired, FaUpload, FaTools, FaServer, FaShieldAlt } from 'react-icons/fa';

const Services = () => {
  const services = [
    {
      icon: '',
      title: 'Consulting Services',
      description: 'Strategic IT consulting to help you make informed technology decisions and optimize your business processes.',
      features: [
        { text: 'Technology Strategy', icon: <FaCogs /> },
        { text: 'Business Analysis', icon: <FaChartLine /> },
        { text: 'Process Optimization', icon: <FaSync /> },
        { text: 'Digital Transformation', icon: <FaDigitalTachograph /> }
      ]
    },
    {
      icon: '',
      title: 'Software Development',
      description: 'Custom software solutions tailored to your business needs, built with the latest technologies and best practices.',
      features: [
        { text: 'Web Applications', icon: <FaLaptopCode /> },
        { text: 'Mobile Apps', icon: <FaMobileAlt /> },
        { text: 'Enterprise Solutions', icon: <FaBuilding /> },
        { text: 'Cloud-Based Systems', icon: <FaCloud /> }
      ]
    },
    {
      icon: '',
      title: 'AI & Machine Learning',
      description: 'Harness the power of artificial intelligence to automate processes and gain valuable insights from your data.',
      features: [
        { text: 'AI Integration', icon: <FaRobot /> },
        { text: 'Predictive Analytics', icon: <FaChartBar /> },
        { text: 'Natural Language Processing', icon: <FaComments /> },
        { text: 'Computer Vision', icon: <FaEye /> }
      ]
    },
    {
      icon: '',
      title: 'Web Design & Development',
      description: 'Beautiful, responsive websites that engage users and drive conversions across all devices.',
      features: [
        { text: 'Responsive Design', icon: <FaDesktop /> },
        { text: 'UI/UX Design', icon: <FaPalette /> },
        { text: 'E-commerce Solutions', icon: <FaShoppingCart /> },
        { text: 'CMS Development', icon: <FaEdit /> }
      ]
    },
    {
      icon: '',
      title: 'Client Staffing',
      description: 'Access top-tier IT talent to augment your team and drive your projects to success.',
      features: [
        { text: 'Contract Staffing', icon: <FaUserFriends /> },
        { text: 'Permanent Placement', icon: <FaUserPlus /> },
        { text: 'Team Augmentation', icon: <FaUsers /> },
        { text: 'Remote Teams', icon: <FaNetworkWired /> }
      ]
    },
    {
      icon: '',
      title: 'Cloud Solutions',
      description: 'Migrate, manage, and optimize your infrastructure with our comprehensive cloud services.',
      features: [
        { text: 'Cloud Migration', icon: <FaUpload /> },
        { text: 'DevOps Services', icon: <FaTools /> },
        { text: 'Infrastructure Management', icon: <FaServer /> },
        { text: 'Security & Compliance', icon: <FaShieldAlt /> }
      ]
    }
  ];

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const servicesSection = document.getElementById('services');
      if (servicesSection) {
        const rect = servicesSection.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;
        setIsVisible(isVisible);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check visibility on initial load

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section id="services" className="services">
      <div className="container">
        <div className="services-header">
          <h2 className="section-title">Our Services</h2>
          <div className="title-underline"></div>
          <p className="services-intro">
            We offer a comprehensive range of services to meet all your technology needs
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card">
              <h3>{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, idx) => (
                  <li key={idx}>
                    {typeof feature === 'string' ? (
                      <>
                        <span className="checkmark">✓</span>
                        {feature}
                      </>
                    ) : (
                      <>
                        <span className="feature-icon">{feature.icon}</span>
                        {feature.text}
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Industry Domains Section - REMOVED as per user request */}
      </div>
    </section>
  );
};

export default Services;