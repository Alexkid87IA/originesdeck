import styles from './Slide10Roadmap.module.css';

export default function Slide10Roadmap() {
  const phases = [
    {
      phase: 'Phase 1',
      period: 'Q1-Q2 2025',
      title: 'Consolidation',
      goals: ['Finaliser les 13 programmes S2', 'Atteindre 5M d\'abonnés', 'Lever 1M€ seed'],
      status: 'current'
    },
    {
      phase: 'Phase 2',
      period: 'Q3-Q4 2025',
      title: 'Expansion',
      goals: ['Lancer la plateforme investisseurs', '20 nouveaux créateurs', '3M€ CA'],
      status: 'planned'
    },
    {
      phase: 'Phase 3',
      period: '2026',
      title: 'International',
      goals: ['Expansion Europe', 'Série A (5M€)', '10M€ CA'],
      status: 'future'
    }
  ];

  return (
    <div className={styles.slide}>
      <div className={styles.content}>
        <h1 className={styles.title}>Roadmap stratégique</h1>
        <p className={styles.subtitle}>Notre plan de développement sur 24 mois</p>
        
        <div className={styles.timeline}>
          {phases.map((phase, index) => (
            <div key={index} className={`${styles.phase} ${styles[phase.status]}`}>
              <div className={styles.phaseHeader}>
                <span className={styles.phaseNumber}>{phase.phase}</span>
                <div className={styles.phaseInfo}>
                  <h3 className={styles.phaseTitle}>{phase.title}</h3>
                  <span className={styles.phasePeriod}>{phase.period}</span>
                </div>
              </div>
              <ul className={styles.goals}>
                {phase.goals.map((goal, goalIndex) => (
                  <li key={goalIndex}>{goal}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className={styles.milestones}>
          <h3>Jalons clés</h3>
          <div className={styles.milestoneGrid}>
            <div className={styles.milestone}>
              <div className={styles.milestoneDate}>Mars 2025</div>
              <div className={styles.milestoneTitle}>Seed Round</div>
            </div>
            <div className={styles.milestone}>
              <div className={styles.milestoneDate}>Sept 2025</div>
              <div className={styles.milestoneTitle}>Plateforme Launch</div>
            </div>
            <div className={styles.milestone}>
              <div className={styles.milestoneDate}>Déc 2025</div>
              <div className={styles.milestoneTitle}>Break-even</div>
            </div>
            <div className={styles.milestone}>
              <div className={styles.milestoneDate}>Juin 2026</div>
              <div className={styles.milestoneTitle}>Série A</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}