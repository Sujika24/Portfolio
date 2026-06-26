import React, { useState } from 'react';
import { User, BookOpen, Briefcase, Award, GraduationCap, Calendar, CheckCircle2, ChevronRight } from 'lucide-react';

const About = () => {
  const [activeTab, setActiveTab] = useState('education');

  const tabs = [
    { id: 'education', label: 'Education', icon: <GraduationCap size={18} /> },
    { id: 'experience', label: 'Internship', icon: <Briefcase size={18} /> }
  ];

  return (
    <section id="about" className="section about-section">
      <div className="glow-blob blob-3"></div>
      
      <div className="container">
        <h2 className="section-title">About <span className="gradient-text">Me</span></h2>
        <p className="section-subtitle">
          A dedicated B.Tech Information Technology student with hands-on full-stack development skills and ML/AI engineering experience.
        </p>

        <div className="grid-2 about-grid">
          {/* Left Panel: Biography */}
          <div className="about-bio glass-panel">
            <div className="bio-header">
              <User className="bio-icon" />
              <h3>Biography</h3>
            </div>
            <p>
              I am Sujika S, a final-year Information Technology student pursuing my B.Tech at Dr. N.G.P. Institute of Technology. I am seeking opportunities as a Full Stack Developer, where I can build innovative, scalable and impactful technology solutions.
            </p>
            <p>
              My passion lies in developing real-world applications that combine strong software engineering principles with intelligent technologies. Through my projects, I have gained hands-on experience in Java, Full Stack Development and SQL, enabling me to create applications that are both efficient and user-centric.
            </p>
            <p>
              Whether designing responsive web applications, developing scalable backend systems or building machine learning models to solve real-world challenges, I approach every project with a focus on clean code, problem-solving, continuous learning and delivering high-quality solutions.
            </p>
          </div>

          {/* Right Panel: Interactive Tabs */}
          <div className="about-tabs-panel">
            <div className="tabs-nav glass-panel">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  className={`tab-btn ${activeTab === tab.id ? 'tab-active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            <div className="tab-content-container">
              {/* Education Tab */}
              {activeTab === 'education' && (
                <div className="tab-pane slide-up-in">
                  <div className="timeline-item glass-panel">
                    <span className="timeline-date">B.Tech IT (Pursuing)</span>
                    <h4>Dr. N.G.P. Institute of Technology</h4>
                    <p className="timeline-sub">CGPA: 8.48 / 10 (till 5th Semester)</p>
                    <p className="timeline-text">
                      Gaining deep theoretical and practical foundations in Object-Oriented Programming (Java), Data Structures & Algorithms, Database Management Systems (DBMS), Operating Systems (OS), and Computer Networks.
                    </p>
                  </div>
                </div>
              )}

              {/* Experience Tab */}
              {activeTab === 'experience' && (
                <div className="tab-pane slide-up-in">
                  <div className="timeline-item glass-panel">
                    <span className="timeline-date">June 2025</span>
                    <h4>Machine Learning Intern</h4>
                    <p className="timeline-sub">App Innovation Technologies Pvt. Ltd.</p>
                    <p className="timeline-text">
                      Completed a specialized 15-day technical internship focused on Machine Learning concepts and practical applications.
                    </p>
                    <ul className="timeline-bullets">
                      <li>Gained exposure to real-world deployment challenges of machine learning pipelines.</li>
                    </ul>
                  </div>
                </div>
              )}  
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
