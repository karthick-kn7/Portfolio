import React, { useState } from 'react';
import { Modal } from '../Common/Modal';
import tnsicMockup from '../../assets/tnsic_mockup.jpg';
import campusGuideMockup from '../../assets/campus_guide_mockup.png';
import auctionMockup from '../../assets/auction_mockup.png';
import expenseTrackerMockup from '../../assets/expense_tracker_mockup.png';
import styles from './Projects.module.css';

interface Project {
  id: string;
  title: string;
  category: 'web' | 'fullstack' | 'design' | 'mobile';
  subtitle: string;
  timeline: string;
  tech: string[];
  externalUrl?: string;
  description: string;
  caseStudy: React.ReactNode;
  image: string;
}

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 'tnsic-redesign',
      title: 'Tamil Nadu Information Commission - Redesign',
      category: 'design',
      subtitle: 'UX Redesign & Interactive Prototype',
      timeline: 'Dec 2025',
      tech: ['Figma'],
      externalUrl: 'bit.ly/TNSIC-redesign',
      description: 'Complete UI/UX redesign of the official commission portal, optimizing sitemap, reading hierarchy, and user accessibility.',
      image: tnsicMockup,
      caseStudy: (
        <>
          <p>
            <strong>The Problem:</strong> The legacy Tamil Nadu Information Commission portal suffered from nested navigation, poor typography contrast, and complete lack of mobile responsiveness, making public records hard to find for ordinary citizens.
          </p>
          <p>
            <strong>The Redesign Process:</strong> 
            First, I conducted user interviews to map critical task paths (e.g., filing a petition, searching decisions). Using <strong>Figma</strong>, I crafted a new, clean design system with accessible type scales and high-contrast styling (meeting WCAG AA targets). 
          </p>
          <p>
            <strong>The Prototype:</strong> 
            I built an interactive high-fidelity prototype in <strong>Figma</strong> showing the streamlined layout, responsive behaviors, and clean search index screens. The project was submitted to a design challenge and advanced as a <strong>finalist-level solution</strong> due to its usability improvements.
          </p>
          <ul>
            <li>Simplified sitemap structure from 5 levels down to 3.</li>
            <li>Designed a fully responsive mobile-first navigation menu system.</li>
            <li>Improved contrast ratio of critical text to exceed 5:1.</li>
          </ul>
        </>
      )
    },
    {
      id: 'smart-campus-guide',
      title: 'Smart Campus Guide',
      category: 'mobile',
      subtitle: 'Mobile Navigation & Information App',
      timeline: 'Apr 2026',
      tech: ['Android Studio', 'Java', 'SQLite'],
      description: 'An Android application built to help students navigate campus facilities, browse schedules, locate classrooms, and access university announcements.',
      image: campusGuideMockup,
      caseStudy: (
        <>
          <p>
            <strong>The Problem:</strong> Freshmen and campus visitors frequently struggle to locate specific academic departments, labs, exam centers, or utility halls in large college campuses, leading to delays and confusion.
          </p>
          <p>
            <strong>The Solution:</strong> 
            I built <strong>Smart Campus Guide</strong>, a lightweight native Android application in <strong>Android Studio</strong> using <strong>Java</strong>. The app provides user-friendly floor maps, directory search listings, and an offline-capable room navigation guide.
          </p>
          <p>
            <strong>Database & Features:</strong>
            The app utilizes an embedded <strong>SQLite database</strong> to query room mappings and faculty schedules instantly without requiring active internet connectivity. A local notifications receiver notifies students of upcoming class slots and urgent announcements.
          </p>
          <ul>
            <li>Created interactive offline campus directory with classroom search indexing.</li>
            <li>Implemented custom SQLite queries for instant, zero-latency room lookup.</li>
            <li>Designed a responsive, tab-based native user interface matching Material Design guides.</li>
          </ul>
        </>
      )
    },
    {
      id: 'auction-system',
      title: 'Online Auction System',
      category: 'fullstack',
      subtitle: 'Web Application',
      timeline: 'Dec 2025',
      tech: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
      description: 'Developed an Online Auction System using HTML, CSS, JavaScript, and MySQL, featuring responsive pages for user registration, login, product listings, and bidding. Implemented form validation, managed data with MySQL, and delivered a simple, user-friendly interface for an improved user experience.',
      image: auctionMockup,
      caseStudy: (
        <>
          <p>
            <strong>The Problem:</strong> Creating a lightweight, responsive online auction platform that coordinates user registration, product listings, and bid management securely without heavy framework overhead.
          </p>
          <p>
            <strong>Frontend Implementation:</strong>
            I built responsive interface pages for user registration, login, product listings, and bidding using <strong>HTML</strong>, <strong>CSS</strong>, and <strong>JavaScript</strong>. Client-side form validations check inputs to guarantee safe and structured user actions.
          </p>
          <p>
            <strong>Relational Data Design:</strong>
            I designed and managed relational database schemas with <strong>MySQL</strong> to log active listings and bidding records securely, optimizing data retrieval processes.
          </p>
          <ul>
            <li>Developed responsive pages for user registration, login, product listings, and bidding.</li>
            <li>Implemented form validation for secure client-side user operations.</li>
            <li>Managed listing data and bidding logs using relational MySQL databases.</li>
            <li>Delivered a simple, user-friendly interface for an improved user experience.</li>
          </ul>
        </>
      )
    },
    {
      id: 'expense-tracker',
      title: 'Expense Tracker',
      category: 'web',
      subtitle: 'Responsive Financial Tracker',
      timeline: 'Feb 2025',
      tech: ['HTML', 'CSS', 'JavaScript', 'MySQL'],
      description: 'Worked as a UI/UX Designer and Frontend Developer to build a Real-Time Expense Tracker using HTML, CSS, JavaScript, and MySQL, achieving 95% UI design accuracy through responsive interfaces, interactive dashboards, intuitive navigation, and efficient transaction management.',
      image: expenseTrackerMockup,
      caseStudy: (
        <>
          <p>
            <strong>The Problem:</strong> Designing and developing a financial ledger that offers high visual precision, intuitive navigation, and real-time transaction updates using vanilla web technologies.
          </p>
          <p>
            <strong>UI/UX Design:</strong>
            As a UI/UX Designer and Frontend Developer, I structured the application layout from scratch, achieving a <strong>95% UI design accuracy</strong> through pixel-perfect styling using <strong>HTML</strong> and <strong>CSS</strong>.
          </p>
          <p>
            <strong>Interactive Frontend:</strong>
            Coded responsive interfaces featuring interactive dashboards and intuitive navigation using <strong>JavaScript</strong> to manage ledger states and ledger entries dynamically.
          </p>
          <ul>
            <li>Worked as a UI/UX Designer and Frontend Developer to design high-fidelity layouts.</li>
            <li>Achieved 95% UI design accuracy using clean HTML and CSS styles.</li>
            <li>Coded responsive interfaces with interactive dashboards and intuitive navigation.</li>
            <li>Integrated efficient client-side transaction management and ledger updates.</li>
          </ul>
        </>
      )
    }
  ];

  return (
    <section id="projects" className={`${styles.projects} section`}>
      <div className={`${styles.container} container`}>
        <div className={styles.sectionHeader}>
          <h2>Projects</h2>
        </div>

        {/* Projects Grid */}
        <div className={styles.grid}>
          {projects.map((project) => (
            <div 
              key={project.id}
              className={styles.card}
              onClick={() => setSelectedProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
              aria-label={`View case study for ${project.title}`}
            >
              {/* Card Background image and Dark Overlay */}
              <div 
                className={styles.cardBg} 
                style={{ backgroundImage: `url(${project.image})` }}
              />
              <div className={styles.cardOverlay} />

              {/* Card Content overlays */}
              <div className={styles.cardContent}>
                <div className={styles.cardHeader}>
                  <span className={`${styles.cardCategory} mono`}>{project.category}</span>
                  <span className={`${styles.cardTimeline} mono`}>{project.timeline}</span>
                </div>
                <h3 className={styles.cardTitle}>{project.title}</h3>
                <p className={styles.cardSubtitle}>{project.subtitle}</p>
                <p className={styles.cardDesc}>{project.description}</p>
                
                <div className={styles.cardFooter}>
                  <div className={styles.tags}>
                    {project.tech.slice(0, 3).map((tag, i) => (
                      <span key={i} className={styles.tag}>{tag}</span>
                    ))}
                    {project.tech.length > 3 && (
                      <span className={styles.tag}>+{project.tech.length - 3}</span>
                    )}
                  </div>
                  <span className={styles.caseStudyLink}>
                    View Case Study &rarr;
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Project Modal details */}
        {selectedProject && (
          <Modal
            isOpen={!!selectedProject}
            onClose={() => setSelectedProject(null)}
            title={selectedProject.title}
            subtitle={selectedProject.subtitle}
            timeline={selectedProject.timeline}
            tech={selectedProject.tech}
            externalUrl={selectedProject.externalUrl}
          >
            {selectedProject.caseStudy}
          </Modal>
        )}
      </div>
    </section>
  );
};
