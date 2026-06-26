import { Calendar, BookOpen, HeartPulse, ExternalLink, Newspaper } from 'lucide-react';

const Github = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Projects = () => {
  const projects = [
    {
      title: 'Book My Event',
      subtitle: 'Full Stack Event Registration Platform',
      icon: <Calendar className="project-type-icon text-cyan" />,
      tags: ['React.js', 'Spring Boot', 'Java', 'REST APIs', 'PostgreSQL', 'Postman'],
      description: 'A full-stack event registration platform built using React, Spring Boot, and PostgreSQL where users can easily browse events, check event details, and register online through a simple interface.',
      features: [
        'Secure login features with backend authentication and session management',
        'Relational database integration for storing event and booking transactions',
        'Easy, reliable, and user-friendly web interface for real-time registrations',
        'API testing and validation using Postman workspaces'
      ],
      colorClass: 'project-cyan',
      githubUrl: 'https://github.com/Sujika24/BookMyEvent'
    },
    {
      title: 'Digital Diary: A Personal Memory Assistant',
      subtitle: 'Personal Memory Assistant (RAG)',
      icon: <BookOpen className="project-type-icon text-purple" />,
      tags: ['React.js', 'RAG Model', 'MongoDB', 'JavaScript', 'HTML', 'CSS'],
      description: 'A personal memory assistance system that helps users store and manage important notes, memories, and information, utilizing a Retrieval-Augmented Generation (RAG) model for context-aware query responses.',
      features: [
        'Retrieves relevant information from stored diary records',
        'Provides context-aware answers to user queries using an integrated AI RAG pipeline',
        'Supports natural language querying for efficient memory retrieval',
        'NoSQL database storage using MongoDB for dynamic diary entries'
      ],
      colorClass: 'project-purple',
      githubUrl: 'https://github.com/Sujika24/Mindsync'
    },
    {
      title: 'Cardio care: Machine Learning for Healthcare',
      subtitle: 'Healthcare Predictive Analytics',
      icon: <HeartPulse className="project-type-icon text-emerald" />,
      tags: ['Python', 'Scikit-learn', 'SVM', 'Jellyfish Optimization', 'Pandas', 'NumPy'],
      description: 'A clinical machine learning application developed to predict the likelihood of heart disease using patient health data, optimized using a custom feature selection algorithm.',
      features: [
        'Heart disease prediction classification utilizing Support Vector Machine (SVM)',
        'Data preprocessing and feature selection pipelines for clinical vitals',
        'Implementation of the Jellyfish Optimization Algorithm to improve classifier accuracy',
        'Supports early risk assessment and data visualisations with Pandas and Matplotlib'
      ],
      colorClass: 'project-emerald',
      githubUrl: 'https://github.com/Sujika24/Cardiocare_MachineLearning_for_Healthcare'
    }
  ];

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <h2 className="section-title">Featured <span className="gradient-text">Projects</span></h2>
        <p className="section-subtitle">
          Here is a selection of my latest work, highlighting full-stack architectures, AI implementations, and machine learning models.
        </p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className={`project-card glass-panel ${project.colorClass}`}>
              <div className="project-header">
                <div className="project-icon-wrapper">
                  {project.icon}
                </div>
                <div className="project-title-area">
                  <h3>{project.title}</h3>
                  <span className="project-subtitle-text">{project.subtitle}</span>
                </div>
              </div>

              <p className="project-description-text">{project.description}</p>

              <div className="project-features-list">
                <h4>Key Implementations:</h4>
                <ul>
                  {project.features.map((feature, fIndex) => (
                    <li key={fIndex}>
                      <span className="feature-bullet">•</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="project-tags">
                {project.tags.map((tag, tIndex) => (
                  <span key={tIndex} className="project-tag">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="project-actions">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link btn-secondary-icon"
                >
                  <Github className="link-icon" />
                  Code
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
