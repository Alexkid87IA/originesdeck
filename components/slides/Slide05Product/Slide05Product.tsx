import styles from './Slide05Product.module.css';

export default function Slide05Product() {
  return (
    <div className={styles.slide}>
      <div className={styles.content}>
        <h1 className={styles.title}>Notre produit</h1>
        
        <div className={styles.productOverview}>
          <div className={styles.mainProduct}>
            <h2>Plateforme d'investissement créatif</h2>
            <p>
              Une solution complète qui connecte créateurs de contenu et investisseurs 
              pour développer ensemble les projets de demain.
            </p>
          </div>
          
          <div className={styles.features}>
            <div className={styles.feature}>
              <div className={styles.featureIcon}>💡</div>
              <h3>Sélection de créateurs</h3>
              <p>Identification et accompagnement des talents émergents</p>
            </div>
            
            <div className={styles.feature}>
              <div className={styles.featureIcon}>📊</div>
              <h3>Analyse de performance</h3>
              <p>Métriques avancées et prédictions de croissance</p>
            </div>
            
            <div className={styles.feature}>
              <div className={styles.featureIcon}>🔗</div>
              <h3>Mise en relation</h3>
              <p>Matching intelligent créateurs-investisseurs</p>
            </div>
            
            <div className={styles.feature}>
              <div className={styles.featureIcon}>⚡</div>
              <h3>Accompagnement 360°</h3>
              <p>Support technique, créatif et business</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}