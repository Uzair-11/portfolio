import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../../data/portfolioData';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';
import styles from './Education.module.css';

const Education = () => {
  const [ref, isIntersecting] = useIntersectionObserver();

  return (
    <section id="education" className="sectionWrap sectionDivider">
      <div className="container">
        <div className="sectionHeader">
          <div>
            <span className="sectionEyebrow">04 / Academic Background</span>
            <h2 className="sectionTitle">Education</h2>
          </div>
          <p className="sectionLead">
            One continuous integrated IT degree track from foundational undergraduate study through master&apos;s specialization.
          </p>
        </div>

        <ol
          ref={ref}
          className={`${styles.timeline} ${isIntersecting ? styles.timelineVisible : ''}`}
        >
          <li className={styles.timelineItem}>
            <div className={styles.timelineRail} aria-hidden="true">
              <span className={styles.timelineNode} />
              <span className={styles.timelineLine} />
            </div>

            <div className={styles.timelineAside}>
              <span className={styles.statusLabel}>{EDUCATION.status}</span>
              <span className={styles.completionDate}>
                <Calendar size={14} aria-hidden="true" />
                <span>Expected {EDUCATION.expectedCompletion}</span>
              </span>
            </div>

            <div className={styles.timelineContent}>
              <div className={styles.programRow}>
                <GraduationCap size={19} className={styles.programIcon} aria-hidden="true" />
                <h3 className={styles.programTitle}>{EDUCATION.program}</h3>
              </div>
              <p className={styles.stageNote}>{EDUCATION.stageNote}</p>
              <p className={styles.institution}>
                <MapPin size={15} className={styles.institutionIcon} aria-hidden="true" />
                <span>{EDUCATION.institution}</span>
              </p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
};

export default Education;
