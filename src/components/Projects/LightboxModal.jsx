import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import styles from './LightboxModal.module.css';

const LightboxModal = ({
  isOpen,
  projectTitle,
  items,
  activeIndex,
  onChangeIndex,
  onClose,
}) => {
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = prevOverflow;
      if (previousFocusRef.current instanceof HTMLElement) {
        previousFocusRef.current.focus();
      }
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (items.length <= 1) return;
      if (event.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % items.length);
      } else if (event.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, items.length, activeIndex, onChangeIndex, onClose]);

  if (!isOpen || !items.length) return null;

  const activeItem = items[activeIndex] || items[0];
  const hasMultiple = items.length > 1;

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-label={`${projectTitle} full-screen gallery`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.dialog}>
        <header className={styles.dialogHeader}>
          <div className={styles.headerText}>
            <span className={styles.projectBadge}>{projectTitle}</span>
            <h3 className={styles.viewTitle}>{activeItem.label}</h3>
            {hasMultiple && (
              <span className={styles.counter}>
                {activeIndex + 1} / {items.length}
              </span>
            )}
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            className={styles.closeBtn}
            onClick={onClose}
            aria-label="Close full-screen gallery"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        <div className={styles.stage}>
          {hasMultiple && (
            <button
              type="button"
              className={`${styles.navBtn} ${styles.navPrev}`}
              onClick={() => onChangeIndex((activeIndex - 1 + items.length) % items.length)}
              aria-label="Previous screenshot"
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
          )}

          <div key={activeItem.id} className={styles.imageStageInner}>
            <img
              src={activeItem.src}
              alt={activeItem.alt}
              className={styles.fullImage}
            />
          </div>

          {hasMultiple && (
            <button
              type="button"
              className={`${styles.navBtn} ${styles.navNext}`}
              onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
              aria-label="Next screenshot"
            >
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          )}
        </div>

        <footer className={styles.dialogFooter}>
          {activeItem.caption && (
            <p className={styles.caption}>{activeItem.caption}</p>
          )}

          {hasMultiple && (
            <div className={styles.thumbRow} role="tablist" aria-label="Select screenshot">
              {items.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`View ${item.label}`}
                  className={`${styles.thumbBtn} ${idx === activeIndex ? styles.thumbBtnActive : ''}`}
                  onClick={() => onChangeIndex(idx)}
                >
                  <img src={item.src} alt="" className={styles.thumbImg} />
                </button>
              ))}
            </div>
          )}
        </footer>
      </div>
    </div>
  );
};

export default LightboxModal;
