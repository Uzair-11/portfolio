import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../../data/portfolioData';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';
import styles from './Education.module.css';

const Education = () => {
  const [ref, isIntersecting] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <section id="education" className="sectionWrap sectionDivider">
      <div className="container">
        <div className="sectionHeader">
          <div>
            <span className="sectionEyebrow">04 / Academic Background</span>
            <h2 className="sectionTitle">Education</h2>
          </div>
          <p className="sectionLead">
            Current university degree program and expected graduation timeline.
          </p>
        </div>

        <article
          ref={ref}
          className={`${styles.educationCard} reveal ${isIntersecting ? 'revealVisible' : ''}`}
        >
          <div className={styles.cardMain}>
            <div className={styles.iconWrap} aria-hidden="true">
              <GraduationCap size={24} />
            </div>

            <div className={styles.details}>
              <div className={styles.statusRow}>
                <span className={styles.statusBadge}>{EDUCATION.status}</span>
                <span className={styles.timeline}>
                  <Calendar size={15} aria-hidden="true" />
                  <span>Expected Completion: {EDUCATION.expectedCompletion}</span>
                </span>
              </div>

              <h3 className={styles.programTitle}>{EDUCATION.program}</h3>

              <p className={styles.institution}>
                <MapPin size={16} className={styles.locationIcon} aria-hidden="true" />
                <span>{EDUCATION.institution}</span>
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};

export default Education;
