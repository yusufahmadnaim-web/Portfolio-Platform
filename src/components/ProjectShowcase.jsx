import React, { useState, useMemo } from 'react';
import Portfolio from './Portfolio';
import './ProjectShowcase.css';

const initialProjects = [
  {
    title: 'Portfolio Redesign',
    description: 'A complete redesign of a modern portfolio website.',
    image: 'https://via.placeholder.com/420x260?text=Portfolio+Redesign',
  },
  {
    title: 'Mobile App UI',
    description: 'A sleek mobile dashboard interface for productivity apps.',
    image: 'https://via.placeholder.com/420x260?text=Mobile+App+UI',
  },
  {
    title: 'E-commerce Landing',
    description: 'A fast, responsive landing page for an online store.',
    image: 'https://via.placeholder.com/420x260?text=E-commerce+Landing',
  },
  {
    title: 'Blog Platform',
    description: 'A content platform designed for storytelling and clean reading.',
    image: 'https://via.placeholder.com/420x260?text=Blog+Platform',
  },
];

const ProjectShowcase = () => {
  const [projects, setProjects] = useState(initialProjects);
  const [searchQuery, setSearchQuery] = useState('');
  const [newProject, setNewProject] = useState({ title: '', description: '', image: '' });

  const filteredProjects = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return projects.filter(
      (project) =>
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query)
    );
  }, [projects, searchQuery]);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleProjectChange = (e) => {
    setNewProject({ ...newProject, [e.target.name]: e.target.value });
  };

  const handleAddProject = (e) => {
    e.preventDefault();
    if (!newProject.title.trim() || !newProject.description.trim()) {
      return;
    }

    setProjects((prev) => [
      {
        title: newProject.title.trim(),
        description: newProject.description.trim(),
        image: newProject.image.trim() || 'https://via.placeholder.com/420x260?text=New+Project',
      },
      ...prev,
    ]);

    setNewProject({ title: '', description: '', image: '' });
  };

  return (
    <section id="portfolio" className="project-showcase">
      <div className="showcase-header">
        <div>
          <h2>Personal Project Showcase</h2>
          <p>Browse and add projects, then search dynamically across titles and descriptions.</p>
        </div>
        <div className="search-wrapper">
          <label htmlFor="project-search">Search projects</label>
          <input
            id="project-search"
            type="search"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder="Search by title or description"
          />
        </div>
      </div>

      <div className="showcase-grid">
        <div className="add-project-card">
          <h3>Add a New Project</h3>
          <form onSubmit={handleAddProject}>
            <input
              type="text"
              name="title"
              placeholder="Project title"
              value={newProject.title}
              onChange={handleProjectChange}
              required
            />
            <textarea
              name="description"
              placeholder="Project description"
              value={newProject.description}
              onChange={handleProjectChange}
              required
            />
            <input
              type="text"
              name="image"
              placeholder="Image URL (optional)"
              value={newProject.image}
              onChange={handleProjectChange}
            />
            <button type="submit">Add Project</button>
          </form>
        </div>

        <div className="portfolio-panel">
          <Portfolio projects={filteredProjects} />
        </div>
      </div>
    </section>
  );
};

export default ProjectShowcase;