// src/components/MapComponent.js
'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export default function MapComponent({ address }) {
  const [coords, setCoords] = useState(null);
  const [wazeLink, setWazeLink] = useState('');

  // הגדרת אייקון Leaflet תקני
  const markerIcon = new L.Icon({
    iconUrl:
      'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
    iconRetinaUrl:
      'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
    shadowUrl:
      'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  });

  // חישוב קואורדינטות מהכתובת
  useEffect(() => {
    if (!address) return;

    async function geocode() {
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
            address
          )}`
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

  // קומפוננטה פנימית כדי לעדכן את המפה אחרי שינוי קואורדינטות
  function MapUpdater({ coords }) {
    const map = useMap();
    useEffect(() => {
      if (coords) {
        map.setView(coords, 15);
        setTimeout(() => map.invalidateSize(), 200); // מחזיר מפה לגודל תקין
      }
    }, [coords, map]);
    return null;
  }

  if (!coords) return <p>טוען מפה...</p>;

  return (
    <div style={{ height: '300px', width: '100%' }}>
      <MapContainer center={coords} zoom={15} style={{ height: '100%', width: '100%' }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Marker position={coords} icon={markerIcon}>
          <Popup>
            {address}
            {wazeLink && (
              <>
                <br />
                <a href={wazeLink} target="_blank" rel="noopener noreferrer">
                  🚗 פתיחה ב‑Waze
                </a>
              </>
            )}
          </Popup>
        </Marker>
        <MapUpdater coords={coords} />
      </MapContainer>
    </div>
  );
}
