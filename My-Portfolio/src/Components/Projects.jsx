import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import './Projects.css';
import APIIMG from '../assets/API.png';
import admin from '../assets/admin.png';
import mayntra from '../assets/mayntra.png';

const Projects = () => {
  const projects = [
    {
      title: 'Mayntra - E-Commerce Platform',
      description: 'A fully responsive e-commerce platform inspired by Myntra with product listing, cart functionality, and user authentication. Built with React for seamless shopping experience.',
      technologies: ['HTML', 'CSS', 'JavaScript', 'React'],
      github: 'https://github.com/meettrapasiya249/Mayntra',
      live: 'https://chimerical-taffy-acdee5.netlify.app/',
      image: mayntra
    },
    {
      title: 'Admin Panel - Task Management',
      description: 'A comprehensive admin panel for task management with user roles, task assignment, and progress tracking. Features secure authentication and MongoDB database integration.',
      technologies: ['Node.js', 'Express', 'MongoDB'],
      github: 'https://github.com/meettrapasiya249/Node-js-pr-main/tree/main/pr-8',
      live: 'https://chimerical-taffy-acdee5.netlify.app/',
      image: admin
    },
    {
      title: 'Weather Dashboard API',
      description: 'A dynamic weather application that fetches real-time weather data from OpenWeather API. Displays temperature, humidity, wind speed, and 5-day forecast with interactive UI.',
      technologies: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
      github: 'https://github.com',
      live: 'https://chimerical-taffy-acdee5.netlify.app/',
      image: APIIMG
    } 
  ];

  return (
    <section id="projects" className="projects">
      <h2>My Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <div className="project-image">
              <img src={project.image} alt={project.title} />
            </div>
            <div className="project-info">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tech">
                {project.technologies.map((tech, i) => (
                  <span key={i} className="tech-tag">{tech}</span>
                ))}
              </div>
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <FaGithub /> Code
                </a>
                <a href={project.live} target="_blank" rel="noopener noreferrer">
                  <FaExternalLinkAlt /> Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;