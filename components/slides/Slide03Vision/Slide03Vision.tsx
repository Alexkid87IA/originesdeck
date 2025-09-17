import styles from './Slide03Vision.module.css';

export default function Slide03Vision() {
  return (
    <div className={styles.slide}>
      <div className={styles.content}>
        <h1 className={styles.title}>Notre vision</h1>
        
        <div className={styles.visionContent}>
          <div className={styles.mainVision}>
            <h2>Démocratiser l'investissement créatif</h2>
            <p>
              Nous créons un écosystème où créateurs et investisseurs se rencontrent 
              pour développer ensemble les contenus de demain.
            </p>
          </div>
          
          <div className={styles.pillars}>
            <div className={styles.pillar}>
              <div className={styles.pillarIcon}>🎯</div>
              <h3>Innovation</h3>
              <p>Technologies et formats révolutionnaires</p>
            </div>
            
            <div className={styles.pillar}>
              <div className={styles.pillarIcon}>🤝</div>
              <h3>Communauté</h3>
              <p>Écosystème collaboratif créateurs-investisseurs</p>
            </div>
            
            <div className={styles.pillar}>
              <div className={styles.pillarIcon}>📈</div>
              <h3>Croissance</h3>
              <p>Scaling de l'économie créative française</p>
            </div>
          </div>
        </div>
        
        <div className={styles.inspirational}>
          "L'avenir du contenu se construit aujourd'hui"
        </div>
      </div>
    </div>
  );
}