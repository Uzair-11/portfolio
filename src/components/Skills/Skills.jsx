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

  return (
    <section id="skills" className="sectionWrap sectionDivider">
      <div className="container">
        <div className="sectionHeader">
          <div>
            <span className="sectionEyebrow">03 / Technical Capabilities</span>
            <h2 className="sectionTitle">Skills &amp; Tools</h2>
          </div>
          <p className="sectionLead">
            Technologies and tools applied across projects, organized by engineering area alongside active learning tracks.
          </p>
        </div>

        <div
          ref={ref}
          className={`${styles.skillsGrid} reveal ${isIntersecting ? 'revealVisible' : ''}`}
        >
          {SKILL_CATEGORIES.map((category) => {
            const IconComponent = ICON_MAP[category.iconName] || Code2;

            return (
              <div
                key={category.id}
                className={`${styles.categoryBlock} ${category.isLearning ? styles.learningBlock : ''}`}
              >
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
      </div>
    </section>
  );
};

export default Skills;
