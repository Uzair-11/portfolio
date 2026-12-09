import { ABOUT_CONTENT } from '../../data/portfolioData';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';
import styles from './About.module.css';

const About = () => {
  const [ref, isIntersecting] = useIntersectionObserver();

  return (
    <section id="about" className="sectionWrap sectionDivider">
      <div className="container">
        <div className="sectionHeader">
          <div>
            <span className="sectionEyebrow">01 / Profile</span>
            <h2 className="sectionTitle">About Me</h2>
          </div>
          <p className="sectionLead">
            Final-year Integrated M.Sc. IT student focused on full-stack engineering, enterprise applications, and AI integration.
          </p>
        </div>

        <div
          ref={ref}
          className={`${styles.aboutLayout} reveal ${isIntersecting ? 'revealVisible' : ''}`}
        >
          <div className={styles.bioColumn}>
            {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
              <p key={index} className={styles.bioParagraph}>
                {paragraph}
              </p>
            ))}
          </div>

          <dl className={styles.factsGrid} aria-label="Profile overview">
            {ABOUT_CONTENT.highlights.map((item) => (
              <div key={item.label} className={styles.factItem}>
                <dt className={styles.factLabel}>{item.label}</dt>
                <dd className={styles.factValue}>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default About;
