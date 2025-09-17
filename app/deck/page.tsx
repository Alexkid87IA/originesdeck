'use client';

import { useState, useEffect } from 'react';
import DeckLayout from '@/components/layout/DeckLayout/DeckLayout';
import Slide01Cover from '@/components/slides/Slide01Cover/Slide01Cover';
import Slide02Summary from '@/components/slides/Slide02Summary/Slide02Summary';
import Slide03Vision from '@/components/slides/Slide03Vision/Slide03Vision';
import Slide04Market from '@/components/slides/Slide04Market/Slide04Market';
import Slide05Product from '@/components/slides/Slide05Product/Slide05Product';
import Slide06Metrics from '@/components/slides/Slide06Metrics/Slide06Metrics';
import Slide07Programs from '@/components/slides/Slide07Programs/Slide07Programs';
import Slide08Revenue from '@/components/slides/Slide08Revenue/Slide08Revenue';
import Slide09Team from '@/components/slides/Slide09Team/Slide09Team';
import Slide10Roadmap from '@/components/slides/Slide10Roadmap/Slide10Roadmap';
import Slide11Investment from '@/components/slides/Slide11Investment/Slide11Investment';
import Slide12Projections from '@/components/slides/Slide12Projections/Slide12Projections';
import Slide13Risk from '@/components/slides/Slide13Risk/Slide13Risk';
import Slide14Exit from '@/components/slides/Slide14Exit/Slide14Exit';
import Slide15CTA from '@/components/slides/Slide15CTA/Slide15CTA';

const slides = [
  Slide01Cover,
  Slide02Summary,
  Slide03Vision,
  Slide04Market,
  Slide05Product,
  Slide06Metrics,
  Slide07Programs,
  Slide08Revenue,
  Slide09Team,
  Slide10Roadmap,
  Slide11Investment,
  Slide12Projections,
  Slide13Risk,
  Slide14Exit,
  Slide15CTA,
];

export default function DeckPage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      switch (event.key) {
        case 'ArrowRight':
        case ' ':
          if (currentSlide < slides.length - 1) {
            setCurrentSlide(prev => prev + 1);
          }
          break;
        case 'ArrowLeft':
          if (currentSlide > 0) {
            setCurrentSlide(prev => prev - 1);
          }
          break;
        case 'f':
        case 'F':
          setIsFullscreen(prev => !prev);
          break;
        case 'Escape':
          setIsFullscreen(false);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  const CurrentSlideComponent = slides[currentSlide];

  return (
    <DeckLayout 
      currentSlide={currentSlide}
      totalSlides={slides.length}
      onSlideChange={setCurrentSlide}
      isFullscreen={isFullscreen}
      onToggleFullscreen={() => setIsFullscreen(prev => !prev)}
    >
      <CurrentSlideComponent />
    </DeckLayout>
  );
}