'use client';

import SlideNavigation from '../SlideNavigation/SlideNavigation';
import styles from './DeckLayout.module.css';

interface DeckLayoutProps {
  children: React.ReactNode;
  currentSlide: number;
  totalSlides: number;
  onSlideChange: (slide: number) => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export default function DeckLayout({ 
  children, 
  currentSlide, 
  totalSlides, 
  onSlideChange,
  isFullscreen,
  onToggleFullscreen
}: DeckLayoutProps) {
  return (
    <div className={`${styles.layout} ${isFullscreen ? styles.fullscreen : ''}`}>
      <div className={styles.slideContainer}>
        {children}
      </div>
      
      <SlideNavigation 
        currentSlide={currentSlide}
        totalSlides={totalSlides}
        onSlideChange={onSlideChange}
        onToggleFullscreen={onToggleFullscreen}
        isFullscreen={isFullscreen}
      />
      
      <div className={styles.progress}>
        <div 
          className={styles.progressBar}
          style={{ width: `${((currentSlide + 1) / totalSlides) * 100}%` }}
        />
      </div>
    </div>
  );
}