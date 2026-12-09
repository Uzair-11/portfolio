import {
  BookOpen,
  BrainCircuit,
  Code2,
  Database,
  Layout,
  Server,
  Smartphone,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../../data/portfolioData';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';
import styles from './Skills.module.css';

const ICON_MAP = {
  Code2,
  Layout,
  Server,
  Database,
  BrainCircuit,
  Smartphone,
  Wrench,
  BookOpen,
};

const Skills = () => {
  const [ref, isIntersecting] = useIntersectionObserver();

  const establishedCategories = SKILL_CATEGORIES.filter((c) => !c.isLearning);
  const learningCategories = SKILL_CATEGORIES.filter((c) => c.isLearning);

  return (
    <section id="skills" className="sectionWrap sectionDivider">
      <div className="container">
        <div className="sectionHeader">
          <div>
            <span className="sectionEyebrow">03 / Technical Capabilities</span>
            <h2 className="sectionTitle">Skills &amp; Tools</h2>
          </div>
          <p className="sectionLead">
            Established technologies used in independent projects, kept separate from active learning tracks.
          </p>
        </div>

        <div
          ref={ref}
          className={`reveal ${isIntersecting ? 'revealVisible' : ''}`}
        >
          <div className={styles.skillsGrid}>
            {establishedCategories.map((category) => {
              const IconComponent = ICON_MAP[category.iconName] || Code2;

              return (
                <div key={category.id} className={styles.categoryBlock}>
                  <div className={styles.categoryHead}>
                    <span className={styles.iconMark} aria-hidden="true">
                      <IconComponent size={17} />
                    </span>
                    <h3 className={styles.categoryTitle}>{category.title}</h3>
                  </div>

                  <ul className={styles.skillList}>
                    {category.items.map((skill) => (
                      <li key={skill} className={styles.skillToken}>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {learningCategories.map((category) => {
            const IconComponent = ICON_MAP[category.iconName] || BookOpen;

            return (
              <div key={category.id} className={styles.learningBand}>
                <div className={styles.learningMeta}>
                  <div className={styles.categoryHead}>
                    <span className={styles.iconMark} aria-hidden="true">
                      <IconComponent size={17} />
                    </span>
                    <h3 className={styles.categoryTitle}>{category.title}</h3>
                  </div>
                  <p className={styles.learningNote}>
                    Active study areas kept distinct from established project skills.
                  </p>
                </div>

                <ul className={styles.skillList}>
                  {category.items.map((skill) => (
                    <li key={skill} className={`${styles.skillToken} ${styles.learningToken}`}>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
