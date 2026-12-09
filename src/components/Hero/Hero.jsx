import { useState } from 'react';
import { ArrowRight, Download, GraduationCap, MapPin } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import { scrollToSection } from '../../utils/scrollToSection';
import { GitHubIcon, LinkedInIcon } from '../Icons/SocialIcons';
import styles from './Hero.module.css';

const Hero = () => {
  const [imgSrc, setImgSrc] = useState('uzer-cutout.png');

  const handleImageError = () => {
    if (imgSrc !== 'uzer-cutout-bw.png') {
      setImgSrc('uzer-cutout-bw.png');
    }
  };

  return (
    <section id="home" className={styles.hero}>
      <div className={`container ${styles.heroGrid}`}>
        <div className={styles.heroContent}>
          <div className={styles.availabilityPill}>
            <span className={styles.statusDot} aria-hidden="true" />
            <span>{PROFILE.availability}</span>
          </div>

          <h1 className={styles.name}>{PROFILE.name}</h1>
          <p className={styles.designation}>{PROFILE.role}</p>

          <p className={styles.intro}>{PROFILE.heroIntro}</p>

          <ul className={styles.metaList}>
            <li className={styles.metaItem}>
              <GraduationCap size={17} className={styles.metaIcon} aria-hidden="true" />
              <span>{PROFILE.academicLine}</span>
            </li>
            <li className={styles.metaItem}>
              <MapPin size={17} className={styles.metaIcon} aria-hidden="true" />
              <span>{PROFILE.institution}</span>
            </li>
          </ul>

          <div className={styles.ctaRow}>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Shaikh_Mohammed_Uzer_Resume.pdf"
              className="btnPrimary"
            >
              <Download size={17} aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <a
              href="#projects"
              className="btnSecondary"
              onClick={(e) => scrollToSection(e, 'projects')}
            >
              <span>View Projects</span>
              <ArrowRight size={17} aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="btnSecondary"
              onClick={(e) => scrollToSection(e, 'contact')}
            >
              <span>Contact Me</span>
            </a>
          </div>

          <div className={styles.socialRow}>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="GitHub Profile"
            >
              <GitHubIcon size={18} />
              <span>GitHub</span>
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="LinkedIn Profile"
            >
              <LinkedInIcon size={18} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <div className={styles.portraitColumn}>
          <div className={styles.portraitFrame}>
            <img
              src={imgSrc}
              alt="Portrait of Shaikh Mohammed Uzer"
              className={styles.portraitImg}
              onError={handleImageError}
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
