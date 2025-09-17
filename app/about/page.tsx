import MainLayout from '@/components/layout/MainLayout/MainLayout';

export default function AboutPage() {
  return (
    <MainLayout>
      <div className="container" style={{ paddingTop: '120px', paddingBottom: '80px' }}>
        <h1 style={{ fontSize: '48px', fontWeight: '700', marginBottom: '32px' }}>
          À propos d'Origines Media
        </h1>
        <div style={{ maxWidth: '800px', fontSize: '18px', lineHeight: '1.8' }}>
          <p style={{ marginBottom: '24px' }}>
            Origines Media est une plateforme innovante dédiée à la création de contenu digital 
            et au développement de programmes d'investissement pour les créateurs de contenu.
          </p>
          <p style={{ marginBottom: '24px' }}>
            Notre mission est de démocratiser l'accès aux opportunités d'investissement dans 
            l'économie créative tout en offrant aux créateurs les outils et ressources 
            nécessaires pour développer leur activité.
          </p>
          <p>
            Avec plus de 3M d'abonnés et 2,5M€ générés, nous sommes à la pointe de l'innovation 
            dans l'écosystème média français.
          </p>
        </div>
      </div>
    </MainLayout>
  );
}