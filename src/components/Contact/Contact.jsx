import { ArrowUpRight, Download, Mail, MapPin } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';
import { GitHubIcon, LinkedInIcon } from '../Icons/SocialIcons';
import styles from './Contact.module.css';

const Contact = () => {
  const [ref, isIntersecting] = useIntersectionObserver();

  return (
    <section id="contact" className="sectionWrap sectionDivider">
      <div className="container">
        <div
          ref={ref}
          className={`${styles.contactGrid} reveal ${isIntersecting ? 'revealVisible' : ''}`}
        >
          <div className={styles.leadCol}>
            <span className="sectionEyebrow">06 / Contact</span>
            <h2 className={styles.heading}>Let&apos;s Connect</h2>
            <p className={styles.supportingText}>
              Available for internships, trainee positions, and entry-level software development roles across full-stack, enterprise systems, and AI integration.
            </p>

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
            </div>
          </div>

          <dl className={styles.detailsCol} aria-label="Contact information and profiles">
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

            <div className={styles.detailRow}>
              <dt className={styles.detailLabel}>
                <span>Profiles</span>
              </dt>
              <dd className={styles.profileLinks}>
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
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
};

export default Contact;
