'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { Link } from '@/lib/navigation';
import { FaStar, FaMapMarkerAlt, FaPhone, FaEnvelope, FaUsers, FaClock, FaArrowLeft, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import { toursAPI } from '@/lib/api';
import { Tour } from '@/types';

export default function TourDetailPage() {
  const params = useParams();
  const [tour, setTour] = useState<Tour | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      toursAPI.getTour(params.id as string)
        .then(res => setTour(res.data.data))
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

  if (!tour) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-gray-500 mb-4">Không tìm thấy tour</p>
        <Link href="/tours" className="btn-primary">Quay lại</Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Back */}
      <div className="container mx-auto px-4 pt-6">
        <Link href="/tours" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary-600 transition-colors">
          <FaArrowLeft /> Quay lại danh sách
        </Link>
      </div>

      {/* Images */}
      <div className="container mx-auto px-4 py-4">
        {tour.images?.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 rounded-2xl overflow-hidden">
            <div className="relative h-80">
              <Image src={tour.images[0].url} alt={tour.name} fill className="object-cover" />
            </div>
            {tour.images.length > 1 && (
              <div className="grid grid-cols-2 gap-3">
                {tour.images.slice(1, 5).map((img, i) => (
                  <div key={i} className="relative h-[152px]">
                    <Image src={img.url} alt={tour.name} fill className="object-cover rounded-lg" />
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="h-64 bg-gradient-to-br from-blue-100 to-teal-200 rounded-2xl flex items-center justify-center">
            <span className="text-6xl">🏖️</span>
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
                <h1 className="text-3xl font-bold text-gray-900">{tour.name}</h1>
                {tour.popular && <span className="badge bg-blue-100 text-blue-700">⭐ Phổ biến</span>}
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
                <span className="flex items-center gap-1">
                  <FaStar className="text-yellow-400" />
                  <strong className="text-gray-800">{tour.rating?.toFixed(1)}</strong>
                  <span>({tour.totalReviews} đánh giá)</span>
                </span>
                <span className="flex items-center gap-1">
                  <FaClock className="text-primary-500" />
                  {tour.duration?.value} {tour.duration?.unit === 'hours' ? 'giờ' : 'ngày'}
                </span>
                <span className="flex items-center gap-1">
                  <FaUsers className="text-primary-500" />
                  {tour.groupSize?.min}–{tour.groupSize?.max} người
                </span>
              </div>
              {tour.shortDescription && (
                <p className="text-gray-500 text-sm italic mb-3">{tour.shortDescription}</p>
              )}
              <p className="text-gray-600 leading-relaxed">{tour.description}</p>
            </div>

            {/* Itinerary */}
            {tour.itinerary?.length > 0 && (
              <div className="card p-6">
                <h2 className="text-xl font-bold mb-4">Lịch trình</h2>
                <div className="space-y-4">
                  {tour.itinerary.map((item, i) => (
                    <div key={i} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-xs font-bold shrink-0">
                          {i + 1}
                        </div>
                        {i < tour.itinerary.length - 1 && <div className="w-0.5 h-full bg-gray-200 mt-1" />}
                      </div>
                      <div className="pb-4">
                        <p className="text-xs text-primary-600 font-semibold">{item.time}</p>
                        <p className="font-medium text-gray-800">{item.activity}</p>
                        {item.location && <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5"><FaMapMarkerAlt className="text-xs" />{item.location}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Included / Excluded */}
            {(tour.included?.length > 0 || tour.excluded?.length > 0) && (
              <div className="card p-6">
                <h2 className="text-xl font-bold mb-4">Bao gồm / Không bao gồm</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {tour.included?.length > 0 && (
                    <div>
                      <h3 className="font-semibold text-green-700 mb-2">✅ Bao gồm</h3>
                      <ul className="space-y-1">
                        {tour.included.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                            <FaCheckCircle className="text-green-500 shrink-0 mt-0.5" /> {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {tour.excluded?.length > 0 && (
                    <div>
                      <h3 className="font-semibold text-red-600 mb-2">❌ Không bao gồm</h3>
                      <ul className="space-y-1">
                        {tour.excluded.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                            <FaTimesCircle className="text-red-400 shrink-0 mt-0.5" /> {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Meeting point */}
            {tour.meetingPoint?.address && (
              <div className="card p-6">
                <h2 className="text-xl font-bold mb-2">Điểm tập hợp</h2>
                <p className="flex items-start gap-2 text-gray-600 text-sm">
                  <FaMapMarkerAlt className="text-primary-500 shrink-0 mt-0.5" />
                  {tour.meetingPoint.address}
                </p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div>
            <div className="card p-6 sticky top-20 space-y-4">
              <div className="text-center py-3 bg-primary-50 rounded-xl">
                <p className="text-3xl font-bold text-primary-600">
                  {tour.price.toLocaleString('vi-VN')}đ
                </p>
                <p className="text-sm text-gray-500">mỗi người</p>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Thời gian</span>
                  <span className="font-medium">{tour.duration?.value} {tour.duration?.unit === 'hours' ? 'giờ' : 'ngày'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Nhóm</span>
                  <span className="font-medium">{tour.groupSize?.min}–{tour.groupSize?.max} người</span>
                </div>
              </div>

              <div className="border-t pt-4 space-y-2">
                {tour.contact?.phone && (
                  <a href={`tel:${tour.contact.phone}`}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors text-sm">
                    <FaPhone className="text-primary-500 shrink-0" />
                    <span>{tour.contact.phone}</span>
                  </a>
                )}
                {tour.contact?.email && (
                  <a href={`mailto:${tour.contact.email}`}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors text-sm">
                    <FaEnvelope className="text-primary-500 shrink-0" />
                    <span className="truncate">{tour.contact.email}</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
