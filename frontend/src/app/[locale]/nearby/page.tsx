'use client';

import { useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import { placesAPI } from '@/lib/api';
import type { Place } from '@/types';
import { FaMapMarkerAlt, FaPhone, FaGlobe, FaClock, FaHotel, FaUtensils, FaMountain, FaMapMarkedAlt, FaSearch, FaSpinner } from 'react-icons/fa';

// Load map client-side only (Leaflet không hỗ trợ SSR)
const MapView = dynamic(() => import('@/components/MapView'), { ssr: false });

type PlaceType = 'all' | 'hotel' | 'restaurant' | 'attraction';

const FILTER_TABS: { key: PlaceType; label: string; icon: React.ElementType; color: string }[] = [
  { key: 'all', label: 'Tất cả', icon: FaMapMarkedAlt, color: 'bg-gray-700' },
  { key: 'hotel', label: 'Khách sạn', icon: FaHotel, color: 'bg-blue-600' },
  { key: 'restaurant', label: 'Nhà hàng', icon: FaUtensils, color: 'bg-orange-500' },
  { key: 'attraction', label: 'Địa điểm', icon: FaMountain, color: 'bg-green-600' },
];

const CATEGORY_BADGE: Record<string, { label: string; color: string }> = {
  accommodation: { label: '🏨 Khách sạn', color: 'bg-blue-100 text-blue-700' },
  catering: { label: '🍽️ Ăn uống', color: 'bg-orange-100 text-orange-700' },
  tourism: { label: '🎭 Du lịch', color: 'bg-purple-100 text-purple-700' },
  natural: { label: '🏖️ Tự nhiên', color: 'bg-teal-100 text-teal-700' },
  entertainment: { label: '🎪 Giải trí', color: 'bg-pink-100 text-pink-700' },
};

function getCategoryBadge(category: string) {
  for (const key of Object.keys(CATEGORY_BADGE)) {
    if (category.includes(key)) return CATEGORY_BADGE[key];
  }
  return { label: '📍 Khác', color: 'bg-gray-100 text-gray-600' };
}

export default function NearbyPage() {
  const [places, setPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeType, setActiveType] = useState<PlaceType>('all');
  const [radius, setRadius] = useState(5000);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const loadPlaces = useCallback(async (type: PlaceType, r: number) => {
    setLoading(true);
    setError(null);
    setSelectedId(null);
    try {
      const res = await placesAPI.getNearby({ type, radius: r, limit: 50 });
      setPlaces(res.data.data);
      setLoaded(true);
    } catch (err: any) {
      const msg = err?.response?.data?.message || 'Không thể tải dữ liệu. Kiểm tra GEOAPIFY_API_KEY trong .env';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  const handleTabChange = (type: PlaceType) => {
    setActiveType(type);
    if (loaded || places.length > 0) {
      loadPlaces(type, radius);
    }
  };

  const handleRadiusChange = (r: number) => {
    setRadius(r);
    if (loaded || places.length > 0) {
      loadPlaces(activeType, r);
    }
  };

  const filtered = places.filter((p) =>
    search ? p.name.toLowerCase().includes(search.toLowerCase()) || p.address.toLowerCase().includes(search.toLowerCase()) : true
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-600 to-ocean-500 text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-extrabold mb-2">🗺️ Bản đồ Cửa Lò</h1>
          <p className="text-white/80 text-lg">Khám phá khách sạn, nhà hàng và địa điểm du lịch gần biển Cửa Lò</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Controls */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 mb-6">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            {/* Type filter */}
            <div className="flex flex-wrap gap-2">
              {FILTER_TABS.map(({ key, label, icon: Icon, color }) => (
                <button
                  key={key}
                  onClick={() => handleTabChange(key)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                    activeType === key
                      ? `${color} text-white shadow-md`
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <Icon className="text-sm" />
                  {label}
                </button>
              ))}
            </div>

            {/* Radius + Search button */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <span className="font-medium">Bán kính:</span>
                {[2000, 5000, 10000].map((r) => (
                  <button
                    key={r}
                    onClick={() => handleRadiusChange(r)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      radius === r ? 'bg-primary-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {r / 1000}km
                  </button>
                ))}
              </div>
              <button
                onClick={() => loadPlaces(activeType, radius)}
                disabled={loading}
                className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-5 py-2 rounded-xl text-sm font-semibold transition-all shadow-sm disabled:opacity-60"
              >
                {loading ? <FaSpinner className="animate-spin" /> : <FaSearch />}
                {loading ? 'Đang tải...' : 'Tìm kiếm'}
              </button>
            </div>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-5 py-4 mb-6 text-sm">
            ⚠️ {error}
          </div>
        )}

        {/* Main layout: Map + List */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map */}
          <div className="lg:col-span-2">
            <MapView
              places={filtered}
              center={[18.8, 105.7]}
              zoom={14}
              onSelectPlace={(p) => setSelectedId(p.id)}
              selectedPlaceId={selectedId}
              height="580px"
            />
            <p className="text-xs text-gray-400 mt-2 text-center">
              Bản đồ © <a href="https://www.openstreetmap.org/copyright" className="underline" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> · Dữ liệu địa điểm © <a href="https://www.geoapify.com" className="underline" target="_blank" rel="noopener noreferrer">Geoapify</a>
            </p>
          </div>

          {/* Places list */}
          <div className="lg:col-span-1 flex flex-col gap-3">
            {/* Search within results */}
            {places.length > 0 && (
              <div className="relative">
                <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Lọc trong kết quả..."
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400"
                />
              </div>
            )}

            {/* List */}
            <div className="overflow-y-auto space-y-2" style={{ maxHeight: '520px' }}>
              {!loaded && !loading && (
                <div className="text-center py-16 text-gray-400">
                  <FaMapMarkedAlt className="text-5xl mx-auto mb-3 opacity-30" />
                  <p className="text-sm">Nhấn <b>Tìm kiếm</b> để xem địa điểm trên bản đồ</p>
                </div>
              )}

              {loading && (
                <div className="text-center py-16 text-gray-400">
                  <FaSpinner className="text-4xl mx-auto mb-3 animate-spin" />
                  <p className="text-sm">Đang tải dữ liệu từ Geoapify...</p>
                </div>
              )}

              {loaded && !loading && filtered.length === 0 && (
                <div className="text-center py-16 text-gray-400">
                  <p className="text-sm">Không tìm thấy địa điểm nào trong khu vực này</p>
                </div>
              )}

              {filtered.map((place) => {
                const badge = getCategoryBadge(place.category);
                return (
                  <div
                    key={place.id}
                    onClick={() => setSelectedId(place.id)}
                    className={`cursor-pointer bg-white rounded-xl border p-4 transition-all hover:shadow-md ${
                      selectedId === place.id ? 'border-primary-500 shadow-md ring-1 ring-primary-200' : 'border-gray-100'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="font-semibold text-gray-900 text-sm line-clamp-1">{place.name}</h3>
                      <span className={`shrink-0 text-xs px-2 py-0.5 rounded-full font-medium ${badge.color}`}>
                        {badge.label}
                      </span>
                    </div>
                    {place.address && (
                      <p className="flex items-start gap-1 text-xs text-gray-500 mb-1">
                        <FaMapMarkerAlt className="mt-0.5 shrink-0 text-primary-400" />
                        <span className="line-clamp-2">{place.address}</span>
                      </p>
                    )}
                    <div className="flex flex-wrap gap-3 mt-1">
                      {place.phone && (
                        <a href={`tel:${place.phone}`} className="flex items-center gap-1 text-xs text-blue-600 hover:underline">
                          <FaPhone className="text-xs" /> {place.phone}
                        </a>
                      )}
                      {place.website && (
                        <a href={place.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs text-blue-600 hover:underline">
                          <FaGlobe className="text-xs" /> Website
                        </a>
                      )}
                      {place.opening_hours && (
                        <span className="flex items-center gap-1 text-xs text-gray-500">
                          <FaClock className="text-xs" /> {place.opening_hours}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {loaded && filtered.length > 0 && (
              <p className="text-xs text-gray-400 text-center">
                Hiển thị {filtered.length} / {places.length} địa điểm
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
