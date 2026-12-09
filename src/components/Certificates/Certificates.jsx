import { useState } from 'react';
import { Award, ChevronDown, ExternalLink } from 'lucide-react';
import { CERTIFICATION_GROUPS } from '../../data/portfolioData';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';
import styles from './Certificates.module.css';

const Certificates = () => {
  const [showAll, setShowAll] = useState(false);
  const [ref, isIntersecting] = useIntersectionObserver({ threshold: 0.08 });

  const totalCount = CERTIFICATION_GROUPS.reduce(
    (sum, group) => sum + group.items.length,
    0
  );

  const visibleGroups = CERTIFICATION_GROUPS.map((group) => ({
    ...group,
    items: showAll ? group.items : group.items.filter((item) => item.priority),
  })).filter((group) => group.items.length > 0);

  return (
    <section id="certifications" className="sectionWrap sectionDivider">
      <div className="container">
        <div className="sectionHeader">
          <div>
            <span className="sectionEyebrow">05 / Verified Credentials</span>
            <h2 className="sectionTitle">Certifications</h2>
          </div>
          <p className="sectionLead">
            {totalCount} verified credentials across AI, relational databases, software testing, cybersecurity, and programming.
          </p>
        </div>

        <div
          id="certifications-list"
          ref={ref}
          className={`${styles.groupsWrap} reveal ${isIntersecting ? 'revealVisible' : ''}`}
        >
          {visibleGroups.map((group) => (
            <div key={group.issuer} className={styles.issuerGroup}>
              <div className={styles.issuerHeader}>
                <h3 className={styles.issuerTitle}>{group.issuer}</h3>
                <span className={styles.issuerCount}>
                  {group.items.length} {group.items.length === 1 ? 'credential' : 'credentials'}
                </span>
              </div>

              <div className={styles.certGrid}>
                {group.items.map((cert) => (
                  <article key={cert.title} className={styles.certCard}>
                    <div className={styles.certTop}>
                      <div className={styles.certMetaRow}>
                        <span className={styles.certIcon} aria-hidden="true">
                          <Award size={16} />
                        </span>
                        <span className={styles.certIssuerLabel}>{cert.issuerLabel}</span>
                      </div>
                      <h4 className={styles.certTitle}>{cert.title}</h4>
                    </div>

                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.verifyLink}
                    >
                      <span>View Certificate</span>
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.toggleRow}>
          <button
            type="button"
            className="btnSecondary"
            aria-expanded={showAll}
            aria-controls="certifications-list"
            onClick={() => setShowAll((prev) => !prev)}
          >
            <span>
              {showAll
                ? 'Show Key Certifications'
                : `View All ${totalCount} Certifications`}
            </span>
            <ChevronDown
              size={17}
              className={`${styles.chevron} ${showAll ? styles.chevronOpen : ''}`}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Certificates;
