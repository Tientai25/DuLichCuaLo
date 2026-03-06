'use client';

import { useEffect, useState } from 'react';
import TourCard from '@/components/cards/TourCard';
import { toursAPI } from '@/lib/api';
import { Tour } from '@/types';
import { FaFilter } from 'react-icons/fa';

export default function ToursPage() {
  const [tours, setTours] = useState<Tour[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    tourType: '',
    minPrice: '',
    maxPrice: '',
    minRating: '',
    popular: false,
  });

  useEffect(() => {
    loadTours();
  }, [filters]);

  const loadTours = async () => {
    try {
      const params: any = {};
      if (filters.tourType) params.tourType = filters.tourType;
      if (filters.minPrice) params.minPrice = filters.minPrice;
      if (filters.maxPrice) params.maxPrice = filters.maxPrice;
      if (filters.minRating) params.minRating = filters.minRating;
      if (filters.popular) params.popular = 'true';

      const response = await toursAPI.getTours(params);
      setTours(response.data.data);
    } catch (error) {
      console.error('Error loading tours:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Tours & Activities in Cua Lo</h1>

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
                <label className="block text-sm font-medium mb-1">Tour Type</label>
                <select
                  value={filters.tourType}
                  onChange={(e) => setFilters({ ...filters, tourType: e.target.value })}
                  className="input-field"
                >
                  <option value="">All Types</option>
                  <option value="island">Island Tours</option>
                  <option value="fishing">Fishing</option>
                  <option value="cultural">Cultural</option>
                  <option value="adventure">Adventure</option>
                  <option value="sightseeing">Sightseeing</option>
                  <option value="food">Food Tours</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Min Price</label>
                <input
                  type="number"
                  value={filters.minPrice}
                  onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                  className="input-field"
                  placeholder="$0"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Max Price</label>
                <input
                  type="number"
                  value={filters.maxPrice}
                  onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                  className="input-field"
                  placeholder="$100"
                />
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

        {/* Tours Grid */}
        <div className="lg:col-span-3">
          {loading ? (
            <div className="text-center">Loading...</div>
          ) : tours.length === 0 ? (
            <div className="text-center text-gray-600">No tours found</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tours.map((tour) => (
                <TourCard key={tour._id} tour={tour} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
