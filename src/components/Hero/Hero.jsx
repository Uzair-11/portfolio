import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Download, GraduationCap, MapPin } from 'lucide-react';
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
          <div className={`${styles.availabilityRow} ${styles.stagger1}`}>
            <span className={styles.statusIndicator} aria-hidden="true">
              <span className={styles.statusDot} />
            </span>
            <span className={styles.availabilityText}>{PROFILE.availability}</span>
          </div>

          <div className={styles.titleGroup}>
            <h1 className={`${styles.name} ${styles.stagger2}`}>{PROFILE.name}</h1>
            <p className={`${styles.designation} ${styles.stagger2}`}>{PROFILE.role}</p>
          </div>

          <p className={`${styles.intro} ${styles.stagger3}`}>{PROFILE.heroIntro}</p>

          <ul className={`${styles.metaList} ${styles.stagger3}`}>
            <li className={styles.metaItem}>
              <GraduationCap size={16} className={styles.metaIcon} aria-hidden="true" />
              <span>{PROFILE.academicLine}</span>
            </li>
            <li className={styles.metaSeparator} aria-hidden="true">/</li>
            <li className={styles.metaItem}>
              <MapPin size={16} className={styles.metaIcon} aria-hidden="true" />
              <span>{PROFILE.institution}</span>
            </li>
          </ul>

          <div className={`${styles.ctaRow} ${styles.stagger4}`}>
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="Shaikh_Mohammed_Uzer_Resume.pdf"
              className="btnPrimary"
            >
              <Download size={16} aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <a
              href="#projects"
              className="btnSecondary"
              onClick={(e) => scrollToSection(e, 'projects')}
            >
              <span>View Projects</span>
              <ArrowRight size={16} className="btnArrow" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className={styles.textCta}
              onClick={(e) => scrollToSection(e, 'contact')}
            >
              <span>Contact Me</span>
              <ArrowRight size={15} className={styles.inlineArrow} aria-hidden="true" />
            </a>
          </div>

          <div className={`${styles.socialRow} ${styles.stagger4}`}>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="GitHub Profile"
            >
              <GitHubIcon size={16} />
              <span>GitHub</span>
              <ArrowUpRight size={14} className={styles.socialArrow} aria-hidden="true" />
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="LinkedIn Profile"
            >
              <LinkedInIcon size={16} />
              <span>LinkedIn</span>
              <ArrowUpRight size={14} className={styles.socialArrow} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className={`${styles.portraitColumn} ${styles.staggerPortrait}`}>
          <figure className={styles.portraitFigure}>
            <div className={styles.portraitFrame}>
              <img
                src={imgSrc}
                alt="Portrait of Shaikh Mohammed Uzer"
                className={styles.portraitImg}
                onError={handleImageError}
                decoding="async"
              />
            </div>
            <figcaption className={styles.portraitCaption}>
              <span>{PROFILE.location}</span>
              <span>M.Sc. IT · 2027</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default Hero;
