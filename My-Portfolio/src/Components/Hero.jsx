  
  import React from 'react';
  import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';
  import './Hero.css';
  import profileimg from '../assets/profile.png'

  const Hero = () => {
    return (
      <section id="home" className="hero">
        <div className="hero-content">
          <h1 className="hero-title">
            Hi, I'm <span className="highlight">Meet Trapasiya</span>
          </h1>
          <h2 className="hero-subtitle">Full Stack Developer</h2>
          <p className="hero-description">
            I build exceptional and interactive web applications with modern technologies.
            Passionate about creating seamless user experiences and solving complex problems.
          </p> 
          <div className="hero-buttons">
            <a href="#contact" className="btn btn-primary">Hire Me</a>
            <a href="#projects" className="btn btn-secondary">View Work</a>
          </div> 
          <div className="social-links">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <FaGithub />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
              <FaLinkedin />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
              <FaTwitter />
            </a>
            <a href="mailto:email@example.com">
              <FaEnvelope />
            </a>
          </div>
        </div> 
        <div className="hero-image">
          <div className="image-wrapper">
            <img src={profileimg} alt="Profile" />
          </div>
        </div>
      </section> 
    );
  };

  export default Hero;
