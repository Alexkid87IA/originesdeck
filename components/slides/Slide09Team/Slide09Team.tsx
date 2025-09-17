import styles from './Slide09Team.module.css';

export default function Slide09Team() {
  const teamMembers = [
    {
      name: 'Alexandre Martin',
      role: 'CEO & Fondateur',
      experience: '10 ans dans le digital',
      achievements: 'Ex-Google, 3 exits réussies'
    },
    {
      name: 'Sarah Dubois',
      role: 'CTO',
      experience: '8 ans développement',
      achievements: 'Ex-Meta, Lead technique'
    },
    {
      name: 'Thomas Bernard',
      role: 'Head of Investment',
      experience: '12 ans finance',
      achievements: 'Ex-Goldman Sachs'
    },
    {
      name: 'Marie Leroy',
      role: 'Creative Director',
      experience: '7 ans création',
      achievements: 'Multi-récompensée'
    }
  ];

  return (
    <div className={styles.slide}>
      <div className={styles.content}>
        <h1 className={styles.title}>L'équipe fondatrice</h1>
        <p className={styles.subtitle}>Une expertise unique au service de l'innovation</p>
        
        <div className={styles.teamGrid}>
          {teamMembers.map((member, index) => (
            <div key={index} className={styles.memberCard}>
              <div className={styles.avatar}>
                {member.name.split(' ').map(n => n[0]).join('')}
              </div>
              <h3 className={styles.name}>{member.name}</h3>
              <p className={styles.role}>{member.role}</p>
              <div className={styles.experience}>
                <span>{member.experience}</span>
                <span>{member.achievements}</span>
              </div>
            </div>
          ))}
        </div>
        
        <div className={styles.advisors}>
          <h3>Conseil d'administration</h3>
          <div className={styles.advisorsList}>
            <div className={styles.advisor}>
              <strong>Jean-Claude Voir</strong>
              <span>Ex-CEO TF1, Président du conseil</span>
            </div>
            <div className={styles.advisor}>
              <strong>Isabelle Marchant</strong>
              <span>Partner Accel, Spécialiste media</span>
            </div>
            <div className={styles.advisor}>
              <strong>Pierre Durand</strong>
              <span>Fondateur StreamLabs, Advisor</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}