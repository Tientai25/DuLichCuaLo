'use client';
import Image from 'next/image';
import { Link } from '@/lib/navigation';
import { useState } from 'react';
import { FaStar, FaHeart, FaCheckCircle } from 'react-icons/fa';
import { Service } from '@/types';

interface ServiceCardProps {
  service: Service;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const [liked, setLiked] = useState(false);

  return (
    <Link href={`/services/${service._id}`}>
      <div className="card card-hover overflow-hidden cursor-pointer group">
        <div className="relative h-52 overflow-hidden">
          <Image
            src={service.images?.[0]?.url || 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=400'}
            alt={service.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          {service.serviceType && (
            <span className="absolute top-3 left-3 bg-purple-600 text-white text-xs px-2.5 py-1 rounded-lg font-semibold shadow-md capitalize">
              {service.serviceType.replace(/-/g, ' ')}
            </span>
          )}
          {!service.availability && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="bg-red-500 text-white text-sm font-bold px-4 py-2 rounded-xl">Hết chỗ</span>
            </div>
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
          <h3 className="font-bold text-gray-900 mb-1 line-clamp-1 group-hover:text-primary-600 transition-colors">{service.name}</h3>
          <p className="text-xs text-gray-500 mb-3 line-clamp-2">{service.description}</p>
          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            <div className="flex items-center gap-1.5">
              {service.availability ? (
                <span className="flex items-center gap-1 text-xs text-green-600 font-medium">
                  <FaCheckCircle /> Còn chỗ
                </span>
              ) : (
                <span className="text-xs text-red-500 font-medium">Hết chỗ</span>
              )}
              <span className="text-gray-300">•</span>
              <div className="flex items-center gap-1">
                <FaStar className="text-yellow-400 text-xs" />
                <span className="text-xs font-semibold">{service.rating?.toFixed(1)}</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-lg font-extrabold text-primary-600">
                {service.price?.amount?.toLocaleString('vi-VN')}₫
              </div>
              <div className="text-xs text-gray-400">/{service.price?.unit}</div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
