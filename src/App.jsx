import { site } from './content/it/site.js';

// Passo 0: pagina vuota con tema applicato. Le sezioni arrivano nei passi successivi.
export default function App() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: 'var(--page-gutter)',
        textAlign: 'center',
      }}
    >
      <div>
        <h1 style={{ fontSize: 'var(--text-3xl)' }}>{site.ownerName}</h1>
        <p style={{ color: 'var(--color-accent-light)', marginTop: 'var(--space-3)' }}>
          {site.draftNotice}
        </p>
      </div>
    </main>
  );
}
