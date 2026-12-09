import { useState } from 'react';
import { Download, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';
import { GitHubIcon, LinkedInIcon } from '../Icons/SocialIcons';
import styles from './Contact.module.css';

const Contact = () => {
  const [imgSrc, setImgSrc] = useState('uzer-cutout-bw.png');
  const [ref, isIntersecting] = useIntersectionObserver({ threshold: 0.1 });

  const handleImageError = () => {
    if (imgSrc !== 'uzer-cutout.png') {
      setImgSrc('uzer-cutout.png');
    }
  };

  return (
    <section id="contact" className="sectionWrap sectionDivider">
      <div className="container">
        <div
          ref={ref}
          className={`${styles.contactCard} reveal ${isIntersecting ? 'revealVisible' : ''}`}
        >
          <div className={styles.contactContent}>
            <div>
              <span className="sectionEyebrow">06 / Contact</span>
              <h2 className={styles.heading}>Let&apos;s Build Something Meaningful</h2>
            </div>

            <p className={styles.supportingText}>
              I&apos;m currently open to internships, trainee positions and entry-level opportunities in software development, artificial intelligence and enterprise applications.
            </p>

            <ul className={styles.infoList}>
              <li className={styles.infoItem}>
                <Mail size={18} className={styles.infoIcon} aria-hidden="true" />
                <a href={`mailto:${PROFILE.email}`} className={styles.infoLink}>
                  {PROFILE.email}
                </a>
              </li>
              <li className={styles.infoItem}>
                <MapPin size={18} className={styles.infoIcon} aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </li>
            </ul>

            <div className={styles.actionRow}>
              <a href={`mailto:${PROFILE.email}`} className="btnPrimary">
                <Mail size={17} aria-hidden="true" />
                <span>Email Me</span>
              </a>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Shaikh_Mohammed_Uzer_Resume.pdf"
                className="btnSecondary"
              >
                <Download size={17} aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btnSecondary"
                aria-label="LinkedIn Profile"
              >
                <LinkedInIcon size={17} />
                <span>LinkedIn</span>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btnSecondary"
                aria-label="GitHub Profile"
              >
                <GitHubIcon size={17} />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div className={styles.photoColumn}>
            <div className={styles.photoFrame}>
              <img
                src={imgSrc}
                alt="Monochrome portrait of Shaikh Mohammed Uzer"
                className={styles.photoImg}
                onError={handleImageError}
                loading="lazy"
                decoding="async"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
