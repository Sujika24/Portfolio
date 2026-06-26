import React from 'react';
import { Layout, Cpu, Database, BrainCircuit } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Languages & Frontend',
      icon: <Layout className="skill-icon text-cyan" />,
      skills: ['Java', 'React.js', 'HTML5', 'CSS3']
    },
    {
      title: 'Backend & Databases',
      icon: <Cpu className="skill-icon text-purple" />,
      skills: ['Spring Boot', 'Node.js', 'REST APIs', 'PostgreSQL', 'MySQL']
    },
    {
      title: 'Core CS Concepts',
      icon: <BrainCircuit className="skill-icon text-pink" />,
      skills: ['Object-Oriented Programming (OOPs)', 'Data Structures & Algorithms', 'Database Management System (DBMS)', 'Operating System (OS)', 'Computer Networks']
    },
    {
      title: 'Tools & Platforms',
      icon: <Database className="skill-icon text-emerald" />,
      skills: ['GitHub', 'Postman', 'VS Code', 'IntelliJ IDEA', 'Vite Build Tool']
    }
  ];

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <h2 className="section-title">My <span className="gradient-text">Skills</span></h2>
        <p className="section-subtitle">
          My technical expertise spans full-stack development, modern backend systems, database modeling, and AI integrations.
        </p>

        <div className="grid-2 skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-card glass-panel">
              <div className="skill-card-header">
                {category.icon}
                <h3>{category.title}</h3>
              </div>
              <div className="skills-badge-list">
                {category.skills.map((skill, sIndex) => (
                  <span key={sIndex} className="skill-badge">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
