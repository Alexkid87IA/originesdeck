import styles from './Slide14Exit.module.css';

export default function Slide14Exit() {
  const exitStrategies = [
    {
      strategy: 'Acquisition stratégique',
      timeline: '2027-2028',
      valuation: '50-80M€',
      acquirers: 'TF1, Canal+, Webedia',
      probability: '60%'
    },
    {
      strategy: 'Introduction en bourse',
      timeline: '2028-2030',
      valuation: '100-150M€',
      acquirers: 'Euronext Growth',
      probability: '25%'
    },
    {
      strategy: 'Management Buy-out',
      timeline: '2027+',
      valuation: '30-50M€',
      acquirers: 'Équipe dirigeante',
      probability: '15%'
    }
  ];

  const comparables = [
    { company: 'Webedia', valuation: '320M€', multiple: '4.2x CA' },
    { company: 'Madmoizelle', valuation: '15M€', multiple: '3.8x CA' },
    { company: 'Konbini', valuation: '50M€', multiple: '5.1x CA' },
    { company: 'Brut', valuation: '25M€', multiple: '3.5x CA' }
  ];

  return (
    <div className={styles.slide}>
      <div className={styles.content}>
        <h1 className={styles.title}>Stratégies de sortie</h1>
        <p className={styles.subtitle}>Opportunités de liquidité à 5-7 ans</p>
        
        <div className={styles.exitOptions}>
          {exitStrategies.map((strategy, index) => (
            <div key={index} className={styles.exitCard}>
              <div className={styles.cardHeader}>
                <h3>{strategy.strategy}</h3>
                <span className={styles.probability}>{strategy.probability}</span>
              </div>
              <div className={styles.cardContent}>
                <div className={styles.detail}>
                  <span className={styles.label}>Timeline :</span>
                  <span className={styles.value}>{strategy.timeline}</span>
                </div>
                <div className={styles.detail}>
                  <span className={styles.label}>Valorisation :</span>
                  <span className={styles.value}>{strategy.valuation}</span>
                </div>
                <div className={styles.detail}>
                  <span className={styles.label}>Acquéreurs potentiels :</span>
                  <span className={styles.value}>{strategy.acquirers}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className={styles.comparables}>
          <h3>Comparables marché</h3>
          <div className={styles.compTable}>
            <div className={styles.compHeader}>
              <span>Entreprise</span>
              <span>Valorisation</span>
              <span>Multiple CA</span>
            </div>
            {comparables.map((comp, index) => (
              <div key={index} className={styles.compRow}>
                <span className={styles.compName}>{comp.company}</span>
                <span className={styles.compValue}>{comp.valuation}</span>
                <span className={styles.compMultiple}>{comp.multiple}</span>
              </div>
            ))}
          </div>
          <div className={styles.average}>
            <strong>Multiple moyen : 4.15x CA</strong>
          </div>
        </div>
        
        <div className={styles.returns}>
          <h3>Retours investisseurs projetés</h3>
          <div className={styles.returnGrid}>
            <div className={styles.returnScenario}>
              <div className={styles.scenarioTitle}>Scénario conservateur</div>
              <div className={styles.scenarioValue}>8-12x</div>
              <div className={styles.scenarioDesc}>Acquisition à 3.5x CA</div>
            </div>
            <div className={styles.returnScenario}>
              <div className={styles.scenarioTitle}>Scénario probable</div>
              <div className={styles.scenarioValue}>15-25x</div>
              <div className={styles.scenarioDesc}>Acquisition à 4.5x CA</div>
            </div>
            <div className={styles.returnScenario}>
              <div className={styles.scenarioTitle}>Scénario optimiste</div>
              <div className={styles.scenarioValue}>30-50x</div>
              <div className={styles.scenarioDesc}>IPO ou acquisition premium</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}