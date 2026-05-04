import React from 'react';
import './Portfolio.css';

const Portfolio = ({ projects }) => {
  return (
    <section id="portfolio" className="portfolio">
      <h2>Project List</h2>
      {projects.length === 0 ? (
        <div className="empty-state">
          <p>No projects match your search yet. Add a new project to get started.</p>
        </div>
      ) : (
        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-item">
              <img src={project.image} alt={project.title} />
              <h3>{project.title}</h3>
              <p>{project.description}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Portfolio;