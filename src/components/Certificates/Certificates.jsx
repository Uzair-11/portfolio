import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { CERTIFICATION_GROUPS } from '../../data/portfolioData';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';
import styles from './Certificates.module.css';

const CertificateCard = ({ cert, interactive = true }) => (
  <article className={styles.certCard}>
    <div className={styles.certMain}>
      <span className={styles.certIssuerLabel}>{cert.issuerLabel}</span>
      <h4 className={styles.certTitle}>{cert.title}</h4>
    </div>

    <a
      href={cert.url}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={interactive ? 0 : -1}
      className={styles.verifyLink}
    >
      <span>View Certificate</span>
      <ArrowUpRight size={14} className={styles.linkArrow} aria-hidden="true" />
    </a>
  </article>
);

const Certificates = () => {
  const [showAll, setShowAll] = useState(false);
  const [ref, isIntersecting] = useIntersectionObserver();

  const totalCount = CERTIFICATION_GROUPS.reduce(
    (sum, group) => sum + group.items.length,
    0
  );

  return (
    <section id="certifications" className="sectionWrap sectionDivider">
      <div className="container">
        <div className="sectionHeader">
          <div>
            <span className="sectionEyebrow">05 / Verified Credentials</span>
            <h2 className="sectionTitle">Certifications</h2>
          </div>
          <p className="sectionLead">
            {totalCount} verified certificates across generative AI, relational databases, software testing, cybersecurity, and programming.
          </p>
        </div>

        <div
          id="certifications-list"
          ref={ref}
          className={`${styles.groupsWrap} reveal ${isIntersecting ? 'revealVisible' : ''}`}
        >
          {CERTIFICATION_GROUPS.map((group) => {
            const primaryItems = group.items.filter((item) => item.priority);
            const extraItems = group.items.filter((item) => !item.priority);
            const shownCount = showAll ? group.items.length : primaryItems.length;

            return (
              <div key={group.issuer} className={styles.issuerSection}>
                <div className={styles.issuerColumn}>
                  <h3 className={styles.issuerTitle}>{group.issuer}</h3>
                  <span className={styles.issuerCount}>
                    {shownCount} of {group.items.length} shown
                  </span>
                </div>

                <div className={styles.cardsColumn}>
                  <div className={styles.certGrid}>
                    {primaryItems.map((cert) => (
                      <CertificateCard key={cert.title} cert={cert} interactive />
                    ))}
                  </div>

                  {extraItems.length > 0 && (
                    <div
                      className={`${styles.extraWrap} ${showAll ? styles.extraWrapOpen : ''}`}
                      aria-hidden={!showAll}
                    >
                      <div className={styles.extraInner}>
                        <div className={`${styles.certGrid} ${styles.extraGrid}`}>
                          {extraItems.map((cert) => (
                            <CertificateCard
                              key={cert.title}
                              cert={cert}
                              interactive={showAll}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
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
              size={16}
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
