import styles from './Slide04Market.module.css';

export default function Slide04Market() {
  return (
    <div className={styles.slide}>
      <div className={styles.content}>
        <h1 className={styles.title}>Analyse du marché</h1>
        
        <div className={styles.marketData}>
          <div className={styles.marketSize}>
            <h2>Marché du contenu digital en France</h2>
            <div className={styles.marketMetric}>
              <span className={styles.value}>8,2 Md€</span>
              <span className={styles.label}>Taille du marché 2024</span>
            </div>
            <div className={styles.growth}>+15% de croissance annuelle</div>
          </div>
          
          <div className={styles.segments}>
            <div className={styles.segment}>
              <div className={styles.segmentValue}>35%</div>
              <div className={styles.segmentLabel}>Vidéo/Streaming</div>
            </div>
            <div className={styles.segment}>
              <div className={styles.segmentValue}>28%</div>
              <div className={styles.segmentLabel}>Réseaux Sociaux</div>
            </div>
            <div className={styles.segment}>
              <div className={styles.segmentValue}>22%</div>
              <div className={styles.segmentLabel}>Gaming/Esport</div>
            </div>
            <div className={styles.segment}>
              <div className={styles.segmentValue}>15%</div>
              <div className={styles.segmentLabel}>Autres</div>
            </div>
          </div>
        </div>
        
        <div className={styles.opportunity}>
          <h3>Notre opportunité</h3>
          <p>
            Le marché français de l'investissement dans les créateurs de contenu 
            reste largement sous-exploité avec moins de 2% des créateurs ayant 
            accès à du financement professionnel.
          </p>
        </div>
      </div>
    </div>
  );
}