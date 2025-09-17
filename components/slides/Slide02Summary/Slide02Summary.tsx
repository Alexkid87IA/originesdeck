import styles from './Slide02Summary.module.css';

export default function Slide02Summary() {
  const highlights = [
    { metric: '2,5M€', label: 'Chiffre d\'affaires généré' },
    { metric: '3M+', label: 'Abonnés cumulés' },
    { metric: '40%', label: 'Marge EBITDA' },
    { metric: '13', label: 'Programmes Saison 2' }
  ];

  return (
    <div className={styles.slide}>
      <div className={styles.content}>
        <h1 className={styles.title}>Résumé exécutif</h1>
        
        <div className={styles.highlights}>
          {highlights.map((item, index) => (
            <div key={index} className={styles.highlight}>
              <div className={styles.metric}>{item.metric}</div>
              <div className={styles.label}>{item.label}</div>
            </div>
          ))}
        </div>
        
        <div className={styles.proposition}>
          <h2>Proposition d'investissement</h2>
          <p>
            Origines Media révolutionne l'écosystème créatif français en démocratisant 
            l'accès aux opportunités d'investissement dans le contenu digital.
          </p>
        </div>
      </div>
    </div>
  );
}