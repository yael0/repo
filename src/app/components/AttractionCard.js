import Link from 'next/link';
import styles from '@/styles/HomePage.module.css';

export default function AttractionCard({ attraction }) {
  const { title, excerpt, featured_media_url, slug } = attraction;

  console.log('🔹 slug inside AttractionCard:', slug); // לבדיקה

  if (!slug) return (
    <div className={styles.attractionCard}>
      {featured_media_url && <img src={featured_media_url} alt={title.rendered} />}
      <h3>{title.rendered}</h3>
      <div dangerouslySetInnerHTML={{ __html: excerpt.rendered }} />
      <p>❌ אין slug</p>
    </div>
  );

  return (
    <Link href={`/attraction/${slug}`} className={styles.attractionCard}>
      {featured_media_url && <img src={featured_media_url} alt={title.rendered} />}
      <h3>{title.rendered}</h3>
      <div dangerouslySetInnerHTML={{ __html: excerpt.rendered }} />
    </Link>
  );
}
