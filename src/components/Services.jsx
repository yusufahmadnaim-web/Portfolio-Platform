import React from 'react';
import './Services.css';

const Services = () => {
  const services = [
    { title: 'Web Design', description: 'Beautiful and responsive websites.' },
    { title: 'Graphic Design', description: 'Eye-catching visuals and branding.' },
    { title: 'Development', description: 'Custom web applications.' },
  ];

  return (
    <section id="services" className="services">
      <h2>Our Services</h2>
      <div className="services-list">
        {services.map((service, index) => (
          <div key={index} className="service-item">
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;