'use client';
import Image from 'next/image';
import { Link } from '@/lib/navigation';
import { useState } from 'react';
import { FaStar, FaClock, FaUsers, FaHeart } from 'react-icons/fa';
import { Tour } from '@/types';

interface TourCardProps {
  tour: Tour;
}

export default function TourCard({ tour }: TourCardProps) {
  const [liked, setLiked] = useState(false);

  return (
    <Link href={`/tours/${tour._id}`}>
      <div className="card card-hover overflow-hidden cursor-pointer group">
        <div className="relative h-52 overflow-hidden">
          <Image
            src={tour.images?.[0]?.url || 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400'}
            alt={tour.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          {tour.popular && (
            <span className="absolute top-3 left-3 bg-green-500 text-white text-xs px-2.5 py-1 rounded-lg font-semibold shadow-md">
              ✨ Phổ biến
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
          {/* Duration badge at bottom */}
          {tour.duration && (
            <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-black/50 text-white text-xs px-2.5 py-1 rounded-lg backdrop-blur-sm">
              <FaClock className="text-xs" />
              {tour.duration.value} {tour.duration.unit}
            </div>
          )}
        </div>
        <div className="p-4">
          {tour.tourType && (
            <span className="text-xs text-teal-600 font-semibold uppercase tracking-wide">{tour.tourType}</span>
          )}
          <h3 className="font-bold text-gray-900 mt-0.5 mb-2 line-clamp-1 group-hover:text-primary-600 transition-colors">{tour.name}</h3>
          <p className="text-xs text-gray-500 mb-3 line-clamp-2">{tour.shortDescription}</p>
          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <div className="flex items-center gap-1.5">
              <div className="bg-green-500 text-white text-xs font-bold px-1.5 py-0.5 rounded">
                {tour.rating?.toFixed(1)}
              </div>
              <span className="text-xs text-gray-400 flex items-center gap-1">
                <FaUsers className="text-gray-400" /> {tour.groupSize?.max} người
              </span>
            </div>
            <div className="text-right">
              <div className="text-lg font-extrabold text-primary-600">
                {tour.price?.toLocaleString('vi-VN')}₫
              </div>
              <div className="text-xs text-gray-400">/người</div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
