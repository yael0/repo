'use client';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 2rem',
        backgroundColor: '#0070f3',
        color: 'white',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
      }}
    >
      <h1 style={{ fontSize: '1.3rem', margin: 0 }}>אתר אטרקציות</h1>

      <div style={{ display: 'flex', gap: '1.5rem' }}>
        <Link href="/" style={{ color: 'white', textDecoration: 'none' }}>
          דף הבית
        </Link>
        <Link href="/about" style={{ color: 'white', textDecoration: 'none' }}>
          אודות
        </Link>
      </div>
    </nav>
  );
}
