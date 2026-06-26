import React from 'react';
import { ArrowRight, FileText, Code2, Database, Brain } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="section hero-section">
      <div className="glow-blob blob-1"></div>
      <div className="glow-blob blob-2"></div>
      
      <div className="container hero-container grid-2">
        <div className="hero-content slide-up-in">
          <div className="badge-wrapper">
            <span className="hero-badge">
              <span className="badge-pulse"></span>
              Open for Opportunities
            </span>
          </div>
          
          <h1 className="hero-title">
            Hi, I am <span className="gradient-text">Sujika S</span>
          </h1>
          <h2 className="hero-subtitle">
            Full Stack Developer
          </h2>
          
          <p className="hero-description">
            I design and build end-to-end web applications, integrate custom Machine Learning solutions, and implement intelligent Retrieval-Augmented Generation (RAG) systems to solve real-world problems.
          </p>
          
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              View My Work
              <ArrowRight className="btn-icon" />
            </a>
            <a href="#contact" className="btn btn-outline">
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-visual float-animation">
          <div className="terminal-mockup glass-panel">
            <div className="terminal-header">
              <span className="dot dot-red"></span>
              <span className="dot dot-yellow"></span>
              <span className="dot dot-green"></span>
              <span className="terminal-title">developer.js</span>
            </div>
            <div className="terminal-body">
              <pre>
                <code>
<span className="syntax-keyword">const</span> developer = &#123;
  name: <span className="syntax-string">'Sujika S'</span>,
  role: <span className="syntax-string">'Full Stack Developer'</span>,
  skills: [
    <span className="syntax-string">'React.js'</span>, <span className="syntax-string">'Spring Boot'</span>, 
    <span className="syntax-string">'Java'</span>, <span className="syntax-string">'PostgreSQL'</span>,
    <span className="syntax-string">'RAG Models'</span>, <span className="syntax-string">'Machine Learning'</span>
  ],
  passion: <span className="syntax-string">'Solving complex clinical & digital problems'</span>
&#125;;

<span className="syntax-comment">// Transforming ideas into scalable code</span>
developer.execute();
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
