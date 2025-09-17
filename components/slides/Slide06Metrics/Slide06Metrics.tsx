import styles from './Slide06Metrics.module.css';

export default function Slide06Metrics() {
  const metrics = [
    { value: '2,5M€', label: 'CA généré', growth: '+180%' },
    { value: '3M+', label: 'Abonnés', growth: '+250%' },
    { value: '40%', label: 'Marge EBITDA', growth: '+15%' },
    { value: '85%', label: 'Taux de satisfaction', growth: '+12%' }
  ];

  return (
    <div className={styles.slide}>
      <div className={styles.content}>
        <h1 className={styles.title}>Métriques clés</h1>
        
        <div className={styles.metricsGrid}>
          {metrics.map((metric, index) => (
            <div key={index} className={styles.metricCard}>
              <div className={styles.metricValue}>{metric.value}</div>
              <div className={styles.metricLabel}>{metric.label}</div>
              <div className={styles.metricGrowth}>{metric.growth}</div>
            </div>
          ))}
        </div>
        
        <div className={styles.additionalMetrics}>
          <div className={styles.metricRow}>
            <div className={styles.metricTitle}>Engagement moyen</div>
            <div className={styles.metricBar}>
              <div className={styles.barFill} style={{ width: '78%' }}></div>
            </div>
            <div className={styles.metricPercent}>78%</div>
          </div>
          
          <div className={styles.metricRow}>
            <div className={styles.metricTitle}>Rétention créateurs</div>
            <div className={styles.metricBar}>
              <div className={styles.barFill} style={{ width: '92%' }}></div>
            </div>
            <div className={styles.metricPercent}>92%</div>
          </div>
          
          <div className={styles.metricRow}>
            <div className={styles.metricTitle}>ROI investisseurs</div>
            <div className={styles.metricBar}>
              <div className={styles.barFill} style={{ width: '156%', maxWidth: '100%' }}></div>
            </div>
            <div className={styles.metricPercent}>156%</div>
          </div>
        </div>
      </div>
    </div>
  );
}