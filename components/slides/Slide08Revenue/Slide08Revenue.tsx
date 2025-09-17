import styles from './Slide08Revenue.module.css';

export default function Slide08Revenue() {
  const revenueStreams = [
    { name: 'Commission sur investissements', percentage: 45, amount: '1.125M€' },
    { name: 'Fees de performance', percentage: 30, amount: '750K€' },
    { name: 'Services d\'accompagnement', percentage: 15, amount: '375K€' },
    { name: 'Licences technologiques', percentage: 10, amount: '250K€' }
  ];

  return (
    <div className={styles.slide}>
      <div className={styles.content}>
        <h1 className={styles.title}>Modèle de revenus</h1>
        
        <div className={styles.revenueOverview}>
          <div className={styles.totalRevenue}>
            <span className={styles.amount}>2,5M€</span>
            <span className={styles.label}>Chiffre d'affaires 2024</span>
          </div>
        </div>
        
        <div className={styles.revenueBreakdown}>
          {revenueStreams.map((stream, index) => (
            <div key={index} className={styles.revenueStream}>
              <div className={styles.streamInfo}>
                <span className={styles.streamName}>{stream.name}</span>
                <span className={styles.streamAmount}>{stream.amount}</span>
              </div>
              <div className={styles.progressBar}>
                <div 
                  className={styles.progress}
                  style={{ width: `${stream.percentage}%` }}
                />
              </div>
              <span className={styles.percentage}>{stream.percentage}%</span>
            </div>
          ))}
        </div>
        
        <div className={styles.projections}>
          <h3>Projections 2025</h3>
          <div className={styles.projectionGrid}>
            <div className={styles.projection}>
              <span className={styles.projectionValue}>4,2M€</span>
              <span className={styles.projectionLabel}>CA projeté</span>
            </div>
            <div className={styles.projection}>
              <span className={styles.projectionValue}>+68%</span>
              <span className={styles.projectionLabel}>Croissance</span>
            </div>
            <div className={styles.projection}>
              <span className={styles.projectionValue}>42%</span>
              <span className={styles.projectionLabel}>Marge EBITDA</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}