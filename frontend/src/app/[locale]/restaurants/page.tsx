'use client';

import { useEffect, useState } from 'react';
import RestaurantCard from '@/components/cards/RestaurantCard';
import { restaurantsAPI } from '@/lib/api';
import { Restaurant } from '@/types';
import { FaFilter } from 'react-icons/fa';

export default function RestaurantsPage() {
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
      <h1 className="text-4xl font-bold mb-8">Seafood Restaurants in Cua Lo</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters */}
        <div className="lg:col-span-1">
          <div className="card p-6">
            <h2 className="text-xl font-bold mb-4 flex items-center">
              <FaFilter className="mr-2" />
              Filters
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Cuisine</label>
                <select
                  value={filters.cuisine}
                  onChange={(e) => setFilters({ ...filters, cuisine: e.target.value })}
                  className="input-field"
                >
                  <option value="">All</option>
                  <option value="seafood">Seafood</option>
                  <option value="vietnamese">Vietnamese</option>
                  <option value="international">International</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Price Range</label>
                <select
                  value={filters.priceRange}
                  onChange={(e) => setFilters({ ...filters, priceRange: e.target.value })}
                  className="input-field"
                >
                  <option value="">Any</option>
                  <option value="$">$ - Budget</option>
                  <option value="$$">$$ - Moderate</option>
                  <option value="$$$">$$$ - Upscale</option>
                  <option value="$$$$">$$$$ - Fine Dining</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Min Rating</label>
                <select
                  value={filters.minRating}
                  onChange={(e) => setFilters({ ...filters, minRating: e.target.value })}
                  className="input-field"
                >
                  <option value="">Any</option>
                  <option value="3">3+ Stars</option>
                  <option value="4">4+ Stars</option>
                  <option value="4.5">4.5+ Stars</option>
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
                  Popular only
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Restaurants Grid */}
        <div className="lg:col-span-3">
          {loading ? (
            <div className="text-center">Loading...</div>
          ) : restaurants.length === 0 ? (
            <div className="text-center text-gray-600">No restaurants found</div>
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
