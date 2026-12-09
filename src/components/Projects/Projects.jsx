import {
  CheckCircle2,
  ExternalLink,
  Image as ImageIcon,
  Layers,
  ShieldAlert,
} from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';
import { GitHubIcon } from '../Icons/SocialIcons';
import styles from './Projects.module.css';

const MediaPlaceholderBox = ({ title, detail, compact = false }) => (
  <div className={`${styles.placeholderBox} ${compact ? styles.placeholderCompact : ''}`}>
    <div className={styles.placeholderIconWrap} aria-hidden="true">
      <ImageIcon size={22} />
    </div>
    <p className={styles.placeholderTitle}>{title}</p>
    <p className={styles.placeholderDetail}>{detail}</p>
    <span className={styles.placeholderBadge}>Screenshot / Diagram Placeholder</span>
  </div>
);

const ProjectLinks = ({ project }) => (
  <div className={styles.cardLinks}>
    {project.githubUrl && (
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btnSecondary"
      >
        <GitHubIcon size={16} />
        <span>{project.githubLabel || 'GitHub Repository'}</span>
      </a>
    )}
    {project.demoUrl && (
      <a
        href={project.demoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btnPrimary"
      >
        <ExternalLink size={16} aria-hidden="true" />
        <span>Live Demo</span>
      </a>
    )}
  </div>
);

const FeaturedProjectCard = ({ project }) => {
  const [ref, isIntersecting] = useIntersectionObserver({ threshold: 0.08 });

  return (
    <article
      ref={ref}
      className={`${styles.featuredCard} reveal ${isIntersecting ? 'revealVisible' : ''}`}
    >
      <div className={styles.cardHeaderBar}>
        <div className={styles.headerMetaLeft}>
          <span className={styles.flagshipTag}>Flagship Project</span>
          <span className={styles.categoryTag}>{project.category}</span>
        </div>
        <span className={styles.statusTag}>{project.status}</span>
      </div>

      <div className={styles.featuredBody}>
        <div className={styles.featuredTop}>
          <div className={styles.featuredIntroCol}>
            <div className={styles.titleBlock}>
              {project.logo && (
                <div className={styles.logoTile}>
                  <img
                    src={project.logo}
                    alt={`${project.title} logo`}
                    className={styles.logoImage}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              )}
              <div>
                <h3 className={styles.featuredTitle}>{project.title}</h3>
                <p className={styles.leadDescription}>{project.description}</p>
              </div>
            </div>

            <div className={styles.detailBlock}>
              <h4 className={styles.subHeading}>Problem Solved</h4>
              <p className={styles.bodyText}>{project.problem}</p>
            </div>

            <div className={styles.detailBlock}>
              <h4 className={styles.subHeading}>Contributions</h4>
              <p className={styles.bodyText}>{project.contributions}</p>
            </div>

            {project.disclaimer && (
              <div className={styles.prototypeNotice} role="note">
                <ShieldAlert size={18} className={styles.noticeIcon} aria-hidden="true" />
                <p>{project.disclaimer}</p>
              </div>
            )}
          </div>

          <div className={styles.featuredMediaCol}>
            {project.mediaPlaceholders.map((slot) => (
              <MediaPlaceholderBox
                key={slot.title}
                title={slot.title}
                detail={slot.detail}
                compact
              />
            ))}
          </div>
        </div>

        <div className={styles.capabilitiesSection}>
          <h4 className={styles.subHeading}>Key Capabilities</h4>
          <ul className={styles.capabilitiesGrid}>
            {project.capabilities.map((item) => (
              <li key={item} className={styles.capabilityItem}>
                <CheckCircle2 size={16} className={styles.checkIcon} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.cardFooter}>
          <div className={styles.techWrap}>
            <span className={styles.techHeading}>
              <Layers size={15} aria-hidden="true" />
              <span>Tech Stack</span>
            </span>
            <ul className={styles.techList}>
              {project.tech.map((tech) => (
                <li key={tech} className={styles.techPill}>
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
};

const StandardProjectCard = ({ project, index }) => {
  const [ref, isIntersecting] = useIntersectionObserver({ threshold: 0.1 });

  return (
    <article
      ref={ref}
      className={`${styles.projectCard} reveal ${isIntersecting ? 'revealVisible' : ''}`}
    >
      <div className={styles.cardHeaderBar}>
        <div className={styles.headerMetaLeft}>
          <span className={styles.indexTag}>0{index + 2}</span>
          <span className={styles.categoryTag}>{project.category}</span>
        </div>
        <span className={styles.statusTag}>{project.status}</span>
      </div>

      <div className={styles.mediaSlot}>
        <MediaPlaceholderBox
          title={project.mediaPlaceholder.title}
          detail={project.mediaPlaceholder.detail}
        />
      </div>

      <div className={styles.standardBody}>
        <div className={styles.standardMain}>
          <h3 className={styles.cardTitle}>{project.title}</h3>
          <p className={styles.bodyText}>{project.description}</p>

          <div className={styles.detailBlock}>
            <h4 className={styles.subHeading}>Problem Solved</h4>
            <p className={styles.bodyTextMuted}>{project.problem}</p>
          </div>

          <div className={styles.detailBlock}>
            <h4 className={styles.subHeading}>Key Capabilities</h4>
            <ul className={styles.capabilitiesList}>
              {project.capabilities.map((item) => (
                <li key={item} className={styles.capabilityItem}>
                  <CheckCircle2 size={15} className={styles.checkIcon} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.detailBlock}>
            <h4 className={styles.subHeading}>Contributions</h4>
            <p className={styles.bodyTextMuted}>{project.contributions}</p>
          </div>
        </div>

        <div className={styles.standardFooter}>
          <ul className={styles.techList} aria-label={`${project.title} technology stack`}>
            {project.tech.map((tech) => (
              <li key={tech} className={styles.techPill}>
                {tech}
              </li>
            ))}
          </ul>
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
};

const Projects = () => {
  const featuredProject = PROJECTS.find((p) => p.featured);
  const secondaryProjects = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="projects" className="sectionWrap sectionDivider">
      <div className="container">
        <div className="sectionHeader">
          <div>
            <span className="sectionEyebrow">02 / Featured Work</span>
            <h2 className="sectionTitle">Featured Projects</h2>
          </div>
          <p className="sectionLead">
            Selected software engineering, healthcare AI prototype, enterprise ERP, and fleet management projects.
          </p>
        </div>

        {featuredProject && <FeaturedProjectCard project={featuredProject} />}

        <div className={styles.secondaryGrid}>
          {secondaryProjects.map((project, index) => (
            <StandardProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
