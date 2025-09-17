import styles from './Slide12Projections.module.css';

export default function Slide12Projections() {
  const projections = [
    { year: '2024', revenue: '2.5M€', users: '3M', creators: '25' },
    { year: '2025', revenue: '4.2M€', users: '8M', creators: '50' },
    { year: '2026', revenue: '8.5M€', users: '15M', creators: '100' },
    { year: '2027', revenue: '15M€', users: '25M', creators: '200' }
  ];

  return (
    <div className={styles.slide}>
      <div className={styles.content}>
        <h1 className={styles.title}>Projections financières</h1>
        <p className={styles.subtitle}>Croissance projetée sur 3 ans</p>
        
        <div className={styles.projectionsTable}>
          <div className={styles.tableHeader}>
            <span>Année</span>
            <span>CA</span>
            <span>Utilisateurs</span>
            <span>Créateurs</span>
          </div>
          
          {projections.map((projection, index) => (
            <div key={index} className={`${styles.tableRow} ${index === 0 ? styles.current : ''}`}>
              <span className={styles.year}>{projection.year}</span>
              <span className={styles.revenue}>{projection.revenue}</span>
              <span className={styles.users}>{projection.users}</span>
              <span className={styles.creators}>{projection.creators}</span>
            </div>
          ))}
        </div>
        
        <div className={styles.keyMetrics}>
          <div className={styles.metric}>
            <div className={styles.metricValue}>68%</div>
            <div className={styles.metricLabel}>Croissance CA annuelle</div>
          </div>
          <div className={styles.metric}>
            <div className={styles.metricValue}>45%</div>
            <div className={styles.metricLabel}>Marge EBITDA 2027</div>
          </div>
          <div className={styles.metric}>
            <div className={styles.metricValue}>25M€</div>
            <div className={styles.metricLabel}>Valorisation 2027</div>
          </div>
        </div>
        
        <div className={styles.assumptions}>
          <h3>Hypothèses clés</h3>
          <div className={styles.assumptionsList}>
            <div className={styles.assumption}>
              <span className={styles.assumptionTitle}>Acquisition utilisateurs :</span>
              <span>150K/mois en moyenne</span>
            </div>
            <div className={styles.assumption}>
              <span className={styles.assumptionTitle}>ARPU :</span>
              <span>Croissance de 15€ à 35€</span>
            </div>
            <div className={styles.assumption}>
              <span className={styles.assumptionTitle}>Churn rate :</span>
              <span>Maintien sous 5%</span>
            </div>
            <div className={styles.assumption}>
              <span className={styles.assumptionTitle}>CAC/LTV :</span>
              <span>Ratio 1:8 maintenu</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}