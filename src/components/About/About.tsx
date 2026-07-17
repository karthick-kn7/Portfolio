import React from 'react';
import { BookOpen, Compass, Heart } from 'lucide-react';
import styles from './About.module.css';

export const About: React.FC = () => {
  const education = [
    {
      degree: 'B.E - Computer Science and Engineering',
      institution: 'Knowledge Institute of Technology',
      period: '2023 - 2027',
      detail: 'CGPA: 8.27 (Upto 5th Semester)'
    },
    {
      degree: 'HSC (High Secondary)',
      institution: 'The Gugai Higher Secondary School',
      period: '2022 - 2023',
      detail: 'Percentage: 86%'
    }
  ];

  const softSkills = [
    'Adaptability & Flexibility',
    'Teamwork & Collaboration',
    'Creative & Initiative'
  ];

  const hobbies = [
    { name: 'Watching Formula 1', icon: '🏎️', type: 'f1' },
    { name: 'Badminton', icon: '🏸', type: 'badminton' },
    { name: 'Dancing', icon: '🕺', type: 'dancing' },
    { name: 'Drawing', icon: '🎨', type: 'drawing' }
  ];

  return (
    <section id="about" className={`${styles.about} section`}>
      <div className={`${styles.container} container`}>
        <div className={styles.sectionHeader}>
          <h2>About me</h2>
        </div>

        <div className={styles.grid}>
          {/* Left Column: Narrative Bio */}
          <div className={styles.leftCol}>
            <p className={styles.lead}>
              Hi, I'm Karthick K N, a Computer Science & Engineering student with a passion for software development, frontend engineering, and user-centric design.
            </p>
            <p>
              I am currently pursuing my Bachelor of Engineering (B.E) in Computer Science (2023 - 2027). Throughout my academic journey, I have developed a strong foundation in core computer science subjects (like Java) and frontend development using HTML, CSS, and JavaScript.
            </p>
            <p>
              My coding journey focuses on building practical tools that improve usability, ranging from UI/UX redesigns of portals to responsive expense trackers and online auction web applications. I love finding creative solutions to daily problems, automating tasks using n8n, and designing with Figma.
            </p>
            <p>
              When I am not coding, you can find me watching Formula 1, playing badminton, dancing, or drawing.
            </p>

            <div className={styles.softSkillsWrapper}>
              <h3 className={styles.subheading}>
                <Compass size={18} />
                <span>Working Philosophy</span>
              </h3>
              <ul className={styles.softSkillsList}>
                {softSkills.map((skill, index) => (
                  <li key={index} className={styles.softSkillItem}>
                    <span className={styles.bullet}></span>
                    <span>{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Cards for Education & Hobbies */}
          <div className={styles.rightCol}>
            {/* Education Box */}
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>
                <BookOpen size={18} />
                <span>Education</span>
              </h3>
              <div className={styles.timeline}>
                {education.map((edu, index) => (
                  <div key={index} className={styles.timelineItem}>
                    <div className={styles.timelineMarker}></div>
                    <div className={styles.timelineContent}>
                      <span className={`${styles.timelinePeriod} mono`}>{edu.period}</span>
                      <h4 className={styles.degreeTitle}>{edu.degree}</h4>
                      <p className={styles.institutionName}>{edu.institution}</p>
                      <p className={styles.educationDetail}>{edu.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Hobbies Box */}
            <div className={styles.card}>
              <h3 className={styles.cardTitle}>
                <Heart size={18} />
                <span>Interests & Hobbies</span>
              </h3>
              <div className={styles.hobbiesGrid}>
                {hobbies.map((hobby, index) => (
                  <div 
                    key={index} 
                    className={`${styles.hobbyCard} ${
                      hobby.type === 'f1' ? styles.f1Card 
                      : hobby.type === 'badminton' ? styles.badmintonCard 
                      : hobby.type === 'dancing' ? styles.dancingCard
                      : styles.drawingCard
                    }`}
                  >
                    <span className={styles.hobbyIcon}>{hobby.icon}</span>
                    <span className={styles.hobbyName}>{hobby.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
