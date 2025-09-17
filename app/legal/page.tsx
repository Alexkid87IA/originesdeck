import MainLayout from '@/components/layout/MainLayout/MainLayout';

export default function LegalPage() {
  return (
    <MainLayout>
      <div className="container" style={{ paddingTop: '120px', paddingBottom: '80px' }}>
        <h1 style={{ fontSize: '48px', fontWeight: '700', marginBottom: '32px' }}>
          Mentions légales
        </h1>
        <div style={{ maxWidth: '800px', lineHeight: '1.8' }}>
          <section style={{ marginBottom: '40px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '16px' }}>
              Informations légales
            </h2>
            <p>
              Origines Media SAS<br />
              Capital social : 10 000 €<br />
              SIRET : 123 456 789 00012<br />
              Adresse : 123 rue de la Innovation, 75001 Paris, France
            </p>
          </section>
          
          <section style={{ marginBottom: '40px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '16px' }}>
              Directeur de publication
            </h2>
            <p>
              [Nom du directeur]<br />
              Email : contact@origines-media.fr
            </p>
          </section>

          <section>
            <h2 style={{ fontSize: '24px', fontWeight: '600', marginBottom: '16px' }}>
              Hébergement
            </h2>
            <p>
              Ce site est hébergé par Vercel Inc.<br />
              340 S Lemon Ave #4133, Walnut, CA 91789, USA
            </p>
          </section>
        </div>
      </div>
    </MainLayout>
  );
}