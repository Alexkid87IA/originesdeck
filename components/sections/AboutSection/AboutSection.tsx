import styles from './AboutSection.module.css';
import companyData from '@/data/company.json';

export default function AboutSection() {
  return (
    <section className={styles.about}>
      <div className="container">
        <div className={styles.content}>
          <div className={styles.text}>
            <h2 className={styles.title}>{companyData.vision.title}</h2>
            <p className={styles.description}>{companyData.vision.description}</p>
            <div className={styles.features}>
              {companyData.vision.features.map((feature, index) => (
                <div key={index} className={styles.feature}>
                  <div className={styles.featureIcon}>✓</div>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.visual}>
            <div className={styles.placeholder}>
              [About Visual Placeholder]
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}