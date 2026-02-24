 
 import React from 'react';
  import './About.css';

  const About = () => {
    return (
      <section id="about" className="about">
        <h2>About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              Hello! I'm Meet Trapasiya i am Full-Stack Developer Since 2025-26
            </p>
            <p>
              I specialize in React.js, Node.js, and modern JavaScript technologies. I love
              solving complex problems and creating elegant solutions that provide exceptional
              user experiences. When I'm not coding, you can find me exploring new technologies,
              contributing to open-source projects, or sharing my knowledge through blog posts.
            </p>
            <div className="about-stats"> 
              <div className="stat">
                <h3>10+</h3>
                <p>Projects Completed</p>
              </div> 
            </div>
          </div>
          <div className="about-education">
            <h3>Education & Experience</h3>
            <div className="timeline">
              <div className="timeline-item">
                <h4>Full Stack Developer</h4>
                <p className="company"> 2025 - Present</p>
                <p>Developing scalable web applications using React and Node.js</p>
              </div>
              <div className="timeline-item">
                <h4>Frontend Developer</h4>
                <p className="company">2024-25</p>
                <p>Built responsive user interfaces for various clients</p>
              </div>
              <div className="timeline-item">
                <h4>Computer Science Degree</h4>
                <p className="company">VidhyaDeep Univercity | 2024-2027</p>
                <p>Bachelor's degree in Computer Applications (-Running-).</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  };

  export default About;