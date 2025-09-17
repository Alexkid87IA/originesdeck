import styles from './Slide01Cover.module.css';

export default function Slide01Cover() {
  return (
    <div className={styles.slide}>
      <div className={styles.content}>
        <div className={styles.logo}>ORIGINES MEDIA</div>
        <h1 className={styles.title}>Investment Deck</h1>
        <p className={styles.subtitle}>L'avenir du contenu digital français</p>
        <div className={styles.date}>2024</div>
      </div>
    </div>
  );
}