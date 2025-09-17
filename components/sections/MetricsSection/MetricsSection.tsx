'use client';

import { useEffect, useState } from 'react';
import MetricBox from '@/components/ui/MetricBox/MetricBox';
import styles from './MetricsSection.module.css';
import metricsData from '@/data/metrics.json';

export default function MetricsSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    const element = document.getElementById('metrics-section');
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="metrics-section" className={styles.metrics}>
      <div className="container">
        <h2 className={styles.title}>Nos performances en chiffres</h2>
        <div className={styles.grid}>
          {metricsData.map((metric, index) => (
            <MetricBox 
              key={metric.id}
              {...metric}
              animate={isVisible}
              delay={index * 100}
            />
          ))}
        </div>
      </div>
    </section>
  );
}