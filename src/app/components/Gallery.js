'use client';

import { useState } from 'react';

export default function Gallery({ featuredImage, images }) {
  const [mainImage, setMainImage] = useState(featuredImage);

  if (!featuredImage && (!images || images.length === 0)) {
    return null;
  }

  return (
    <div style={{ marginTop: '40px' }}>
      <div style={{ marginBottom: '20px' }}>
        <img
          src={mainImage}
          alt="Main"
          style={{
            width: '100%',
            maxHeight: '500px',
            objectFit: 'cover',
            borderRadius: '12px',
          }}
        />
      </div>

      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
        {[featuredImage, ...images].map((img, index) => (
          <img
            key={index}
            src={img}
            onClick={() => setMainImage(img)}
            style={{
              width: '120px',
              height: '90px',
              objectFit: 'cover',
              cursor: 'pointer',
              borderRadius: '8px',
              border:
                img === mainImage ? '3px solid #0070f3' : '1px solid #ccc',
            }}
          />
        ))}
      </div>
    </div>
  );
}
