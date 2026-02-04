'use client';

import styles from '../attraction/[slug]/page.module.css'; // זה עובד עם CSS Module שלך

export default function DiscountPopup({ open, onClose, html }) {
  if (!open) return null;

  return (
    <div className={styles.popupOverlay}>
      <div className={styles.popupContent}>
        <button
          onClick={onClose}
          className={styles.closeButton}
          aria-label="סגור"
        >
          ✖
        </button>

        <h3>🎉 מבצעים וקופונים</h3>

        <div
          className={styles.popupBody}
          dangerouslySetInnerHTML={{ __html: html }}
        />
      </div>
    </div>
  );
}
