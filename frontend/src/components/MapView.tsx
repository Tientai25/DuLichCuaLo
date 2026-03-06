'use client';

import { useEffect, useRef } from 'react';

export interface Place {
  id: string;
  name: string;
  address: string;
  category: string;
  lat: number;
  lon: number;
  phone?: string | null;
  website?: string | null;
  opening_hours?: string | null;
}

interface MapViewProps {
  places: Place[];
  center?: [number, number];
  zoom?: number;
  onSelectPlace?: (place: Place) => void;
  selectedPlaceId?: string | null;
  height?: string;
}

function getCategoryEmoji(category: string): string {
  if (category.includes('accommodation') || category.includes('hotel') || category.includes('hostel')) return '🏨';
  if (category.includes('catering') || category.includes('restaurant') || category.includes('fast_food') || category.includes('cafe')) return '🍽️';
  if (category.includes('beach') || category.includes('natural')) return '🏖️';
  if (category.includes('tourism') || category.includes('attraction') || category.includes('sights')) return '🎭';
  if (category.includes('entertainment') || category.includes('leisure')) return '🎪';
  return '📍';
}

export default function MapView({
  places,
  center = [18.8, 105.7],
  zoom = 14,
  onSelectPlace,
  selectedPlaceId,
  height = '500px',
}: MapViewProps) {
  const mapRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<Record<string, any>>({});

  useEffect(() => {
    if (typeof window === 'undefined' || !containerRef.current) return;

    // Load Leaflet CSS from CDN
    if (!document.getElementById('leaflet-css')) {
      const link = document.createElement('link');
      link.id = 'leaflet-css';
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      link.integrity = 'sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';
      link.crossOrigin = '';
      document.head.appendChild(link);
    }

    import('leaflet').then((L) => {
      if (!containerRef.current) return;

      // Fix default marker icon (known webpack/Next.js issue)
      delete (L.Icon.Default.prototype as any)._getIconUrl;
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      });

      // Destroy previous map instance
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
        markersRef.current = {};
      }

      const map = L.map(containerRef.current).setView(center, zoom);
      mapRef.current = map;

      // OpenStreetMap tile layer
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(map);

      // Center marker (Cua Lo beach)
      const centerIcon = L.divIcon({
        className: '',
        html: '<div style="font-size:26px;line-height:1;filter:drop-shadow(0 2px 6px rgba(0,0,0,0.5))">🏖️</div>',
        iconSize: [30, 30],
        iconAnchor: [15, 15],
      });
      L.marker(center, { icon: centerIcon })
        .addTo(map)
        .bindPopup('<div style="text-align:center"><b>📍 Trung tâm Cửa Lò</b></div>');

      // Place markers
      places.forEach((place) => {
        const emoji = getCategoryEmoji(place.category);
        const icon = L.divIcon({
          className: '',
          html: `<div style="font-size:22px;line-height:1;filter:drop-shadow(0 2px 4px rgba(0,0,0,0.35))">${emoji}</div>`,
          iconSize: [26, 26],
          iconAnchor: [13, 13],
        });

        const marker = L.marker([place.lat, place.lon], { icon }).addTo(map);

        const popupContent = `
          <div style="min-width:200px;font-family:sans-serif">
            <b style="font-size:14px;display:block;margin-bottom:4px">${place.name}</b>
            ${place.address ? `<p style="color:#666;font-size:12px;margin:2px 0">📍 ${place.address}</p>` : ''}
            ${place.phone ? `<p style="font-size:12px;margin:2px 0">📞 ${place.phone}</p>` : ''}
            ${place.opening_hours ? `<p style="font-size:12px;margin:2px 0">🕐 ${place.opening_hours}</p>` : ''}
            ${place.website ? `<p style="font-size:12px;margin:2px 0"><a href="${place.website}" target="_blank" rel="noopener noreferrer" style="color:#2563eb">🌐 Website</a></p>` : ''}
          </div>
        `;
        marker.bindPopup(popupContent);

        if (onSelectPlace) {
          marker.on('click', () => onSelectPlace(place));
        }

        markersRef.current[place.id] = marker;
      });
    });

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
        markersRef.current = {};
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [places]);

  // Pan to selected place without re-initializing
  useEffect(() => {
    if (!mapRef.current || !selectedPlaceId) return;
    const marker = markersRef.current[selectedPlaceId];
    if (marker) {
      mapRef.current.panTo(marker.getLatLng(), { animate: true });
      marker.openPopup();
    }
  }, [selectedPlaceId]);

  return (
    <div
      ref={containerRef}
      className="w-full rounded-2xl overflow-hidden border border-gray-200 shadow-lg"
      style={{ height }}
    />
  );
}
