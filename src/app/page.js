import { getAttractions } from '../lib/api';
import AttractionsList from './components/AttractionsList';

export default async function HomePage() {
  const attractions = await getAttractions();
  console.log('Total attractions:', attractions.length);


  return (
    <div>
      <h2>אטרקציות זמינות</h2>
      {attractions.length === 0 ? (
        <p>לא נמצאו אטרקציות</p>
      ) : (
        <AttractionsList attractions={attractions} />
      )}
    </div>
  );
}
