import React, { useState } from 'react';
import { Calendar, ZoomIn, X, ExternalLink, Code, Trophy, Award } from 'lucide-react';
import diasCognista from '../../assets/dias_cognista.jpg';
import diasKongu from '../../assets/dias_kongu.jpg';
import diasIdealab from '../../assets/dias_idealab.jpg';
import diasAarvam from '../../assets/dias_aarvam.jpg';
import styles from './Achievements.module.css';

interface Achievement {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  image: string;
  category: string;
  linkedInUrl: string;
}

interface Participation {
  id: string;
  title: string;
  organizer: string;
  date: string;
  role: string;
  description: string;
  icon: 'code' | 'trophy' | 'award';
  image?: string;
  linkedInUrl?: string;
}

export const Achievements: React.FC = () => {
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const [showMore, setShowMore] = useState(false);

  const handleToggle = () => {
    if (showMore) {
      const element = document.getElementById('achievements');
      if (element) {
        const offset = 80;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
      setTimeout(() => {
        setShowMore(false);
      }, 300);
    } else {
      setShowMore(true);
    }
  };

  const achievements: Achievement[] = [
    {
      id: 'dgct-debugging',
      title: 'Dhirajlal Gandhi College of Technology Symposium (Cognista \'24)',
      issuer: 'Dhirajlal Gandhi College of Technology',
      date: 'Apr 2024',
      category: '1st Place Winner',
      description: 'Participated and won first place in the thrilling technical Code Debugging event at the Cognista \'24 Symposium, identifying errors and correcting program logic.',
      image: diasCognista,
      linkedInUrl: 'https://www.linkedin.com/posts/karthick-namasivayam_winner-carrergrowth-dgct-activity-7182619786403536897-SCmY'
    },
    {
      id: 'kiot-robot',
      title: 'KIOT - AICTE IDEA Lab Innovation Challenge',
      issuer: 'Knowledge Institute of Technology',
      date: 'Oct 2024',
      category: '1st Place Winner',
      description: 'Secured first place with our innovative IoT project: a wireless grass-cutting robot powered by NodeMCU, aiming to automate and simplify lawn maintenance.',
      image: diasIdealab,
      linkedInUrl: 'https://www.linkedin.com/posts/karthick-namasivayam_grasscuttingrobot-idealab-innovation-activity-7247588137642704896-ra0U'
    },
    {
      id: 'kongu-coding',
      title: 'Kongu Engineering College Symposium (Nexovate \'25)',
      issuer: 'Kongu Engineering College (CSD Department)',
      date: 'Mar 2025',
      category: '2nd Place Winner',
      description: 'Participated in the Code Clever event at the Nexovate \'25 Symposium and secured second prize in a fast-paced programming and algorithmic puzzle challenge.',
      image: diasKongu,
      linkedInUrl: 'https://www.linkedin.com/posts/karthick-namasivayam_coding-problemsolving-competition-activity-7301796885038542849-wW5R'
    }
  ];

  const participations: Participation[] = [
    {
      id: 'aarvam-2024',
      title: 'AARVAM UI/UX 24-Hour Hackathon & Designathon',
      organizer: 'Cybernaut EdTech',
      date: 'Dec 2025',
      role: 'Team Lead / Designer',
      description: 'Participated in the competitive AARVAM 24-Hour UI/UX Designathon. Collaborated with team members to conduct user research, map user flows, and build high-fidelity interactive prototypes.',
      icon: 'code',
      image: diasAarvam,
      linkedInUrl: 'https://www.linkedin.com/posts/karthick-namasivayam_aarvam-uiux24hourshackathon-designathon-ugcPost-7412804771012833280-Pu3P'
    }
  ];

  return (
    <section id="achievements" className={`${styles.achievements} section`}>
      <div className={`${styles.container} container`}>
        <div className={styles.sectionHeader}>
          <h2>Achievements & Participations</h2>
        </div>

        <div className={styles.grid}>
          {achievements.map((item) => (
            <div key={item.id} className={styles.card}>
              <div className={styles.imageWrapper} onClick={() => setActiveImage(item.image)}>
                <img src={item.image} alt={`${item.title} Presentation`} className={styles.image} />
                <div className={styles.imageOverlay}>
                  <ZoomIn size={20} />
                  <span>Enlarge Photo</span>
                </div>
              </div>
              
              <div className={styles.info}>
                <div className={styles.meta}>
                  <span className={`${styles.category} mono`}>{item.category}</span>
                  <span className={`${styles.date} mono`}>
                    <Calendar size={12} style={{ marginRight: '4px' }} />
                    {item.date}
                  </span>
                </div>
                <h3 className={styles.title}>{item.title}</h3>
                <p className={styles.issuer}>{item.issuer}</p>
                <p className={styles.description}>{item.description}</p>
                
                <div className={styles.cardActions}>
                  <a 
                    href={item.linkedInUrl} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className={styles.linkedInLink}
                    title="View post and prize photos on LinkedIn"
                  >
                    <span>Read LinkedIn Post</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Expandable Participations Section */}
        {showMore && (
          <div className={styles.participationsSection}>
            <h3 className={styles.subHeader}>Hackathons & Competitions</h3>
            <div className={styles.grid}>
              {participations.map((item) => (
                <div key={item.id} className={styles.card}>
                  {item.image ? (
                    <div className={styles.imageWrapper} onClick={() => setActiveImage(item.image || null)}>
                      <img src={item.image} alt={`${item.title} Presentation`} className={styles.image} />
                      <div className={styles.imageOverlay}>
                        <ZoomIn size={20} />
                        <span>Enlarge Photo</span>
                      </div>
                    </div>
                  ) : (
                    <div className={styles.iconWrapper}>
                      {item.icon === 'code' ? (
                        <Code size={40} strokeWidth={1.5} />
                      ) : item.icon === 'trophy' ? (
                        <Trophy size={40} strokeWidth={1.5} />
                      ) : (
                        <Award size={40} strokeWidth={1.5} />
                      )}
                    </div>
                  )}
                  
                  <div className={styles.info}>
                    <div className={styles.meta}>
                      <span className={`${styles.category} mono`}>{item.role}</span>
                      <span className={`${styles.date} mono`}>
                        <Calendar size={12} style={{ marginRight: '4px' }} />
                        {item.date}
                      </span>
                    </div>
                    <h3 className={styles.title}>{item.title}</h3>
                    <p className={styles.issuer}>{item.organizer}</p>
                    <p className={styles.description}>{item.description}</p>
                    
                    {item.linkedInUrl && (
                      <div className={styles.cardActions}>
                        <a 
                          href={item.linkedInUrl} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className={styles.linkedInLink}
                        >
                          <span>Read LinkedIn Post</span>
                          <ExternalLink size={14} />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Toggle Button for More Participations (Moved below content) */}
        <div className={styles.toggleWrapper}>
          <button 
            className={styles.moreBtn} 
            onClick={handleToggle}
            aria-expanded={showMore}
          >
            <span>{showMore ? 'Show Less' : 'More Participations...'}</span>
          </button>
        </div>
      </div>

      {/* Lightbox / Zoom Dialog */}
      {activeImage && (
        <div 
          className={styles.lightbox} 
          onClick={() => setActiveImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged achievement photo"
        >
          <button className={styles.closeBtn} onClick={() => setActiveImage(null)} aria-label="Close image zoom">
            <X size={28} />
          </button>
          <div className={styles.lightboxContent} onClick={(e) => e.stopPropagation()}>
            <img src={activeImage} alt="Enlarged Presentation" className={styles.lightboxImage} />
          </div>
        </div>
      )}
    </section>
  );
};
