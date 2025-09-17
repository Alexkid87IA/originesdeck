import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.content}>
          <div className={styles.section}>
            <h3 className={styles.title}>Origines Media</h3>
            <p className={styles.description}>
              Plateforme d'investissement et création de contenu digital.
            </p>
          </div>
          
          <div className={styles.section}>
            <h4 className={styles.subtitle}>Navigation</h4>
            <div className={styles.links}>
              <Link href="/" className={styles.link}>Accueil</Link>
              <Link href="/deck" className={styles.link}>Investment Deck</Link>
              <Link href="/about" className={styles.link}>À propos</Link>
              <Link href="/contact" className={styles.link}>Contact</Link>
            </div>
          </div>

          <div className={styles.section}>
            <h4 className={styles.subtitle}>Légal</h4>
            <div className={styles.links}>
              <Link href="/legal" className={styles.link}>Mentions légales</Link>
              <Link href="/legal" className={styles.link}>Politique de confidentialité</Link>
            </div>
          </div>
        </div>
        
        <div className={styles.bottom}>
          <p>&copy; 2024 Origines Media. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}