import { useState } from 'react';
import { ArrowUpRight, Download, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';
import { GitHubIcon, LinkedInIcon } from '../Icons/SocialIcons';
import styles from './Contact.module.css';

const Contact = () => {
  const [imgSrc, setImgSrc] = useState('uzer-cutout-bw.png');
  const [ref, isIntersecting] = useIntersectionObserver();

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
          className={`${styles.contactGrid} reveal ${isIntersecting ? 'revealVisible' : ''}`}
        >
          <div className={styles.typographyCol}>
            <span className="sectionEyebrow">06 / Contact</span>
            <h2 className={styles.heading}>Let&apos;s Build Something Meaningful</h2>

            <p className={styles.supportingText}>
              I&apos;m currently open to internships, trainee positions and entry-level opportunities in software development, artificial intelligence and enterprise applications.
            </p>

            <dl className={styles.detailsList}>
              <div className={styles.detailRow}>
                <dt className={styles.detailLabel}>
                  <Mail size={15} className={styles.detailIcon} aria-hidden="true" />
                  <span>Email</span>
                </dt>
                <dd>
                  <a href={`mailto:${PROFILE.email}`} className={styles.detailLink}>
                    {PROFILE.email}
                  </a>
                </dd>
              </div>

              <div className={styles.detailRow}>
                <dt className={styles.detailLabel}>
                  <MapPin size={15} className={styles.detailIcon} aria-hidden="true" />
                  <span>Location</span>
                </dt>
                <dd className={styles.detailValue}>{PROFILE.location}</dd>
              </div>
            </dl>

            <div className={styles.actionsWrap}>
              <a href={`mailto:${PROFILE.email}`} className="btnPrimary">
                <Mail size={16} aria-hidden="true" />
                <span>Send Email</span>
              </a>

              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="Shaikh_Mohammed_Uzer_Resume.pdf"
                className="btnSecondary"
              >
                <Download size={16} aria-hidden="true" />
                <span>Download Resume</span>
              </a>

              <div className={styles.profileLinks}>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.profileLink}
                  aria-label="LinkedIn Profile"
                >
                  <LinkedInIcon size={16} />
                  <span>LinkedIn</span>
                  <ArrowUpRight size={14} className={styles.linkArrow} aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.profileLink}
                  aria-label="GitHub Profile"
                >
                  <GitHubIcon size={16} />
                  <span>GitHub</span>
                  <ArrowUpRight size={14} className={styles.linkArrow} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div className={styles.portraitCol}>
            <figure className={styles.portraitFigure}>
              <div className={styles.portraitFrame}>
                <img
                  src={imgSrc}
                  alt="Monochrome portrait of Shaikh Mohammed Uzer"
                  className={styles.portraitImg}
                  onError={handleImageError}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className={styles.portraitCaption}>
                {PROFILE.name} · {PROFILE.location}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
