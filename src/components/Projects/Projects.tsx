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
      subtitle: 'MERN Stack Auction Portal',
      timeline: 'Dec 2025',
      tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
      description: 'An online auction platform featuring secure user authentication, bids logging, and database transaction validations.',
      image: auctionMockup,
      caseStudy: (
        <>
          <p>
            <strong>The Problem:</strong> Web auction systems require strict user validation, preventing unauthorized bids, double bidding, or anonymous bid manipulations on active listing entries.
          </p>
          <p>
            <strong>The Solution:</strong> 
            I built a secure web portal using the <strong>MERN stack</strong>. On the backend, I utilized <strong>Express.js</strong> and <strong>Node.js</strong> to construct a RESTful API. To handle user registration and bid validation safely, I implemented token-based user authentication, ensuring only logged-in and verified users can bid.
          </p>
          <p>
            <strong>Database Design:</strong>
            The application uses <strong>MongoDB</strong> to store user profiles, auction listings, and encrypted bidding records, employing mongoose schema middleware to validate bid amounts against listing reserves before updating database entries.
          </p>
          <ul>
            <li>Implemented secure token-based user authentication using Express.js middleware.</li>
            <li>Designed protected REST routes in Express.js to authorize bids and listing creation.</li>
            <li>Utilized MongoDB transaction sessions to handle concurrent bid writes atomically.</li>
          </ul>
        </>
      )
    },
    {
      id: 'expense-tracker',
      title: 'Expense Tracker Dashboard',
      category: 'web',
      subtitle: 'Full Stack MERN Application',
      timeline: 'Feb 2025',
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
      description: 'A full-stack financial ledger application for tracking income and expense categories built using the MERN stack with Express.js APIs.',
      image: expenseTrackerMockup,
      caseStudy: (
        <>
          <p>
            <strong>The Problem:</strong> Tracking financial transactions requires robust input validation, secure user sessions, clean record management, and safe database storage. Setting up a reliable RESTful API to handle ledger updates concurrently without data leaks is key.
          </p>
          <p>
            <strong>The Implementation:</strong>
            I built a full-stack transaction ledger where users can log, categorize, and track their expenses and savings. The frontend was built using React to provide a clean, tabular, and responsive interface for financial entries.
          </p>
          <p>
            <strong>Backend API Design:</strong>
            I developed a RESTful API using <strong>Express.js</strong> and <strong>Node.js</strong> to handle ledger updates, secure database operations, and category management. The API leverages <strong>Express.js Router</strong> to separate transaction endpoints, implementing schema-based validations and middleware chains to sanitize user inputs before writing to the <strong>MongoDB</strong> database.
          </p>
          <ul>
            <li>Developed structured RESTful endpoints using Express.js routers.</li>
            <li>Implemented Express validation middleware for strict input sanitization and error handling.</li>
            <li>Designed clean, tabular ledger interfaces to filter and browse historical records.</li>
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
