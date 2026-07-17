import React, { useState } from 'react';
import { Calendar, Briefcase, Award, Cpu, Code, Settings, PenTool, GitBranch, Layout, Play, Database } from 'lucide-react';
import { Modal } from '../Common/Modal';
import styles from './Experience.module.css';

import figmaCertificate from '../../assets/figma_certificate.jpg';
import awsCertificate from '../../assets/aws_certificate.png';
import deepLearningCertificate from '../../assets/deep_learning_certificate.png';
import nlpCertificate from '../../assets/nlp_certificate.png';

interface Internship {
  role: string;
  company: string;
  period: string;
  points: string[];
}

interface Certification {
  title: string;
  issuer: string;
  image: string;
}

interface SkillItem {
  name: string;
  icon?: string;
  lucideIcon?: React.ReactNode;
  invertInDark?: boolean;
}

interface SkillCategory {
  name: string;
  icon: React.ReactNode;
  items: SkillItem[];
}

export const Experience: React.FC = () => {
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

  const internships: Internship[] = [
    {
      role: 'Java Developer Intern',
      company: 'Cognifyz Technologies',
      period: 'Dec 2025 - Jan 2026',
      points: [
        'Applied core Java OOP concepts to implement modular, maintainable software backend components.',
        'Wrote reliable backend logic and algorithms, executing test suites in Visual Studio Code to ensure correctness.',
        'Collaborated with senior supervisors, developing strong problem-solving, documentation, and reporting skills.'
      ]
    },
    {
      role: 'Web Development Intern',
      company: 'Nexus Info',
      period: 'Dec 2024 - Feb 2025',
      points: [
        'Worked as a Frontend Developer, building responsive and user-friendly web interfaces using HTML, CSS, and JavaScript.',
        'Implemented interactive features, improved website usability, and enhanced practical knowledge of frontend development, debugging, and cross-browser compatibility.'
      ]
    }
  ];

  const certifications: Certification[] = [
    {
      title: 'Mastering Figma Beginner to Expert',
      issuer: 'Guvi Geek Networks',
      image: figmaCertificate
    },
    {
      title: 'AWS Academy Cloud Foundations',
      issuer: 'AWS Academy',
      image: awsCertificate
    },
    {
      title: 'Introduction to Deep Learning',
      issuer: 'Infosys Springboard',
      image: deepLearningCertificate
    },
    {
      title: 'Introduction to Natural Language Processing',
      issuer: 'Infosys Springboard',
      image: nlpCertificate
    }
  ];

  const skillCategories: SkillCategory[] = [
    {
      name: 'Languages',
      icon: <Code size={16} />,
      items: [
        { name: 'Java', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg' },
        { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg' },
        { name: 'HTML5', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg' },
        { name: 'CSS3', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg' }
      ]
    },
    {
      name: 'Databases',
      icon: <Database size={16} />,
      items: [
        { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg' },
        { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg' }
      ]
    },
    {
      name: 'Design & Automation',
      icon: <PenTool size={16} />,
      items: [
        { name: 'Figma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg' },
        { name: 'n8n', lucideIcon: <GitBranch size={14} /> },
        { name: 'UI/UX Wireframing', lucideIcon: <Layout size={14} /> },
        { name: 'Prototyping', lucideIcon: <Play size={14} /> }
      ]
    },
    {
      name: 'Tools',
      icon: <Settings size={16} />,
      items: [
        { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg' },
        { name: 'GitHub', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg', invertInDark: true },
        { name: 'VS Code', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg' },
        { name: 'Notion', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/notion/notion-original.svg', invertInDark: true }
      ]
    }
  ];

  return (
    <section id="experience" className={`${styles.experience} section`}>
      <div className={`${styles.container} container`}>
        <div className={styles.sectionHeader}>
          <h2>Experience</h2>
        </div>

        <div className={styles.grid}>
          {/* Left Column: Timeline & Certifications */}
          <div className={styles.leftCol}>
            <div className={styles.subSection}>
              <h3 className={styles.subHeading}>
                <Briefcase size={20} />
                <span>Internships</span>
              </h3>
              
              <div className={styles.timeline}>
                {internships.map((intern, index) => (
                  <div key={index} className={styles.timelineItem}>
                    <div className={styles.timelineHeader}>
                      <span className={`${styles.period} mono`}>
                        <Calendar size={12} style={{ marginRight: '4px' }} />
                        {intern.period}
                      </span>
                      <h4 className={styles.roleTitle}>{intern.role}</h4>
                      <p className={styles.companyName}>{intern.company}</p>
                    </div>
                    <ul className={styles.pointsList}>
                      {intern.points.map((pt, idx) => (
                        <li key={idx} className={styles.pointItem}>
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications Block */}
            <div className={styles.subSection}>
              <h3 className={styles.subHeading}>
                <Award size={20} />
                <span>Certifications</span>
              </h3>
              <div className={styles.certList}>
                {certifications.map((cert, index) => (
                  <div 
                    key={index} 
                    className={styles.certCard}
                    onClick={() => setSelectedCert(cert)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedCert(cert);
                      }
                    }}
                    aria-label={`View ${cert.title} Certificate`}
                  >
                    <h4 className={styles.certTitle}>{cert.title}</h4>
                    <p className={styles.certIssuer}>{cert.issuer}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Categorized Technical Skills */}
          <div className={styles.rightCol}>
            <div className={styles.skillsContainer}>
              <h3 className={styles.subHeading}>
                <Cpu size={20} />
                <span>Technical Stack</span>
              </h3>
              <p className={styles.skillsIntro}>
                A collection of languages, frameworks, design programs, and workflows I work with.
              </p>

              <div className={styles.skillsCategories}>
                {skillCategories.map((category, index) => (
                  <div key={index} className={styles.categoryCard}>
                    <div className={styles.categoryHeader}>
                      <span className={styles.categoryIcon}>{category.icon}</span>
                      <h4 className={styles.categoryName}>{category.name}</h4>
                    </div>
                    <div className={styles.skillTags}>
                      {category.items.map((skill, idx) => (
                        <span key={idx} className={styles.skillTag}>
                          {skill.icon && (
                            <img 
                              src={skill.icon} 
                              alt={`${skill.name} Logo`} 
                              className={`${styles.skillLogo} ${skill.invertInDark ? styles.invertLogo : ''}`} 
                            />
                          )}
                          {skill.lucideIcon && (
                            <span className={styles.skillIcon}>{skill.lucideIcon}</span>
                          )}
                          <span>{skill.name}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Certificate Viewer Modal */}
      {selectedCert && (
        <Modal
          isOpen={!!selectedCert}
          onClose={() => setSelectedCert(null)}
          title={selectedCert.title}
          subtitle={selectedCert.issuer}
        >
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden', borderRadius: '8px', padding: '10px', background: '#fcfdfa' }}>
            <img 
              src={selectedCert.image} 
              alt={`${selectedCert.title} Certificate`} 
              style={{ width: '100%', height: 'auto', maxHeight: '70vh', objectFit: 'contain', borderRadius: '4px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }} 
            />
          </div>
        </Modal>
      )}
    </section>
  );
};
