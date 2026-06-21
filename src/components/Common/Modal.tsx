import React, { useEffect, useRef } from 'react';
import { X, ExternalLink } from 'lucide-react';
import styles from './Modal.module.css';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  timeline?: string;
  tech?: string[];
  externalUrl?: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  timeline,
  tech,
  externalUrl,
  children
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  // Close on ESC key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden'; // Prevent background scrolling
      // Focus close button on mount
      setTimeout(() => {
        closeBtnRef.current?.focus();
      }, 50);
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  // Trap focus inside modal
  useEffect(() => {
    const handleFocusTrap = (e: KeyboardEvent) => {
      if (!modalRef.current || e.key !== 'Tab') return;

      const focusableElements = modalRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      
      const firstElement = focusableElements[0] as HTMLElement;
      const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

      if (e.shiftKey) { // Tab Backwards
        if (document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        }
      } else { // Tab Forwards
        if (document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleFocusTrap);
    }
    return () => document.removeEventListener('keydown', handleFocusTrap);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className={styles.overlay} onClick={handleBackdropClick} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className={styles.modal} ref={modalRef}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerText}>
            {timeline && <span className={`${styles.timeline} mono`}>{timeline}</span>}
            <h3 id="modal-title" className={styles.title}>{title}</h3>
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </div>
          <button 
            ref={closeBtnRef} 
            className={styles.closeBtn} 
            onClick={onClose}
            aria-label="Close dialog"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content Body */}
        <div className={styles.body}>
          {tech && tech.length > 0 && (
            <div className={styles.techWrapper}>
              <span className={`${styles.techLabel} mono`}>Technologies:</span>
              <div className={styles.tags}>
                {tech.map((item, index) => (
                  <span key={index} className={styles.tag}>{item}</span>
                ))}
              </div>
            </div>
          )}

          <div className={styles.detailsContent}>
            {children}
          </div>
        </div>

        {/* Footer */}
        {externalUrl && (
          <div className={styles.footer}>
            <a 
              href={externalUrl.startsWith('http') ? externalUrl : `https://${externalUrl}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className={styles.actionBtn}
            >
              <span>Visit Live Project</span>
              <ExternalLink size={16} />
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
