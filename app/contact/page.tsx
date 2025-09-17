import MainLayout from '@/components/layout/MainLayout/MainLayout';

export default function ContactPage() {
  return (
    <MainLayout>
      <div className="container" style={{ paddingTop: '120px', paddingBottom: '80px' }}>
        <h1 style={{ fontSize: '48px', fontWeight: '700', marginBottom: '32px' }}>
          Nous contacter
        </h1>
        <div style={{ maxWidth: '600px' }}>
          <form style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                Nom complet
              </label>
              <input 
                type="text" 
                style={{ 
                  width: '100%', 
                  padding: '16px', 
                  border: '1px solid var(--gray-200)', 
                  borderRadius: 'var(--border-radius)',
                  fontSize: '16px'
                }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                Email
              </label>
              <input 
                type="email" 
                style={{ 
                  width: '100%', 
                  padding: '16px', 
                  border: '1px solid var(--gray-200)', 
                  borderRadius: 'var(--border-radius)',
                  fontSize: '16px'
                }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>
                Message
              </label>
              <textarea 
                rows={6}
                style={{ 
                  width: '100%', 
                  padding: '16px', 
                  border: '1px solid var(--gray-200)', 
                  borderRadius: 'var(--border-radius)',
                  fontSize: '16px',
                  resize: 'vertical'
                }}
              />
            </div>
            <button 
              type="submit"
              style={{
                padding: '16px 32px',
                backgroundColor: 'var(--accent)',
                color: 'var(--white)',
                border: 'none',
                borderRadius: 'var(--border-radius)',
                fontSize: '16px',
                fontWeight: '500',
                cursor: 'pointer',
                transition: 'var(--transition)'
              }}
            >
              Envoyer le message
            </button>
          </form>
        </div>
      </div>
    </MainLayout>
  );
}