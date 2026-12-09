import { useState, useEffect, useMemo } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../../data/portfolioData';
import useActiveSection from '../../hooks/useActiveSection';
import { scrollToSection } from '../../utils/scrollToSection';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const sectionIds = useMemo(() => NAV_LINKS.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleNavClick = (event, id) => {
    setMenuOpen(false);
    scrollToSection(event, id);
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.navContainer}`}>
        <a
          href="#home"
          className={styles.brand}
          onClick={(e) => handleNavClick(e, 'home')}
        >
          <span className={styles.brandMonogram} aria-hidden="true">U</span>
          <span className={styles.brandText}>{PROFILE.name}</span>
        </a>

        <nav className={styles.desktopNav} aria-label="Primary navigation">
          <ul className={styles.navList}>
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(e) => handleNavClick(e, item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            download="Shaikh_Mohammed_Uzer_Resume.pdf"
            className={`btnPrimary ${styles.resumeCta}`}
          >
            <Download size={15} aria-hidden="true" />
            <span>Download Resume</span>
          </a>
        </nav>

        <button
          type="button"
          className={styles.menuButton}
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      <div
        id="mobile-navigation"
        className={`${styles.mobileDrawer} ${menuOpen ? styles.mobileDrawerOpen : ''}`}
        aria-hidden={!menuOpen}
      >
        <div className={styles.mobileDrawerInner}>
          <nav aria-label="Mobile navigation" className={styles.mobileNavBody}>
            <ul className={styles.mobileList}>
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      tabIndex={menuOpen ? 0 : -1}
                      className={`${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ''}`}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={(e) => handleNavClick(e, item.id)}
                    >
                      <span>{item.label}</span>
                      {isActive && <span className={styles.mobileActiveMark} aria-hidden="true" />}
                    </a>
                  </li>
                );
              })}
            </ul>

            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Shaikh_Mohammed_Uzer_Resume.pdf"
              tabIndex={menuOpen ? 0 : -1}
              className={`btnPrimary ${styles.mobileResumeBtn}`}
              onClick={() => setMenuOpen(false)}
            >
              <Download size={16} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
