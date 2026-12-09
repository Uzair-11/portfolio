import { NAV_LINKS, PROFILE } from '../../data/portfolioData';
import { scrollToSection } from '../../utils/scrollToSection';
import { GitHubIcon, LinkedInIcon } from '../Icons/SocialIcons';
import styles from './Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerInner}`}>
        <div className={styles.footerLeft}>
          <p className={styles.footerName}>{PROFILE.name}</p>
          <p className={styles.footerMeta}>
            &copy; {currentYear} {PROFILE.name} &bull; {PROFILE.location}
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
            className={styles.iconBtn}
            aria-label="GitHub"
          >
            <GitHubIcon size={17} />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.iconBtn}
            aria-label="LinkedIn"
          >
            <LinkedInIcon size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
