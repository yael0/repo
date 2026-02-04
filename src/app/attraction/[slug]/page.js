'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getTaxonomyNames } from '../../../lib/api';

import AttractionPageClient from './AttractionPageClient';
import Gallery from '@/app/components/Gallery';

export default function Page() {
  const { slug } = useParams();

  const [attraction, setAttraction] = useState(null);
  const [featuredImage, setFeaturedImage] = useState(null);
  const [galleryImages, setGalleryImages] = useState([]);

  const [ageNames, setAgeNames] = useState([]);
  const [placeNames, setPlaceNames] = useState([]);
  const [dayNames, setDayNames] = useState([]);
  const [activityNames, setActivityNames] = useState([]);
  const [tagNames, setTagNames] = useState([]);

  const [openingHoursSchedule, setOpeningHoursSchedule] = useState({});
  const [prices, setPrices] = useState({ price: '', notes: '' });
  const [discountPopupItems, setDiscountPopupItems] = useState([]);
  const [address, setAddress] = useState('');

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;

    async function fetchData() {
      try {
        const res = await fetch(
          `https://activikids.co.il/wp-json/wp/v2/attraction?slug=${slug}&_embed`,
          { cache: 'no-store' }
        );
        const data = await res.json();
        console.log('Fetched data:', data);

        // אם זה מערך עם אובייקט אחד
        const att = Array.isArray(data) ? data[0] : data;

        if (!att) {
          setLoading(false);
          return;
        }
      console.log('Fetched attraction object:', att);

        setAttraction(att);

        // תמונה ראשית
        const featured = att._embedded?.['wp:featuredmedia']?.[0]?.source_url || null;
        setFeaturedImage(featured);

        // גלריה
        try {
          const galleryRes = await fetch(
            `https://activikids.co.il/wp-json/wp/v2/media?parent=${att.id}`,
            { cache: 'no-store' }
          );
          const galleryData = await galleryRes.json();
          setGalleryImages(galleryData.map(img => img.source_url));
        } catch (err) {
          console.error('Error loading gallery:', err);
        }

        // Taxonomies
        setAgeNames(await getTaxonomyNames('age', att.age));
        setPlaceNames(await getTaxonomyNames('place', att.place));
        setDayNames(await getTaxonomyNames('day', att.day));
        setActivityNames(await getTaxonomyNames('activity', att.activity));
        setTagNames(await getTaxonomyNames('attraction_tag', att.attraction_tag));

        // Opening hours
        setOpeningHoursSchedule(att.opening_hours || {});

        // Prices + notes
        setPrices({
          price: att.meta?._attraction_price || '',
          notes: att.meta?._attraction_notes || ''
        });

        // קופונים
        setDiscountPopupItems(att.discount_popup_items || []);

        // כתובת מלאה
        setAddress(att.full_address || '');

        setLoading(false);
      } catch (err) {
        console.error('Error fetching attraction:', err);
        setLoading(false);
      }
    }

    fetchData();
  }, [slug]);

  if (loading) return <p>טוען...</p>;
  if (!attraction) return <p>לא נמצאה האטרקציה המבוקשת.</p>;

  return (
    <>
      <Gallery featuredImage={featuredImage} images={galleryImages} />
      <AttractionPageClient
        attraction={attraction}
        ageNames={ageNames}
        placeNames={placeNames}
        dayNames={dayNames}
        activityNames={activityNames}
        tagNames={tagNames}
        openingHoursSchedule={openingHoursSchedule}
        prices={prices}
        address={address}
        discountPopupItems={discountPopupItems}
      />
    </>
  );
}
