import Card from '@/components/ui/Card/Card';
import Badge from '@/components/ui/Badge/Badge';
import styles from './ProgramsSection.module.css';
import programsData from '@/data/programs.json';

export default function ProgramsSection() {
  return (
    <section className={styles.programs}>
      <div className="container">
        <h2 className={styles.title}>Nos programmes Saison 2</h2>
        <p className={styles.subtitle}>13 programmes innovants pour révolutionner l'écosystème créatif</p>
        
        <div className={styles.grid}>
          {programsData.map((program) => (
            <Card key={program.id} className={styles.programCard}>
              <div className={styles.cardHeader}>
                <h3 className={styles.programTitle}>{program.name}</h3>
                <Badge variant={program.status as any}>{program.status}</Badge>
              </div>
              <p className={styles.programDescription}>{program.description}</p>
              <div className={styles.programMeta}>
                <span>Audience: {program.audience}</span>
                <span>ROI: {program.expectedROI}</span>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}