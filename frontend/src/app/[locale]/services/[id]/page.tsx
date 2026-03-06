'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { Link } from '@/lib/navigation';
import { FaStar, FaMapMarkerAlt, FaPhone, FaEnvelope, FaArrowLeft, FaCheckCircle } from 'react-icons/fa';
import { servicesAPI } from '@/lib/api';
import { Service } from '@/types';

const SERVICE_TYPE_LABEL: Record<string, string> = {
  'motorbike': '🛵 Xe máy',
  'electric-car': '🚗 Xe điện',
  'photographer': '📷 Thợ ảnh',
  'equipment': '🏄 Thiết bị',
  'other': '🔧 Khác',
};

const UNIT_LABEL: Record<string, string> = {
  hour: 'giờ', day: 'ngày', session: 'buổi', item: 'cái',
};

export default function ServiceDetailPage() {
  const params = useParams();
  const [service, setService] = useState<Service | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      servicesAPI.getService(params.id as string)
        .then(res => setService(res.data.data))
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

  if (!service) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-gray-500 mb-4">Không tìm thấy dịch vụ</p>
        <Link href="/services" className="btn-primary">Quay lại</Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Back */}
      <div className="container mx-auto px-4 pt-6">
        <Link href="/services" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary-600 transition-colors">
          <FaArrowLeft /> Quay lại danh sách
        </Link>
      </div>

      {/* Images */}
      <div className="container mx-auto px-4 py-4">
        {service.images?.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 rounded-2xl overflow-hidden">
            <div className="relative h-80">
              <Image src={service.images[0].url} alt={service.name} fill className="object-cover" />
            </div>
            {service.images.length > 1 && (
              <div className="grid grid-cols-2 gap-3">
                {service.images.slice(1, 5).map((img, i) => (
                  <div key={i} className="relative h-[152px]">
                    <Image src={img.url} alt={service.name} fill className="object-cover rounded-lg" />
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="h-64 bg-gradient-to-br from-teal-100 to-cyan-200 rounded-2xl flex items-center justify-center">
            <span className="text-6xl">{SERVICE_TYPE_LABEL[service.serviceType]?.charAt(0) ?? '🔧'}</span>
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
                <h1 className="text-3xl font-bold text-gray-900">{service.name}</h1>
                <div className="flex gap-2 flex-wrap">
                  {service.popular && <span className="badge bg-teal-100 text-teal-700">⭐ Phổ biến</span>}
                  <span className={`badge ${service.availability ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                    {service.availability ? '✔ Có sẵn' : '✖ Hết'}
                  </span>
                </div>
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
                <span className="flex items-center gap-1">
                  <FaStar className="text-yellow-400" />
                  <strong className="text-gray-800">{service.rating?.toFixed(1)}</strong>
                  <span>({service.totalReviews} đánh giá)</span>
                </span>
                <span>{SERVICE_TYPE_LABEL[service.serviceType] || service.serviceType}</span>
                {service.address && (
                  <span className="flex items-center gap-1">
                    <FaMapMarkerAlt className="text-primary-500" /> {service.address}
                  </span>
                )}
              </div>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </div>

            {/* Specifications */}
            {service.specifications?.length > 0 && (
              <div className="card p-6">
                <h2 className="text-xl font-bold mb-4">Thông số kỹ thuật</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.specifications.map((spec, i) => (
                    <div key={i} className="flex justify-between py-2 border-b border-gray-100 text-sm">
                      <span className="text-gray-500">{spec.key}</span>
                      <span className="font-medium text-gray-800">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Terms */}
            {service.terms?.length > 0 && (
              <div className="card p-6">
                <h2 className="text-xl font-bold mb-4">Điều khoản sử dụng</h2>
                <ul className="space-y-2">
                  {service.terms.map((term, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                      <FaCheckCircle className="text-primary-500 shrink-0 mt-0.5" /> {term}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div>
            <div className="card p-6 sticky top-20 space-y-4">
              <div className="text-center py-3 bg-primary-50 rounded-xl">
                <p className="text-3xl font-bold text-primary-600">
                  {service.price?.amount.toLocaleString('vi-VN')}đ
                </p>
                <p className="text-sm text-gray-500">mỗi {UNIT_LABEL[service.price?.unit] || service.price?.unit}</p>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Số lượng còn</span>
                  <span className="font-medium">{service.quantity}</span>
                </div>
                {service.deposit?.required && (
                  <div className="flex justify-between">
                    <span className="text-gray-500">Đặt cọc</span>
                    <span className="font-medium text-orange-600">
                      {service.deposit.amount?.toLocaleString('vi-VN')}đ
                    </span>
                  </div>
                )}
              </div>

              <div className="border-t pt-4 space-y-2">
                {service.contact?.phone && (
                  <a href={`tel:${service.contact.phone}`}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors text-sm">
                    <FaPhone className="text-primary-500 shrink-0" />
                    <span>{service.contact.phone}</span>
                  </a>
                )}
                {service.contact?.email && (
                  <a href={`mailto:${service.contact.email}`}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors text-sm">
                    <FaEnvelope className="text-primary-500 shrink-0" />
                    <span className="truncate">{service.contact.email}</span>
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
