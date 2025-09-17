import styles from './Slide15CTA.module.css';

export default function Slide15CTA() {
  return (
    <div className={styles.slide}>
      <div className={styles.content}>
        <div className={styles.header}>
          <h1 className={styles.title}>Rejoignez-nous</h1>
          <p className={styles.subtitle}>Investissez dans l'avenir du contenu digital français</p>
        </div>
        
        <div className={styles.opportunity}>
          <div className={styles.opportunityCard}>
            <h2>Opportunité unique</h2>
            <div className={styles.highlights}>
              <div className={styles.highlight}>
                <span className={styles.value}>1M€</span>
                <span className={styles.label}>Levée Seed en cours</span>
              </div>
              <div className={styles.highlight}>
                <span className={styles.value}>8M€</span>
                <span className={styles.label}>Valorisation</span>
              </div>
              <div className={styles.highlight}>
                <span className={styles.value}>15-25x</span>
                <span className={styles.label}>ROI projeté</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className={styles.contact}>
          <h3>Prêt à investir ?</h3>
          <div className={styles.contactInfo}>
            <div className={styles.contactMethod}>
              <div className={styles.methodIcon}>📧</div>
              <div className={styles.methodInfo}>
                <strong>invest@origines-media.fr</strong>
                <span>Pour les investisseurs</span>
              </div>
            </div>
            <div className={styles.contactMethod}>
              <div className={styles.methodIcon}>📱</div>
              <div className={styles.methodInfo}>
                <strong>+33 1 23 45 67 89</strong>
                <span>Alexandre Martin, CEO</span>
              </div>
            </div>
            <div className={styles.contactMethod}>
              <div className={styles.methodIcon}>📅</div>
              <div className={styles.methodInfo}>
                <strong>calendly.com/origines-media</strong>
                <span>Planifier un rendez-vous</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className={styles.footer}>
          <div className={styles.logo}>ORIGINES MEDIA</div>
          <p className={styles.tagline}>L'innovation au service de la création</p>
          <div className={styles.social}>
            <span>LinkedIn | Twitter | Instagram</span>
          </div>
        </div>
        
        <div className={styles.inspirationalQuote}>
          "Le futur appartient à ceux qui investissent dans les créateurs d'aujourd'hui"
        </div>
      </div>
    </div>
  );
}