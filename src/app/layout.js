
// src/app/layout.js

import './globals.css' // אם יש לך CSS גלובלי
import Navbar from './components/Navbar';

export const metadata = {
  title: 'Activikids - אטרקציות לילדים בישראל',
  description: 'אתר שמציג אטרקציות בישראל',
};

export default function RootLayout({ children }) {
  return (
    <html lang="he" dir="rtl">
      <body>
        {/* Header עליון שלך */}
        <header style={{ padding: '20px', backgroundColor: '#eee' }}>
          <h1>לוגו / Header</h1>
        </header>

        {/* Navbar עם קישורים */}
        <Navbar />

        {/* התוכן הראשי */}
        <main style={{ padding: '20px' }}>
          {children}
        </main>

        {/* Footer שלך */}
        <footer style={{ padding: '20px', backgroundColor: '#eee' }}>
          <p>Footer כאן</p>
        </footer>
      </body>
    </html>
  );
}