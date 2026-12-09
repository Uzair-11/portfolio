import { ArrowUpRight } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../../data/portfolioData';
import { scrollToSection } from '../../utils/scrollToSection';
import { GitHubIcon, LinkedInIcon } from '../Icons/SocialIcons';
import styles from './Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerInner}`}>
        <div className={styles.footerIdentity}>
          <p className={styles.footerName}>{PROFILE.name}</p>
          <p className={styles.footerMeta}>
            &copy; {currentYear} &bull; {PROFILE.role} &bull; {PROFILE.location}
          </p>
        </div>

        <nav aria-label="Footer navigation" className={styles.footerNav}>
          {NAV_LINKS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={styles.footerLink}
              onClick={(e) => scrollToSection(e, item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className={styles.footerSocials}>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialBtn}
            aria-label="GitHub Profile"
          >
            <GitHubIcon size={16} />
            <span>GitHub</span>
            <ArrowUpRight size={13} className={styles.arrow} aria-hidden="true" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialBtn}
            aria-label="LinkedIn Profile"
          >
            <LinkedInIcon size={16} />
            <span>LinkedIn</span>
            <ArrowUpRight size={13} className={styles.arrow} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
