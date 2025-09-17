import Card from '@/components/ui/Card/Card';
import Button from '@/components/ui/Button/Button';
import styles from './InvestSection.module.css';
import investmentData from '@/data/investment.json';

export default function InvestSection() {
  return (
    <section className={styles.invest}>
      <div className="container">
        <h2 className={styles.title}>Opportunités d'investissement</h2>
        <p className={styles.subtitle}>Choisissez l'option qui correspond à vos objectifs</p>
        
        <div className={styles.grid}>
          {investmentData.options.map((option) => (
            <Card key={option.id} className={styles.investCard}>
              <div className={styles.cardHeader}>
                <h3 className={styles.optionTitle}>{option.name}</h3>
                <div className={styles.amount}>{option.minimumAmount}</div>
              </div>
              <ul className={styles.benefits}>
                {option.benefits.map((benefit, index) => (
                  <li key={index}>{benefit}</li>
                ))}
              </ul>
              <div className={styles.returns}>
                <strong>ROI attendu: {option.expectedReturn}</strong>
              </div>
              <Button variant="primary" size="medium" className={styles.investBtn}>
                Investir maintenant
              </Button>
            </Card>
          ))}
        </div>
        
        <div className={styles.cta}>
          <h3>Prêt à investir dans l'avenir du contenu ?</h3>
          <p>Contactez notre équipe pour discuter de votre stratégie d'investissement</p>
          <Button variant="secondary" size="large">
            Planifier un appel
          </Button>
        </div>
      </div>
    </section>
  );
}