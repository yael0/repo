export const metadata = {
  title: 'אודות האתר',
};

export default function AboutPage() {
  return (
    <div>
      <h2>אודות האתר</h2>
      <p>
        זהו אתר הדגמה המבוסס על Headless WordPress ו־Next.js.
        האתר מציג אטרקציות שמגיעות ממערכת וורדפרס דרך REST API.
      </p>
      <p>
        מטרת הפרויקט היא להפריד בין ממשק הניהול של התוכן (WordPress)
        לבין שכבת התצוגה (Next.js) כדי לאפשר חוויית פיתוח וגמישות גבוהה יותר.
      </p>
    </div>
  );
}
