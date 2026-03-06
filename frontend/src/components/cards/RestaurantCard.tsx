'use client';
import Image from 'next/image';
import { Link } from '@/lib/navigation';
import { useState } from 'react';
import { FaStar, FaHeart, FaUtensils } from 'react-icons/fa';
import { Restaurant } from '@/types';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

const priceRangeLabel: Record<string, string> = {
  '$': 'Bình dân',
  '$$': 'Tầm trung',
  '$$$': 'Cao cấp',
  '$$$$': 'Sang trọng',
};

export default function RestaurantCard({ restaurant }: RestaurantCardProps) {
  const [liked, setLiked] = useState(false);

  return (
    <Link href={`/restaurants/${restaurant._id}`}>
      <div className="card card-hover overflow-hidden cursor-pointer group">
        <div className="relative h-52 overflow-hidden">
          <Image
            src={restaurant.images?.[0]?.url || 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400'}
            alt={restaurant.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          {restaurant.popular && (
            <span className="absolute top-3 left-3 bg-orange-500 text-white text-xs px-2.5 py-1 rounded-lg font-semibold shadow-md">
              🔥 Phổ biến
            </span>
          )}
          <button
            onClick={(e) => { e.preventDefault(); setLiked(!liked); }}
            className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all shadow-md ${
              liked ? 'bg-red-500 text-white' : 'bg-white/90 text-gray-400 hover:text-red-500'
            }`}
          >
            <FaHeart className="text-sm" />
          </button>
        </div>
        <div className="p-4">
          <h3 className="font-bold text-gray-900 mb-1 line-clamp-1 group-hover:text-primary-600 transition-colors">{restaurant.name}</h3>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs font-semibold text-orange-500">{priceRangeLabel[restaurant.priceRange] || restaurant.priceRange}</span>
            <span className="text-gray-300">•</span>
            <span className="text-xs text-gray-500 line-clamp-1 flex items-center gap-1">
              <FaUtensils className="text-gray-400" />
              {restaurant.cuisine?.join(', ')}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="bg-orange-500 text-white text-xs font-bold px-1.5 py-0.5 rounded">
              {restaurant.rating?.toFixed(1)}
            </div>
            <span className="text-xs text-gray-500">({restaurant.totalReviews} đánh giá)</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
