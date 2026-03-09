'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import HotelCard from '@/components/cards/HotelCard';
import { hotelsAPI } from '@/lib/api';
import { Hotel } from '@/types';
import { FaFilter } from 'react-icons/fa';

export default function HotelsPage() {
  const t = useTranslations('hotels');
  const tc = useTranslations('common');
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    minPrice: '',
    maxPrice: '',
    minRating: '',
    featured: false,
  });

  useEffect(() => {
    loadHotels();
  }, [filters]);

  const loadHotels = async () => {
    try {
      const params: any = {};
      if (filters.minPrice) params.minPrice = filters.minPrice;
      if (filters.maxPrice) params.maxPrice = filters.maxPrice;
      if (filters.minRating) params.minRating = filters.minRating;
      if (filters.featured) params.featured = 'true';

      const response = await hotelsAPI.getHotels(params);
      setHotels(response.data.data);
    } catch (error) {
      console.error('Error loading hotels:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">{t('title')}</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters */}
        <div className="lg:col-span-1">
          <div className="card p-6">
            <h2 className="text-xl font-bold mb-4 flex items-center">
              <FaFilter className="mr-2" />
              {t('filters.title')}
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">{tc('minPrice')} (₫)</label>
                <input
                  type="number"
                  value={filters.minPrice}
                  onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                  className="input-field"
                  placeholder="0"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">{tc('maxPrice')} (₫)</label>
                <input
                  type="number"
                  value={filters.maxPrice}
                  onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                  className="input-field"
                  placeholder="5000000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">{t('filters.rating')}</label>
                <select
                  value={filters.minRating}
                  onChange={(e) => setFilters({ ...filters, minRating: e.target.value })}
                  className="input-field"
                >
                  <option value="">{tc('any')}</option>
                  <option value="3">{tc('stars3plus')}</option>
                  <option value="4">{tc('stars4plus')}</option>
                  <option value="4.5">{tc('stars45plus')}</option>
                </select>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="featured"
                  checked={filters.featured}
                  onChange={(e) => setFilters({ ...filters, featured: e.target.checked })}
                  className="mr-2"
                />
                <label htmlFor="featured" className="text-sm font-medium">
                  {t('filters.featured')}
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Hotels Grid */}
        <div className="lg:col-span-3">
          {loading ? (
            <div className="text-center">{tc('loading')}</div>
          ) : hotels.length === 0 ? (
            <div className="text-center text-gray-600">
              <p>{t('noResults')}</p>
              <p className="text-sm mt-1">{t('tryAdjusting')}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {hotels.map((hotel) => (
                <HotelCard key={hotel._id} hotel={hotel} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
