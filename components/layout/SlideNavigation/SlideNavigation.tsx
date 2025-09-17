'use client';

import Link from 'next/link';
import styles from './SlideNavigation.module.css';

interface SlideNavigationProps {
  currentSlide: number;
  totalSlides: number;
  onSlideChange: (slide: number) => void;
  onToggleFullscreen: () => void;
  isFullscreen: boolean;
}

export default function SlideNavigation({ 
  currentSlide, 
  totalSlides, 
  onSlideChange,
  onToggleFullscreen,
  isFullscreen
}: SlideNavigationProps) {
  const handlePrevious = () => {
    if (currentSlide > 0) {
      onSlideChange(currentSlide - 1);
    }
  };

  const handleNext = () => {
    if (currentSlide < totalSlides - 1) {
      onSlideChange(currentSlide + 1);
    }
  };

  const handleExportPDF = () => {
    window.print();
  };

  return (
    <div className={styles.navigation}>
      <div className={styles.left}>
        {!isFullscreen && (
          <Link href="/" className={styles.homeBtn}>
            ← Retour à l'accueil
          </Link>
        )}
      </div>
      
      <div className={styles.center}>
        <button 
          onClick={handlePrevious} 
          disabled={currentSlide === 0}
          className={styles.navBtn}
          aria-label="Slide précédent"
        >
          ←
        </button>
        
        <span className={styles.slideCounter}>
          {currentSlide + 1} / {totalSlides}
        </span>
        
        <button 
          onClick={handleNext} 
          disabled={currentSlide === totalSlides - 1}
          className={styles.navBtn}
          aria-label="Slide suivant"
        >
          →
        </button>
      </div>
      
      <div className={styles.right}>
        <button onClick={handleExportPDF} className={styles.actionBtn}>
          📄 PDF
        </button>
        <button onClick={onToggleFullscreen} className={styles.actionBtn}>
          {isFullscreen ? '🗗' : '⛶'} {isFullscreen ? 'Quitter' : 'Plein écran'}
        </button>
      </div>
    </div>
  );
}