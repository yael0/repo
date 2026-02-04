'use client';
import { useState } from 'react';
import AttractionCard from './AttractionCard';
import styles from '@/styles/HomePage.module.css';

export default function AttractionsList({ attractions }) {
  const [visibleCount, setVisibleCount] = useState(6);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 6);
  };

  const visibleAttractions = attractions.slice(0, visibleCount);

  return (
    <div>
      <div className={styles.attractionsGrid}>
        {visibleAttractions.map((attraction) => (
          <AttractionCard key={attraction.id} attraction={attraction} />
        ))}
      </div>

      {visibleCount < attractions.length && (
        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <button
            onClick={handleLoadMore}
            style={{
              backgroundColor: '#0070f3',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              padding: '10px 20px',
              cursor: 'pointer',
              fontSize: '1rem',
            }}
          >
            טען עוד
          </button>
        </div>
      )}
    </div>
  );
}
