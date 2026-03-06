'use client';

import { useEffect, useState } from 'react';
import HotelCard from '@/components/cards/HotelCard';
import { hotelsAPI } from '@/lib/api';
import { Hotel } from '@/types';
import { FaFilter } from 'react-icons/fa';

export default function HotelsPage() {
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
      <h1 className="text-4xl font-bold mb-8">Khách Sạn tại Cửa Lò</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters */}
        <div className="lg:col-span-1">
          <div className="card p-6">
            <h2 className="text-xl font-bold mb-4 flex items-center">
              <FaFilter className="mr-2" />
              Bộ lọc
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Giá tối thiểu (₫)</label>
                <input
                  type="number"
                  value={filters.minPrice}
                  onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                  className="input-field"
                  placeholder="0"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Giá tối đa (₫)</label>
                <input
                  type="number"
                  value={filters.maxPrice}
                  onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                  className="input-field"
                  placeholder="5000000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Xếp hạng tối thiểu</label>
                <select
                  value={filters.minRating}
                  onChange={(e) => setFilters({ ...filters, minRating: e.target.value })}
                  className="input-field"
                >
                  <option value="">Tất cả</option>
                  <option value="3">3+ Sao</option>
                  <option value="4">4+ Sao</option>
                  <option value="4.5">4.5+ Sao</option>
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
                  Chỉ nổi bật
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Hotels Grid */}
        <div className="lg:col-span-3">
          {loading ? (
            <div className="text-center">Đang tải...</div>
          ) : hotels.length === 0 ? (
            <div className="text-center text-gray-600">Không tìm thấy khách sạn</div>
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
