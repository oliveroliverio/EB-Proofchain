import { useState } from 'react';
import { UploadPage } from './pages/UploadPage';
import { AuthenticityPage } from './pages/AuthenticityPage';

function App() {
  const [page, setPage] = useState<'upload' | 'verify'>('upload');

  return (
    <>
      <nav style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'center', gap: '1rem' }}>
        <button
          className="btn"
          style={{ background: page === 'upload' ? 'var(--accent-color)' : 'transparent', border: '1px solid var(--accent-color)' }}
          onClick={() => setPage('upload')}
        >
          Create Proof
        </button>
        <button
          className="btn"
          style={{ background: page === 'verify' ? 'var(--accent-color)' : 'transparent', border: '1px solid var(--accent-color)' }}
          onClick={() => setPage('verify')}
        >
          Check Authenticity
        </button>
      </nav>
      {page === 'upload' ? <UploadPage /> : <AuthenticityPage />}
    </>
  )
}

export default App
