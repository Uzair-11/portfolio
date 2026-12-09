import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Image as ImageIcon,
  ShieldAlert,
} from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';
import { GitHubIcon } from '../Icons/SocialIcons';
import styles from './Projects.module.css';

const MediaPlaceholderFrame = ({ title, detail }) => (
  <div className={styles.mediaFrame}>
    <div className={styles.mediaZoomInner}>
      <div className={styles.placeholderBox}>
        <span className={styles.placeholderIcon} aria-hidden="true">
          <ImageIcon size={20} />
        </span>
        <p className={styles.placeholderTitle}>{title}</p>
        <p className={styles.placeholderDetail}>{detail}</p>
        <span className={styles.placeholderTag}>Placeholder — Ready for actual capture</span>
      </div>
    </div>
  </div>
);

const MediaImageFrame = ({ src, alt, caption, fit = 'cover' }) => (
  <figure className={styles.mediaFigure}>
    <div className={styles.mediaFrame}>
      <div className={styles.mediaZoomInner}>
        <img
          src={src}
          alt={alt}
          className={`${styles.mediaImage} ${fit === 'contain' ? styles.mediaImageContain : ''}`}
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
    {caption && <figcaption className={styles.mediaCaption}>{caption}</figcaption>}
  </figure>
);

const ProjectMediaGallery = ({ gallery, projectTitle }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeMedia = gallery[activeIdx] || gallery[0];

  if (!activeMedia) return null;

  return (
    <div className={styles.galleryContainer}>
      <div
        className={styles.galleryTabs}
        role="tablist"
        aria-label={`${projectTitle} views`}
      >
        {gallery.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={idx === activeIdx}
            className={`${styles.galleryTab} ${idx === activeIdx ? styles.galleryTabActive : ''}`}
            onClick={() => setActiveIdx(idx)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" aria-label={activeMedia.label}>
        <MediaImageFrame
          src={activeMedia.src}
          alt={activeMedia.alt}
          caption={activeMedia.caption}
          fit={activeMedia.fit}
        />
      </div>

      <div className={styles.thumbnailStrip}>
        {gallery.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIdx(idx)}
            className={`${styles.thumbBtn} ${idx === activeIdx ? styles.thumbBtnActive : ''}`}
            aria-label={`View ${projectTitle} ${item.label}`}
          >
            <img src={item.src} alt="" className={styles.thumbImg} loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  );
};

const ProjectLinks = ({ project }) => (
  <div className={styles.linksRow}>
    {project.githubUrl && (
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={styles.projectLink}
      >
        <GitHubIcon size={16} />
        <span>{project.githubLabel || 'GitHub Repository'}</span>
        <ArrowUpRight size={15} className={styles.linkArrow} aria-hidden="true" />
      </a>
    )}
    {project.demoUrl && (
      <a
        href={project.demoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btnPrimary"
      >
        <span>Live Demo</span>
        <ArrowUpRight size={16} className={styles.linkArrow} aria-hidden="true" />
      </a>
    )}
  </div>
);

const FeaturedVitaLens = ({ project }) => {
  const [ref, isIntersecting] = useIntersectionObserver();

  return (
    <article
      ref={ref}
      className={`${styles.featuredArticle} reveal ${isIntersecting ? 'revealVisible' : ''}`}
    >
      <div className={styles.articleMetaBar}>
        <div className={styles.metaLeft}>
          <span className={styles.projectIndex}>01</span>
          <span className={styles.metaDot} aria-hidden="true">·</span>
          <span className={styles.categoryLabel}>{project.category}</span>
        </div>
        <span className={styles.statusLabel}>{project.status}</span>
      </div>

      <div className={styles.featuredGrid}>
        <div className={styles.featuredInfoCol}>
          <header className={styles.featuredHeader}>
            <div className={styles.titleIdentity}>
              {project.logo && (
                <img
                  src={project.logo}
                  alt={`${project.title} emblem`}
                  className={styles.inlineLogo}
                  loading="lazy"
                  decoding="async"
                />
              )}
              <h3 className={styles.featuredTitle}>{project.title}</h3>
            </div>
            <p className={styles.leadDescription}>{project.description}</p>
          </header>

          <div className={styles.infoBlock}>
            <h4 className={styles.blockLabel}>Problem Solved</h4>
            <p className={styles.bodyText}>{project.problem}</p>
          </div>

          <div className={styles.infoBlock}>
            <h4 className={styles.blockLabel}>Key Capabilities</h4>
            <ul className={styles.capabilitiesGrid}>
              {project.capabilities.map((item) => (
                <li key={item} className={styles.capabilityItem}>
                  <Check size={15} className={styles.checkIcon} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.infoBlock}>
            <h4 className={styles.blockLabel}>Contributions</h4>
            <p className={styles.bodyMuted}>{project.contributions}</p>
          </div>

          {project.disclaimer && (
            <div className={styles.prototypeNotice} role="note">
              <ShieldAlert size={17} className={styles.noticeIcon} aria-hidden="true" />
              <p>{project.disclaimer}</p>
            </div>
          )}

          <footer className={styles.featuredFooter}>
            <ul className={styles.techList} aria-label={`${project.title} technology stack`}>
              {project.tech.map((tech) => (
                <li key={tech} className={styles.techTag}>
                  {tech}
                </li>
              ))}
            </ul>
            <ProjectLinks project={project} />
          </footer>
        </div>

        <div className={styles.featuredMediaCol}>
          {project.mediaGallery && project.mediaGallery.length > 0 && (
            <ProjectMediaGallery
              gallery={project.mediaGallery}
              projectTitle={project.title}
            />
          )}
        </div>
      </div>
    </article>
  );
};

const ProjectColumnCard = ({ project, index }) => {
  const [ref, isIntersecting] = useIntersectionObserver();

  return (
    <article
      ref={ref}
      className={`${styles.projectCard} reveal ${isIntersecting ? 'revealVisible' : ''}`}
    >
      <div className={styles.articleMetaBar}>
        <div className={styles.metaLeft}>
          <span className={styles.projectIndex}>0{index + 2}</span>
          <span className={styles.metaDot} aria-hidden="true">·</span>
          <span className={styles.categoryLabel}>{project.category}</span>
        </div>
        <span className={styles.statusLabel}>{project.status}</span>
      </div>

      <div className={styles.cardMediaWrap}>
        {project.mediaGallery && project.mediaGallery.length > 0 ? (
          <ProjectMediaGallery
            gallery={project.mediaGallery}
            projectTitle={project.title}
          />
        ) : project.media ? (
          <MediaImageFrame
            src={project.media.src}
            alt={project.media.alt}
            caption={project.media.caption}
            fit="contain"
          />
        ) : (
          <MediaPlaceholderFrame
            title={project.mediaPlaceholder.title}
            detail={project.mediaPlaceholder.detail}
          />
        )}
      </div>

      <div className={styles.cardBody}>
        <div className={styles.cardMain}>
          <div>
            <h3 className={styles.cardTitle}>{project.title}</h3>
            <p className={styles.bodyText}>{project.description}</p>
          </div>

          <div className={styles.infoBlock}>
            <h4 className={styles.blockLabel}>Problem Solved</h4>
            <p className={styles.bodyMuted}>{project.problem}</p>
          </div>

          <div className={styles.infoBlock}>
            <h4 className={styles.blockLabel}>Key Capabilities</h4>
            <ul className={styles.capabilitiesList}>
              {project.capabilities.map((item) => (
                <li key={item} className={styles.capabilityItem}>
                  <Check size={15} className={styles.checkIcon} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.infoBlock}>
            <h4 className={styles.blockLabel}>Contributions</h4>
            <p className={styles.bodyMuted}>{project.contributions}</p>
          </div>
        </div>

        <footer className={styles.cardFooter}>
          <ul className={styles.techList} aria-label={`${project.title} technology stack`}>
            {project.tech.map((tech) => (
              <li key={tech} className={styles.techTag}>
                {tech}
              </li>
            ))}
          </ul>
          <ProjectLinks project={project} />
        </footer>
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
            <span className="sectionEyebrow">02 / Selected Work</span>
            <h2 className="sectionTitle">Featured Projects</h2>
          </div>
          <p className="sectionLead">
            Three engineering projects spanning healthcare AI prototyping, enterprise ERP systems, and centralized fleet operations.
          </p>
        </div>

        {featuredProject && <FeaturedVitaLens project={featuredProject} />}

        <div className={styles.secondaryGrid}>
          {secondaryProjects.map((project, index) => (
            <ProjectColumnCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
