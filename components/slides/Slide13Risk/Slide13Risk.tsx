import styles from './Slide13Risk.module.css';

export default function Slide13Risk() {
  const risks = [
    {
      category: 'Marché',
      risk: 'Saturation du marché créateurs',
      mitigation: 'Diversification internationale + niches spécialisées',
      probability: 'Moyenne',
      impact: 'Élevé'
    },
    {
      category: 'Concurrence',
      risk: 'Entrée de gros acteurs (Meta, Google)',
      mitigation: 'Focus sur la spécialisation française + relationships',
      probability: 'Élevée',
      impact: 'Très élevé'
    },
    {
      category: 'Technique',
      risk: 'Problèmes de scalabilité plateforme',
      mitigation: 'Architecture cloud native + équipe tech senior',
      probability: 'Faible',
      impact: 'Moyen'
    },
    {
      category: 'Réglementaire',
      risk: 'Nouvelles régulations financement',
      mitigation: 'Veille juridique + compliance proactive',
      probability: 'Moyenne',
      impact: 'Moyen'
    }
  ];

  return (
    <div className={styles.slide}>
      <div className={styles.content}>
        <h1 className={styles.title}>Analyse des risques</h1>
        <p className={styles.subtitle}>Identification et stratégies de mitigation</p>
        
        <div className={styles.risksTable}>
          <div className={styles.tableHeader}>
            <span>Catégorie</span>
            <span>Risque identifié</span>
            <span>Stratégie de mitigation</span>
            <span>Probabilité</span>
            <span>Impact</span>
          </div>
          
          {risks.map((risk, index) => (
            <div key={index} className={styles.tableRow}>
              <span className={styles.category}>{risk.category}</span>
              <span className={styles.riskDesc}>{risk.risk}</span>
              <span className={styles.mitigation}>{risk.mitigation}</span>
              <span className={`${styles.probability} ${styles[risk.probability.toLowerCase()]}`}>
                {risk.probability}
              </span>
              <span className={`${styles.impact} ${styles[risk.impact.toLowerCase().replace(' ', '')]}`}>
                {risk.impact}
              </span>
            </div>
          ))}
        </div>
        
        <div className={styles.riskMatrix}>
          <h3>Matrice de risques</h3>
          <div className={styles.matrix}>
            <div className={styles.matrixAxis}>
              <div className={styles.matrixLabel}>Impact</div>
              <div className={styles.matrixGrid}>
                <div className={`${styles.matrixCell} ${styles.low}`}>
                  <span>Technique</span>
                </div>
                <div className={`${styles.matrixCell} ${styles.medium}`}>
                  <span>Réglementaire</span>
                </div>
                <div className={`${styles.matrixCell} ${styles.high}`}>
                  <span>Marché</span>
                </div>
                <div className={`${styles.matrixCell} ${styles.critical}`}>
                  <span>Concurrence</span>
                </div>
              </div>
              <div className={styles.matrixLabel}>Probabilité →</div>
            </div>
          </div>
        </div>
        
        <div className={styles.contingency}>
          <h3>Plan de contingence</h3>
          <div className={styles.contingencyPlans}>
            <div className={styles.plan}>
              <h4>Scénario pessimiste</h4>
              <p>Réduction des coûts de 30%, focus sur la rentabilité, pivot partiel</p>
            </div>
            <div className={styles.plan}>
              <h4>Scénario optimiste</h4>
              <p>Accélération internationale, acquisitions stratégiques, IPO 2028</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}