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
  const [ref, isIntersecting] = useIntersectionObserver({ threshold: 0.08 });

  return (
    <section id="skills" className="sectionWrap sectionDivider">
      <div className="container">
        <div className="sectionHeader">
          <div>
            <span className="sectionEyebrow">03 / Technical Stack</span>
            <h2 className="sectionTitle">Skills &amp; Tools</h2>
          </div>
          <p className="sectionLead">
            Technologies, frameworks, and tools used across academic and personal projects, alongside active learning areas.
          </p>
        </div>

        <div
          ref={ref}
          className={`${styles.skillsGrid} reveal ${isIntersecting ? 'revealVisible' : ''}`}
        >
          {SKILL_CATEGORIES.map((category) => {
            const IconComponent = ICON_MAP[category.iconName] || Code2;

            return (
              <article
                key={category.id}
                className={`${styles.categoryCard} ${category.isLearning ? styles.learningCard : ''}`}
              >
                <div className={styles.cardHeader}>
                  <span className={styles.iconBox} aria-hidden="true">
                    <IconComponent size={19} />
                  </span>
                  <h3 className={styles.categoryTitle}>{category.title}</h3>
                </div>

                <ul className={styles.skillList}>
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className={`${styles.skillItem} ${category.isLearning ? styles.learningItem : ''}`}
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
