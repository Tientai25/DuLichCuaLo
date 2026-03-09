'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import RestaurantCard from '@/components/cards/RestaurantCard';
import { restaurantsAPI } from '@/lib/api';
import { Restaurant } from '@/types';
import { FaFilter } from 'react-icons/fa';

export default function RestaurantsPage() {
  const t = useTranslations('restaurants');
  const tc = useTranslations('common');
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    cuisine: '',
    priceRange: '',
    minRating: '',
    popular: false,
  });

  useEffect(() => {
    loadRestaurants();
  }, [filters]);

  const loadRestaurants = async () => {
    try {
      const params: any = {};
      if (filters.cuisine) params.cuisine = filters.cuisine;
      if (filters.priceRange) params.priceRange = filters.priceRange;
      if (filters.minRating) params.minRating = filters.minRating;
      if (filters.popular) params.popular = 'true';

      const response = await restaurantsAPI.getRestaurants(params);
      setRestaurants(response.data.data);
    } catch (error) {
      console.error('Error loading restaurants:', error);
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
                <label className="block text-sm font-medium mb-1">{t('filters.cuisine')}</label>
                <select
                  value={filters.cuisine}
                  onChange={(e) => setFilters({ ...filters, cuisine: e.target.value })}
                  className="input-field"
                >
                  <option value="">{t('filters.all')}</option>
                  <option value="seafood">{t('filters.seafood')}</option>
                  <option value="vietnamese">{t('filters.vietnamese')}</option>
                  <option value="international">{t('filters.international')}</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">{t('filters.priceRange')}</label>
                <select
                  value={filters.priceRange}
                  onChange={(e) => setFilters({ ...filters, priceRange: e.target.value })}
                  className="input-field"
                >
                  <option value="">{t('filters.anyPrice')}</option>
                  <option value="$">{t('filters.priceBudget')}</option>
                  <option value="$$">{t('filters.priceModerate')}</option>
                  <option value="$$$">{t('filters.priceUpscale')}</option>
                  <option value="$$$$">{t('filters.priceFineDining')}</option>
                </select>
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
                  id="popular"
                  checked={filters.popular}
                  onChange={(e) => setFilters({ ...filters, popular: e.target.checked })}
                  className="mr-2"
                />
                <label htmlFor="popular" className="text-sm font-medium">
                  {t('filters.popular')}
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Restaurants Grid */}
        <div className="lg:col-span-3">
          {loading ? (
            <div className="text-center">{tc('loading')}</div>
          ) : restaurants.length === 0 ? (
            <div className="text-center text-gray-600">
              <p>{t('noResults')}</p>
              <p className="text-sm mt-1">{t('tryAdjusting')}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {restaurants.map((restaurant) => (
                <RestaurantCard key={restaurant._id} restaurant={restaurant} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
