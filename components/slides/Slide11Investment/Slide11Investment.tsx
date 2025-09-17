import styles from './Slide11Investment.module.css';

export default function Slide11Investment() {
  const rounds = [
    {
      round: 'Pre-Seed',
      status: 'Complété',
      amount: '250K€',
      investors: 'Business Angels',
      date: '2023'
    },
    {
      round: 'Seed',
      status: 'En cours',
      amount: '1M€',
      investors: 'VC + Family Offices',
      date: 'Q1 2025'
    },
    {
      round: 'Série A',
      status: 'Planifié',
      amount: '5M€',
      investors: 'VC Tier 1',
      date: '2026'
    }
  ];

  return (
    <div className={styles.slide}>
      <div className={styles.content}>
        <h1 className={styles.title}>Stratégie d'investissement</h1>
        
        <div className={styles.currentRound}>
          <div className={styles.roundHeader}>
            <h2>Levée Seed - 1M€</h2>
            <span className={styles.status}>En cours</span>
          </div>
          <div className={styles.roundDetails}>
            <div className={styles.detail}>
              <span className={styles.detailLabel}>Valorisation</span>
              <span className={styles.detailValue}>8M€</span>
            </div>
            <div className={styles.detail}>
              <span className={styles.detailLabel}>Utilisation</span>
              <span className={styles.detailValue}>Team + Tech + Marketing</span>
            </div>
            <div className={styles.detail}>
              <span className={styles.detailLabel}>Timeline</span>
              <span className={styles.detailValue}>Q1 2025</span>
            </div>
          </div>
        </div>
        
        <div className={styles.roadmapTable}>
          <h3>Roadmap de financement</h3>
          <div className={styles.table}>
            <div className={styles.tableHeader}>
              <span>Round</span>
              <span>Statut</span>
              <span>Montant</span>
              <span>Investisseurs</span>
              <span>Date</span>
            </div>
            {rounds.map((round, index) => (
              <div key={index} className={styles.tableRow}>
                <span className={styles.roundName}>{round.round}</span>
                <span className={`${styles.roundStatus} ${styles[round.status.toLowerCase().replace(' ', '')]}`}>
                  {round.status}
                </span>
                <span className={styles.amount}>{round.amount}</span>
                <span>{round.investors}</span>
                <span>{round.date}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className={styles.useOfFunds}>
          <h3>Utilisation des fonds (Seed - 1M€)</h3>
          <div className={styles.fundsList}>
            <div className={styles.fundItem}>
              <div className={styles.fundBar}>
                <div className={styles.fundFill} style={{ width: '40%' }}></div>
              </div>
              <span className={styles.fundLabel}>Équipe (400K€)</span>
            </div>
            <div className={styles.fundItem}>
              <div className={styles.fundBar}>
                <div className={styles.fundFill} style={{ width: '30%' }}></div>
              </div>
              <span className={styles.fundLabel}>Technologie (300K€)</span>
            </div>
            <div className={styles.fundItem}>
              <div className={styles.fundBar}>
                <div className={styles.fundFill} style={{ width: '20%' }}></div>
              </div>
              <span className={styles.fundLabel}>Marketing (200K€)</span>
            </div>
            <div className={styles.fundItem}>
              <div className={styles.fundBar}>
                <div className={styles.fundFill} style={{ width: '10%' }}></div>
              </div>
              <span className={styles.fundLabel}>Opérations (100K€)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}