import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Clock,
  Maximize2,
  ShieldAlert,
} from 'lucide-react';
import { PROJECTS } from '../../data/portfolioData';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';
import { GitHubIcon } from '../Icons/SocialIcons';
import LightboxModal from './LightboxModal';
import styles from './Projects.module.css';

const ProjectMediaGallery = ({ gallery = [], brandAsset, projectTitle, onOpenLightbox }) => {
  const [activeIdx, setActiveIdx] = useState(0);

  if (!gallery.length && brandAsset) {
    return (
      <figure className={styles.mediaFigure}>
        <div className={styles.mediaFrame}>
          <div className={styles.brandShowcaseBox}>
            <img
              src={brandAsset.src}
              alt={brandAsset.alt}
              className={styles.brandShowcaseImg}
              loading="lazy"
              decoding="async"
            />
            <span className={styles.pendingCaptureTag}>
              <Clock size={13} aria-hidden="true" />
              <span>Screenshots Pending</span>
            </span>
          </div>
        </div>
        {brandAsset.note && (
          <figcaption className={styles.mediaCaption}>{brandAsset.note}</figcaption>
        )}
      </figure>
    );
  }

  const activeMedia = gallery[activeIdx] || gallery[0];
  if (!activeMedia) return null;

  const hasMultiple = gallery.length > 1;

  return (
    <div className={styles.galleryContainer}>
      {hasMultiple && (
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
      )}

      <figure
        className={styles.mediaFigure}
        role={hasMultiple ? 'tabpanel' : undefined}
        aria-label={hasMultiple ? activeMedia.label : undefined}
      >
        <button
          type="button"
          className={styles.mediaTrigger}
          onClick={() => onOpenLightbox(gallery, projectTitle, activeIdx)}
          aria-label={`Open full-screen view of ${projectTitle} — ${activeMedia.label}`}
        >
          <div className={styles.mediaFrame}>
            <div key={activeMedia.id} className={`${styles.mediaZoomInner} ${styles.imageFadeSwap}`}>
              <img
                src={activeMedia.src}
                alt={activeMedia.alt}
                className={`${styles.mediaImage} ${activeMedia.fit === 'contain' ? styles.mediaImageContain : ''}`}
                loading="lazy"
                decoding="async"
              />
            </div>
            <span className={styles.expandHint} aria-hidden="true">
              <Maximize2 size={14} />
              <span>View full screen</span>
            </span>
          </div>
        </button>
        {activeMedia.caption && (
          <figcaption className={styles.mediaCaption}>{activeMedia.caption}</figcaption>
        )}
      </figure>

      {hasMultiple && (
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
      )}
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
        <span>GitHub Repository</span>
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

const FeaturedVitaLens = ({ project, onOpenLightbox }) => {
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
            <p className={styles.leadDescription}>{project.summary}</p>
          </header>

          <div className={styles.infoBlock}>
            <h4 className={styles.blockLabel}>Key Technical Features</h4>
            <ul className={styles.capabilitiesList}>
              {project.highlights.map((item) => (
                <li key={item} className={styles.capabilityItem}>
                  <Check size={15} className={styles.checkIcon} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.infoBlock}>
            <h4 className={styles.blockLabel}>Development &amp; Implementation</h4>
            <p className={styles.bodyMuted}>{project.implementation}</p>
          </div>

          {project.disclaimer && (
            <div className={styles.prototypeNotice} role="note">
              <ShieldAlert size={16} className={styles.noticeIcon} aria-hidden="true" />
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
          <ProjectMediaGallery
            gallery={project.mediaGallery}
            brandAsset={project.brandAsset}
            projectTitle={project.title}
            onOpenLightbox={onOpenLightbox}
          />
        </div>
      </div>
    </article>
  );
};

const ProjectColumnCard = ({ project, index, onOpenLightbox }) => {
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
        <ProjectMediaGallery
          gallery={project.mediaGallery}
          brandAsset={project.brandAsset}
          projectTitle={project.title}
          onOpenLightbox={onOpenLightbox}
        />
      </div>

      <div className={styles.cardBody}>
        <div className={styles.cardMain}>
          <div>
            <h3 className={styles.cardTitle}>{project.title}</h3>
            <p className={styles.bodyText}>{project.summary}</p>
          </div>

          <div className={styles.infoBlock}>
            <h4 className={styles.blockLabel}>Key Technical Features</h4>
            <ul className={styles.capabilitiesList}>
              {project.highlights.map((item) => (
                <li key={item} className={styles.capabilityItem}>
                  <Check size={15} className={styles.checkIcon} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.infoBlock}>
            <h4 className={styles.blockLabel}>Development &amp; Implementation</h4>
            <p className={styles.bodyMuted}>{project.implementation}</p>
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
  const [lightboxState, setLightboxState] = useState({
    isOpen: false,
    items: [],
    projectTitle: '',
    activeIndex: 0,
  });

  const handleOpenLightbox = (items, projectTitle, activeIndex) => {
    setLightboxState({
      isOpen: true,
      items,
      projectTitle,
      activeIndex,
    });
  };

  const handleCloseLightbox = () => {
    setLightboxState((prev) => ({ ...prev, isOpen: false }));
  };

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
            Three independently developed full-stack projects across healthcare AI, enterprise resource planning, and fleet management.
          </p>
        </div>

        {featuredProject && (
          <FeaturedVitaLens
            project={featuredProject}
            onOpenLightbox={handleOpenLightbox}
          />
        )}

        <div className={styles.secondaryGrid}>
          {secondaryProjects.map((project, index) => (
            <ProjectColumnCard
              key={project.id}
              project={project}
              index={index}
              onOpenLightbox={handleOpenLightbox}
            />
          ))}
        </div>
      </div>

      <LightboxModal
        isOpen={lightboxState.isOpen}
        projectTitle={lightboxState.projectTitle}
        items={lightboxState.items}
        activeIndex={lightboxState.activeIndex}
        onChangeIndex={(nextIndex) =>
          setLightboxState((prev) => ({ ...prev, activeIndex: nextIndex }))
        }
        onClose={handleCloseLightbox}
      />
    </section>
  );
};

export default Projects;
