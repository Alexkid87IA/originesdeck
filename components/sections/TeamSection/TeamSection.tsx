import Card from '@/components/ui/Card/Card';
import styles from './TeamSection.module.css';
import teamData from '@/data/team.json';

export default function TeamSection() {
  return (
    <section className={styles.team}>
      <div className="container">
        <h2 className={styles.title}>Notre équipe</h2>
        <p className={styles.subtitle}>Une équipe d'experts passionnés par l'innovation</p>
        
        <div className={styles.grid}>
          {teamData.map((member) => (
            <Card key={member.id} className={styles.memberCard}>
              <div className={styles.avatar}>
                {member.name.split(' ').map(n => n[0]).join('')}
              </div>
              <h3 className={styles.name}>{member.name}</h3>
              <p className={styles.role}>{member.role}</p>
              <p className={styles.description}>{member.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}