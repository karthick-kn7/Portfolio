import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import hamiltonHelmet from '../../assets/hamilton_helmet.jpg';
import styles from './Hero.module.css';

export const Hero: React.FC = () => {
  const [animateQuote, setAnimateQuote] = React.useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setAnimateQuote(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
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
      window.history.pushState(null, '', `#/${id}`);
    }
  };

  return (
    <section id="home" className={`${styles.hero} section`}>
      <div className={`${styles.container} container`}>
        <div className={styles.introBlock}>
          <h1 className={styles.title}>
            Karthick <span className={styles.highlight}>K N</span>
          </h1>
          <p className={styles.tagline}>
            B.E. Computer Science & Engineering Student & aspiring Software Engineer
          </p>
          <p className={styles.description}>
            I build full-stack web applications, craft clean interactive interfaces, and automate workflows. Looking to utilize my software engineering skills to solve real-world problems.
          </p>
          <div className={styles.actions}>
            <button 
              className={styles.primaryBtn} 
              onClick={() => scrollToSection('projects')}
            >
              <span>Explore Projects</span>
              <ArrowRight size={18} />
            </button>
            <button 
              className={styles.secondaryBtn} 
              onClick={() => scrollToSection('contact')}
            >
              <Mail size={18} />
              <span>Get in Touch</span>
            </button>
          </div>
        </div>

        {/* Right Column: Glassy F1 quote card */}
        <div className={styles.quoteBlock}>
          {/* F1 Card */}
          <div className={`${styles.quoteCard} ${animateQuote ? styles.cardIntro : ''}`}>
            <div className={styles.quoteHeader}>
              <span className={styles.quoteLabel}>Here's My favourite quote</span>
              <div className={styles.f1Track}>
                <span className={`${styles.f1Emoji} ${animateQuote ? styles.driveIntro : ''}`}>🏎️</span>
              </div>
            </div>
            <p className={styles.quoteText}>
              "You just need to be the best version of yourself and do the best you can every day."
            </p>
            <div className={styles.quoteAuthor}>
              <span className={styles.authorLine}></span>
              <span className={styles.authorName}>Lewis Hamilton</span>
              <img src={hamiltonHelmet} alt="Lewis Hamilton Helmet" className={styles.helmetEmoji} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
