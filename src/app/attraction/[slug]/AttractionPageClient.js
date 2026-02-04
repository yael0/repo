'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import styles from './page.module.css';

const MapComponent = dynamic(() => import('@/app/components/MapComponent'), { ssr: false });

export default function AttractionPageClient({
  attraction,
  ageNames = [],
  placeNames = [],
  dayNames = [],
  activityNames = [],
  tagNames = [],
  openingHoursSchedule = {},
  prices = {},
  address = '',
  discountPopupItems = [],
}) {
  const [coords, setCoords] = useState(null);
  const [wazeLink, setWazeLink] = useState('');
  const [showDiscountPopup, setShowDiscountPopup] = useState(false);

  if (!attraction) return <p>לא נמצאה האטרקציה המבוקשת.</p>;

  useEffect(() => {
    if (!address) return;

    async function geocode() {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`
        );
        const data = await res.json();
        if (data.length > 0) {
          const lat = parseFloat(data[0].lat);
          const lon = parseFloat(data[0].lon);
          setCoords([lat, lon]);
          setWazeLink(`https://waze.com/ul?ll=${lat},${lon}&navigate=yes`);
        }
      } catch (err) {
        console.error('Geocoding failed:', err);
      }
    }

    geocode();
  }, [address]);

  const renderTags = (names) => (
    <div className={styles['tag-list']}>
      {names.map((name, i) => <span key={i}>{name}</span>)}
    </div>
  );

  return (
    <div className={styles.container}>
      <div className={styles.contentArea}>
        <div className={styles.mainContent}>
          <h1 className={styles.title}>{attraction.title.rendered}</h1>
          <div dangerouslySetInnerHTML={{ __html: attraction.content.rendered }} />
          <div className={styles.meta}>
            {ageNames.length > 0 && <div><strong>גילאים:</strong>{renderTags(ageNames)}</div>}
            {placeNames.length > 0 && <div><strong>מיקום:</strong>{renderTags(placeNames)}</div>}
            {dayNames.length > 0 && <div><strong>ימים:</strong>{renderTags(dayNames)}</div>}
            {activityNames.length > 0 && <div><strong>פעילויות:</strong>{renderTags(activityNames)}</div>}
            {tagNames.length > 0 && <div><strong>תגים:</strong>{renderTags(tagNames)}</div>}
          </div>
        </div>

        <div className={styles.sidebar}>
          {/* שעות פתיחה */}
          {Object.keys(openingHoursSchedule).length > 0 && (
            <div className={styles.sidebarBlock}>
              <h4>🕒 שעות פתיחה</h4>
              <ul>
                {Object.entries(openingHoursSchedule).map(([day, hours], i) => (
                  <li key={i}>{day}: {hours.join(', ')}</li>
                ))}
              </ul>
            </div>
          )}


          {/* מחירים + כפתור מבצעים */}
          {(prices.price || discountPopupItems.length > 0) && (
            <div className={styles.sidebarBlock}>
              <h4>🎟 מחיר ומבצעים</h4>
              
              {/* מחיר */}
              {prices.price && (
                <div className={styles.popupPrice}>
                  <strong>מחיר:</strong> {prices.price}
                </div>
              )}

              {/* כפתור מבצעים */}
              <button
                onClick={() => setShowDiscountPopup(true)}
                className={styles.discountButton}
              >
                🎟 מבצעים וקופונים
              </button>

              {/* הפופאפ עצמו */}
              {showDiscountPopup && (
                <div className={styles.popupOverlay}>
                  <div className={styles.popupContent}>
                    <button
                      onClick={() => setShowDiscountPopup(false)}
                      className={styles.closeButton}
                      aria-label="סגור"
                    >
                      ✖
                    </button>

                    <h3>🎉 מבצעים וקופונים</h3>

                    {/* הערות */}
                    {prices.notes && (
                      <div
                        className={styles.popupBody}
                        dangerouslySetInnerHTML={{ __html: prices.notes }}
                      />
                    )}

                    {/* קופונים */}
                    {discountPopupItems.length > 0 && (
                      <div className={styles.discountItems}>
                        {discountPopupItems.map((item, i) => (
                          <div key={i} className={styles.discountItem}>
                            {item.image && <img src={item.image} alt={item.text || 'קופון'} />}
                            <p>{item.text}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}


          {/* כתובת + מפה */}
          {address && (
            <div className={styles.sidebarBlock}>
              <h4>📍 כתובת</h4>
              <p>{address}</p>
              {wazeLink && <p><a href={wazeLink} target="_blank" rel="noopener noreferrer">🚗 פתיחה ב‑Waze</a></p>}
              {coords && <MapComponent coords={coords} address={address} />}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
