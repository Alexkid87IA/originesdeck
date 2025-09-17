import styles from './Slide07Programs.module.css';

export default function Slide07Programs() {
  const programs = [
    { name: 'IAMANIA', status: 'Lancé', audience: '450K', roi: '180%' },
    { name: 'L\'Agent Smith', status: 'En cours', audience: '320K', roi: '120%' },
    { name: 'US', status: 'Lancé', audience: '280K', roi: '150%' },
    { name: 'Gaming Central', status: 'Développement', audience: '200K', roi: '100%' },
    { name: 'Tech Review', status: 'Planifié', audience: '150K', roi: '90%' },
    { name: 'Food Stories', status: 'En cours', audience: '180K', roi: '110%' }
  ];

  return (
    <div className={styles.slide}>
      <div className={styles.content}>
        <h1 className={styles.title}>Nos programmes Saison 2</h1>
        <p className={styles.subtitle}>13 programmes diversifiés pour maximiser l'impact</p>
        
        <div className={styles.programsGrid}>
          {programs.map((program, index) => (
            <div key={index} className={styles.programCard}>
              <div className={styles.cardHeader}>
                <h3>{program.name}</h3>
                <span className={`${styles.status} ${styles[program.status.toLowerCase().replace(' ', '')]}`}>
                  {program.status}
                </span>
              </div>
              <div className={styles.stats}>
                <div className={styles.stat}>
                  <span className={styles.statValue}>{program.audience}</span>
                  <span className={styles.statLabel}>Audience</span>
                </div>
                <div className={styles.stat}>
                  <span className={styles.statValue}>{program.roi}</span>
                  <span className={styles.statLabel}>ROI projeté</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className={styles.summary}>
          <div className={styles.summaryItem}>
            <div className={styles.summaryValue}>13</div>
            <div className={styles.summaryLabel}>Programmes totaux</div>
          </div>
          <div className={styles.summaryItem}>
            <div className={styles.summaryValue}>2.1M</div>
            <div className={styles.summaryLabel}>Audience cumulée</div>
          </div>
          <div className={styles.summaryItem}>
            <div className={styles.summaryValue}>125%</div>
            <div className={styles.summaryLabel}>ROI moyen</div>
          </div>
        </div>
      </div>
    </div>
  );
}