'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { Link } from '@/lib/navigation';
import {
  FaStar, FaMapMarkerAlt, FaPhone, FaEnvelope, FaWifi,
  FaArrowLeft, FaCheckCircle, FaUsers, FaGlobe,
} from 'react-icons/fa';
import { MdPool, MdLocalParking, MdSpa, MdRestaurant, MdFitnessCenter } from 'react-icons/md';
import { hotelsAPI } from '@/lib/api';
import { Hotel } from '@/types';

const AMENITY_ICONS: Record<string, React.ReactNode> = {
  'WiFi': <FaWifi />,
  'Hồ bơi': <MdPool />,
  'Nhà hàng': <MdRestaurant />,
  'Spa': <MdSpa />,
  'Gym': <MdFitnessCenter />,
  'Đỗ xe': <MdLocalParking />,
};

export default function HotelDetailPage() {
  const params = useParams();
  const [hotel, setHotel] = useState<Hotel | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      hotelsAPI.getHotel(params.id as string)
        .then(res => setHotel(res.data.data))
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

  if (!hotel) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-gray-500 mb-4">Không tìm thấy khách sạn</p>
        <Link href="/hotels" className="btn-primary">Quay lại</Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Back */}
      <div className="container mx-auto px-4 pt-6">
        <Link href="/hotels" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary-600 transition-colors">
          <FaArrowLeft /> Quay lại danh sách
        </Link>
      </div>

      {/* Images */}
      <div className="container mx-auto px-4 py-4">
        {hotel.images?.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 rounded-2xl overflow-hidden">
            <div className="relative h-80">
              <Image src={hotel.images[0].url} alt={hotel.name} fill className="object-cover" />
            </div>
            {hotel.images.length > 1 && (
              <div className="grid grid-cols-2 gap-3">
                {hotel.images.slice(1, 5).map((img, i) => (
                  <div key={i} className="relative h-[152px]">
                    <Image src={img.url} alt={hotel.name} fill className="object-cover rounded-lg" />
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="h-64 bg-gradient-to-br from-teal-100 to-blue-200 rounded-2xl flex items-center justify-center">
            <span className="text-6xl">🏨</span>
          </div>
        )}
      </div>

      <div className="container mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header */}
            <div className="card p-6">
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <h1 className="text-3xl font-bold text-gray-900">{hotel.name}</h1>
                {hotel.featured && (
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-sm font-medium">⭐ Nổi bật</span>
                )}
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
                <span className="flex items-center gap-1">
                  <FaStar className="text-yellow-400" />
                  <strong className="text-gray-800">{hotel.rating?.toFixed(1)}</strong>
                  <span>({hotel.totalReviews} đánh giá)</span>
                </span>
                <span className="flex items-center gap-1">
                  <FaMapMarkerAlt className="text-primary-500" />
                  {hotel.address}
                </span>
                {hotel.distanceFromBeach !== undefined && (
                  <span className="flex items-center gap-1">
                    🌊 {hotel.distanceFromBeach === 0 ? 'Ngay bãi biển' : `${hotel.distanceFromBeach}m đến biển`}
                  </span>
                )}
              </div>
              <p className="text-gray-600 leading-relaxed">{hotel.description}</p>
            </div>

            {/* Amenities */}
            {hotel.amenities?.length > 0 && (
              <div className="card p-6">
                <h2 className="text-xl font-bold mb-4">Tiện nghi</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {hotel.amenities.map((amenity, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-gray-700">
                      <span className="text-primary-500">
                        {AMENITY_ICONS[amenity] ?? <FaCheckCircle />}
                      </span>
                      {amenity}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Room Types */}
            {hotel.roomTypes?.length > 0 && (
              <div className="card p-6">
                <h2 className="text-xl font-bold mb-4">Loại phòng</h2>
                <div className="space-y-4">
                  {hotel.roomTypes.map((room, i) => (
                    <div key={i} className="border border-gray-100 rounded-xl p-4 hover:border-primary-200 transition-colors">
                      <div className="flex justify-between items-start gap-4">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{room.name}</h3>
                          {room.description && (
                            <p className="text-sm text-gray-500 mt-1">{room.description}</p>
                          )}
                          <div className="flex items-center gap-1 mt-2 text-sm text-gray-500">
                            <FaUsers className="text-primary-400" />
                            <span>{room.capacity} khách</span>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-lg font-bold text-primary-600">
                            {room.price.toLocaleString('vi-VN')}đ
                          </p>
                          <p className="text-xs text-gray-400">/ đêm</p>
                          <span className={`mt-1 inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                            room.available
                              ? 'bg-green-100 text-green-700'
                              : 'bg-red-100 text-red-600'
                          }`}>
                            {room.available ? 'Còn phòng' : 'Hết phòng'}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div>
            <div className="card p-6 sticky top-20 space-y-4">
              <div className="text-center py-4 bg-primary-50 rounded-xl">
                <p className="text-xs text-gray-500 mb-1">Giá từ</p>
                <p className="text-3xl font-bold text-primary-600">
                  {hotel.pricePerNight?.toLocaleString('vi-VN')}đ
                </p>
                <p className="text-sm text-gray-500">/ đêm</p>
              </div>

              <button className="w-full btn-primary">Đặt phòng ngay</button>

              <div className="border-t pt-4 space-y-2">
                <h3 className="font-semibold text-gray-800 mb-3">Liên hệ</h3>
                {hotel.contact?.phone && (
                  <a href={`tel:${hotel.contact.phone}`}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors text-sm">
                    <FaPhone className="text-primary-500 shrink-0" />
                    <span>{hotel.contact.phone}</span>
                  </a>
                )}
                {hotel.contact?.email && (
                  <a href={`mailto:${hotel.contact.email}`}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors text-sm">
                    <FaEnvelope className="text-primary-500 shrink-0" />
                    <span className="truncate">{hotel.contact.email}</span>
                  </a>
                )}
                {hotel.contact?.website && (
                  <a href={`https://${hotel.contact.website}`} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors text-sm">
                    <FaGlobe className="text-primary-500 shrink-0" />
                    <span className="truncate">{hotel.contact.website}</span>
                  </a>
                )}
                {hotel.address && (
                  <div className="flex items-start gap-3 p-3 text-sm text-gray-600">
                    <FaMapMarkerAlt className="text-primary-500 shrink-0 mt-0.5" />
                    <span>{hotel.address}</span>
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
