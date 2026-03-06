'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { Link } from '@/lib/navigation';
import { FaStar, FaMapMarkerAlt, FaPhone, FaEnvelope, FaTag, FaArrowLeft, FaClock } from 'react-icons/fa';
import { restaurantsAPI } from '@/lib/api';
import { Restaurant } from '@/types';

const DAY_LABELS: Record<string, string> = {
  monday: 'Thứ 2', tuesday: 'Thứ 3', wednesday: 'Thứ 4',
  thursday: 'Thứ 5', friday: 'Thứ 6', saturday: 'Thứ 7', sunday: 'Chủ nhật',
};

export default function RestaurantDetailPage() {
  const params = useParams();
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      restaurantsAPI.getRestaurant(params.id as string)
        .then(res => setRestaurant(res.data.data))
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-gray-500 mb-4">Không tìm thấy nhà hàng</p>
        <Link href="/restaurants" className="btn-primary">Quay lại</Link>
      </div>
    );
  }

  const priceLabel = { '$': 'Bình dân', '$$': 'Trung bình', '$$$': 'Cao cấp', '$$$$': 'Sang trọng' };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Back */}
      <div className="container mx-auto px-4 pt-6">
        <Link href="/restaurants" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary-600 transition-colors">
          <FaArrowLeft /> Quay lại danh sách
        </Link>
      </div>

      {/* Images */}
      <div className="container mx-auto px-4 py-4">
        {restaurant.images?.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 rounded-2xl overflow-hidden">
            <div className="relative h-80">
              <Image src={restaurant.images[0].url} alt={restaurant.name} fill className="object-cover" />
            </div>
            {restaurant.images.length > 1 && (
              <div className="grid grid-cols-2 gap-3">
                {restaurant.images.slice(1, 5).map((img, i) => (
                  <div key={i} className="relative h-[152px]">
                    <Image src={img.url} alt={restaurant.name} fill className="object-cover rounded-lg" />
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="h-64 bg-gradient-to-br from-orange-100 to-orange-200 rounded-2xl flex items-center justify-center">
            <span className="text-6xl">🍽️</span>
          </div>
        )}
      </div>

      <div className="container mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header */}
            <div className="card p-6">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <h1 className="text-3xl font-bold text-gray-900">{restaurant.name}</h1>
                {restaurant.popular && (
                  <span className="badge bg-orange-100 text-orange-700">🔥 Phổ biến</span>
                )}
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
                <span className="flex items-center gap-1">
                  <FaStar className="text-yellow-400" />
                  <strong className="text-gray-800">{restaurant.rating?.toFixed(1)}</strong>
                  <span>({restaurant.totalReviews} đánh giá)</span>
                </span>
                <span className="flex items-center gap-1">
                  <FaTag className="text-primary-500" />
                  {priceLabel[restaurant.priceRange] || restaurant.priceRange}
                </span>
                <span className="flex items-center gap-1">
                  <FaMapMarkerAlt className="text-primary-500" /> {restaurant.address}
                </span>
              </div>
              {restaurant.cuisine?.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {restaurant.cuisine.map((c, i) => (
                    <span key={i} className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-xs font-medium">{c}</span>
                  ))}
                </div>
              )}
              <p className="text-gray-600 leading-relaxed">{restaurant.description}</p>
            </div>

            {/* Features */}
            {restaurant.features?.length > 0 && (
              <div className="card p-6">
                <h2 className="text-xl font-bold mb-4">Tiện ích & Đặc điểm</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {restaurant.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-gray-700">
                      <span className="w-2 h-2 bg-primary-500 rounded-full shrink-0" />
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Menu */}
            {restaurant.menu?.length > 0 && (
              <div className="card p-6">
                <h2 className="text-xl font-bold mb-4">Thực đơn nổi bật</h2>
                <div className="space-y-3">
                  {restaurant.menu.map((item, i) => (
                    <div key={i} className="flex justify-between items-start py-3 border-b border-gray-100 last:border-0">
                      <div>
                        <p className="font-medium text-gray-800">{item.name}</p>
                        {item.description && <p className="text-sm text-gray-500 mt-0.5">{item.description}</p>}
                        <span className="text-xs text-gray-400">{item.category}</span>
                      </div>
                      <span className="font-semibold text-primary-600 shrink-0 ml-4">
                        {item.price.toLocaleString('vi-VN')}đ
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Opening hours */}
            {restaurant.openingHours && (
              <div className="card p-6">
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <FaClock className="text-primary-500" /> Giờ mở cửa
                </h2>
                <div className="space-y-2">
                  {Object.entries(restaurant.openingHours).map(([day, hours]) => (
                    <div key={day} className="flex justify-between text-sm">
                      <span className="text-gray-600">{DAY_LABELS[day] || day}</span>
                      <span className="font-medium">{(hours as any).open} – {(hours as any).close}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div>
            <div className="card p-6 sticky top-20 space-y-4">
              <div className="text-center py-3 bg-primary-50 rounded-xl">
                <p className="text-2xl font-bold text-primary-600">{restaurant.priceRange}</p>
                <p className="text-sm text-gray-500">{priceLabel[restaurant.priceRange]}</p>
              </div>

              <div className="space-y-2">
                {restaurant.contact?.phone && (
                  <a href={`tel:${restaurant.contact.phone}`}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors text-sm">
                    <FaPhone className="text-primary-500 shrink-0" />
                    <span>{restaurant.contact.phone}</span>
                  </a>
                )}
                {restaurant.contact?.email && (
                  <a href={`mailto:${restaurant.contact.email}`}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors text-sm">
                    <FaEnvelope className="text-primary-500 shrink-0" />
                    <span className="truncate">{restaurant.contact.email}</span>
                  </a>
                )}
                {restaurant.address && (
                  <div className="flex items-start gap-3 p-3 text-sm text-gray-600">
                    <FaMapMarkerAlt className="text-primary-500 shrink-0 mt-0.5" />
                    <span>{restaurant.address}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
