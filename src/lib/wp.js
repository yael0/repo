const WP_URL = process.env.NEXT_PUBLIC_WP_URL;

export async function getAttractions() {
  const res = await fetch(`${WP_URL}/wp-json/wp/v2/attraction?per_page=6`);

  if (!res.ok) {
    throw new Error("Failed to fetch attractions");
  }

  return res.json();
}