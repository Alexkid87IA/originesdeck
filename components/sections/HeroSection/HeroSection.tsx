import Link from 'next/link';
import Button from '@/components/ui/Button/Button';
import styles from './HeroSection.module.css';

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className="container">
        <div className={styles.content}>
          <h1 className={styles.title}>
            Investissez dans l'avenir du <span className={styles.accent}>contenu digital</span>
          </h1>
          <p className={styles.description}>
            Origines Media révolutionne l'écosystème créatif français avec plus de 3M d'abonnés 
            et 2,5M€ générés. Découvrez nos opportunités d'investissement uniques.
          </p>
          <div className={styles.actions}>
            <Link href="/deck">
              <Button variant="primary" size="large">
                Voir l'Investment Deck
              </Button>
            </Link>
            <Link href="#contact">
              <Button variant="secondary" size="large">
                Nous contacter
              </Button>
            </Link>
          </div>
        </div>
        <div className={styles.visual}>
          <div className={styles.placeholder}>
            [Hero Visual Placeholder]
          </div>
        </div>
      </div>
    </section>
  );
}