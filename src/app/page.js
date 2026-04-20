import { getAttractions } from '../lib/api';
import AttractionsList from './components/AttractionsList';

export default async function HomePage() {
  const attractions = await getAttractions();

  const safeAttractions = Array.isArray(attractions) ? attractions : [];

  return (
    <div>
      <h2>אטרקציות זמינות לתצוגה</h2>

      {safeAttractions.length === 0 ? (
        <p>לא נמצאו אטרקציות</p>
      ) : (
        <AttractionsList attractions={safeAttractions} />
      )}
    </div>
  );
}