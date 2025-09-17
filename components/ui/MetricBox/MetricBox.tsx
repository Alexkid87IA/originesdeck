'use client';

import { useEffect, useState } from 'react';
import styles from './MetricBox.module.css';

interface MetricBoxProps {
  id: string;
  label: string;
  value: string;
  description: string;
  animate?: boolean;
  delay?: number;
}

export default function MetricBox({ 
  label, 
  value, 
  description, 
  animate = false, 
  delay = 0 
}: MetricBoxProps) {
  const [isAnimated, setIsAnimated] = useState(false);

  useEffect(() => {
    if (animate) {
      const timer = setTimeout(() => {
        setIsAnimated(true);
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [animate, delay]);

  return (
    <div className={`${styles.metricBox} ${isAnimated ? styles.animated : ''}`}>
      <div className={styles.value}>{value}</div>
      <div className={styles.label}>{label}</div>
      <div className={styles.description}>{description}</div>
    </div>
  );
}