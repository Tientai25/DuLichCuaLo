'use client';
import Image from 'next/image';
import { Link } from '@/lib/navigation';
import { useState } from 'react';
import { FaMapMarkerAlt, FaHeart } from 'react-icons/fa';
import { Hotel } from '@/types';

interface HotelCardProps {
  hotel: Hotel;
}

export default function HotelCard({ hotel }: HotelCardProps) {
  const [liked, setLiked] = useState(false);

  return (
    <Link href={`/hotels/${hotel._id}`}>
      <div className="card card-hover overflow-hidden cursor-pointer group">
        {/* Image */}
        <div className="relative h-52 overflow-hidden">
          <Image
            src={hotel.images?.[0]?.url || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400'}
            alt={hotel.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          {hotel.featured && (
            <span className="absolute top-3 left-3 bg-primary-600 text-white text-xs px-2.5 py-1 rounded-lg font-semibold shadow-md">
              ⭐ Nổi bật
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

        {/* Content */}
        <div className="p-4">
          <h3 className="font-bold text-gray-900 mb-1 line-clamp-1 group-hover:text-primary-600 transition-colors">{hotel.name}</h3>
          <div className="flex items-center text-xs text-gray-500 mb-3">
            <FaMapMarkerAlt className="mr-1 text-primary-400" />
            <span>{hotel.distanceFromBeach}m từ biển</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <div className="bg-primary-600 text-white text-xs font-bold px-1.5 py-0.5 rounded">
                {hotel.rating?.toFixed(1)}
              </div>
              <span className="text-xs text-gray-500">({hotel.totalReviews} đánh giá)</span>
            </div>
            <div className="text-right">
              <div className="text-lg font-extrabold text-primary-600">
                {hotel.pricePerNight?.toLocaleString('vi-VN')}₫
              </div>
              <div className="text-xs text-gray-400">/đêm</div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

