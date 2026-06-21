import React, { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';
import styles from './Navbar.module.css';

export const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Projects', id: 'projects' },
    { label: 'Experience', id: 'experience' },
    { label: 'Achievements', id: 'achievements' },
    { label: 'Contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Update header transparency
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Track active section
      const scrollPosition = window.scrollY + 100; // Offset for navbar height
      
      for (const item of navItems) {
        const element = document.getElementById(item.id);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
            // Optional: Update hash without page jump
            if (window.location.hash !== `#/${item.id}`) {
              window.history.replaceState(null, '', `#/${item.id}`);
            }
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      window.history.pushState(null, '', `#/${id}`);
      setActiveSection(id);
    }
  };

  const triggerResumeDownload = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Karthick_K_N_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={`${styles.container} container`}>
        <a href="#/home" className={styles.logo} onClick={(e) => handleNavClick(e, 'home')}>
          Karthick <span className={styles.lastName}>K N</span>
        </a>

        {/* Desktop Navigation */}
        <nav className={styles.desktopNav}>
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#/${item.id}`}
              className={`${styles.navLink} ${activeSection === item.id ? styles.activeLink : ''}`}
              onClick={(e) => handleNavClick(e, item.id)}
            >
              {item.label}
            </a>
          ))}
          <button 
            className={styles.resumeBtn} 
            onClick={triggerResumeDownload}
            aria-label="Download Resume"
            title="Download/Print Resume"
          >
            <Download size={16} />
            <span>CV</span>
          </button>
        </nav>

        {/* Mobile Nav Button */}
        <div className={styles.mobileActions}>
          <button 
            className={styles.menuToggle} 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`${styles.mobileDrawer} ${isMobileMenuOpen ? styles.mobileDrawerOpen : ''}`}>
        <nav className={styles.mobileNav}>
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#/${item.id}`}
              className={`${styles.mobileNavLink} ${activeSection === item.id ? styles.mobileActiveLink : ''}`}
              onClick={(e) => handleNavClick(e, item.id)}
            >
              {item.label}
            </a>
          ))}
          <button 
            className={styles.mobileResumeBtn} 
            onClick={() => {
              setIsMobileMenuOpen(false);
              triggerResumeDownload();
            }}
          >
            <Download size={16} />
            <span>Download CV</span>
          </button>
        </nav>
      </div>
    </header>
  );
};
