const WP_BASE_URL = 'https://activikids.co.il';

export async function getAttractions() {
  const res = await fetch(`${WP_BASE_URL}/wp-json/wp/v2/attraction`);
  const data = await res.json();
  return data;
}

export async function getAttractionBySlug(slug) {
  const url = `${WP_BASE_URL}/wp-json/wp/v2/attraction?slug=${encodeURIComponent(slug)}&_embed`;
  console.log('Fetching URL with _embed:', url);

  const res = await fetch(url);
  const data = await res.json();
  const attraction = data.length > 0 ? data[0] : null;
  if (!attraction) return null;

  // 1) אם ה־REST של WP כבר מחזיר opening_hours_schedule — העדיפי אותו (זה השדה JSON שמילאת)
  if (attraction.opening_hours_schedule && typeof attraction.opening_hours_schedule === 'object' && Object.keys(attraction.opening_hours_schedule).length > 0) {
    // ודא שהמפת סדר שבועי (אם WP כבר מימיין, זה בסדר)
    attraction.opening_hours_schedule = attraction.opening_hours_schedule;
  } else {
    // 2) אם אין את ה JSON — נסה לבנות ממפה של opening_hours שנחשפת גם כ־opening_hours (מטה פשוט)
    //    או — אם אין גם זה — בנה מהמיפוי של טקסונומיות (גיבוי).
    const metaOpening = attraction.opening_hours || null; // אם register_rest_field מחזיר opening_hours
    if (metaOpening && typeof metaOpening === 'object' && Object.keys(metaOpening).length > 0) {
      // metaOpening כבר במבנה: { "ראשון": ["08:00-12:00", ...], ... }
      attraction.opening_hours_schedule = metaOpening;
    } else {
      // גיבוי: ניסיון להרכיב מ־taxonomies (אם זה עדיין דרוש)
      const allTerms = attraction._embedded?.['wp:term'] || [];
      const dayTermsGroup = allTerms.find(arr => arr[0]?.taxonomy === 'day') || [];
      const openingTermsGroup = allTerms.find(arr => arr[0]?.taxonomy === 'opening-hours') || [];

      const scheduleByDay = {};
      if (Array.isArray(attraction.day) && Array.isArray(attraction['opening-hours'])) {
        // כאן עושים התאמה על פי אינדקסים — זה גיבוי בלבד
        attraction.day.forEach((dayId, idx) => {
          const dayTerm = dayTermsGroup.find(d => d.id === dayId);
          const hourTerm = openingTermsGroup.find(h => h.id === attraction['opening-hours'][idx]);
          const dayName = dayTerm?.name;
          const hourName = hourTerm?.name;
          if (dayName) {
            if (!scheduleByDay[dayName]) scheduleByDay[dayName] = [];
            if (hourName && !scheduleByDay[dayName].includes(hourName)) scheduleByDay[dayName].push(hourName);
          }
        });
      }
      // מיין לפי סדר שבועי
      const weekOrder = ['ראשון','שני','שלישי','רביעי','חמישי','שישי','שבת'];
      const ordered = {};
      weekOrder.forEach(d => { if (scheduleByDay[d]) ordered[d] = scheduleByDay[d]; });
      attraction.opening_hours_schedule = ordered;
    }
  }

  return attraction;
}

export async function getTaxonomyNames(taxonomy, ids) {
  if (!ids || ids.length === 0) return [];

  const query = ids.map(id => `include[]=${id}`).join('&');
  const url = `${WP_BASE_URL}/wp-json/wp/v2/${taxonomy}?${query}`;

  try {
    const res = await fetch(url);
    const data = await res.json();
    return data.map(item => item.name);
  } catch (error) {
    console.error(`Failed to fetch ${taxonomy}`, error);
    return [];
  }
}
