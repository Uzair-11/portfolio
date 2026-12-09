import { ABOUT_CONTENT } from '../../data/portfolioData';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';
import styles from './About.module.css';

const About = () => {
  const [ref, isIntersecting] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section id="about" className="sectionWrap sectionDivider">
      <div className="container">
        <div className="sectionHeader">
          <div>
            <span className="sectionEyebrow">01 / Profile</span>
            <h2 className="sectionTitle">About Me</h2>
          </div>
          <p className="sectionLead">
            Academic background, practical project exposure, and career focus.
          </p>
        </div>

        <div
          ref={ref}
          className={`${styles.aboutGrid} reveal ${isIntersecting ? 'revealVisible' : ''}`}
        >
          <div className={styles.bioCard}>
            {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
              <p key={index} className={styles.bioParagraph}>
                {paragraph}
              </p>
            ))}
          </div>

          <aside className={styles.summaryCard} aria-label="Profile overview">
            <h3 className={styles.summaryTitle}>Snapshot</h3>
            <dl className={styles.summaryList}>
              {ABOUT_CONTENT.highlights.map((item) => (
                <div key={item.label} className={styles.summaryRow}>
                  <dt className={styles.summaryLabel}>{item.label}</dt>
                  <dd className={styles.summaryValue}>{item.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default About;
