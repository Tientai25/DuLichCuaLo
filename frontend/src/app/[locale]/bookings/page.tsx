'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { bookingsAPI } from '@/lib/api';
import { Booking } from '@/types';
import { format } from 'date-fns';

export default function BookingsPage() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadBookings();
    }
  }, [user]);

  const loadBookings = async () => {
    try {
      const response = await bookingsAPI.getBookings();
      setBookings(response.data.data);
    } catch (error) {
      console.error('Error loading bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <p>Vui lòng đăng nhập để xem đặt phòng</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <p>Đang tải...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">Đặt phòng của tôi</h1>

      {bookings.length === 0 ? (
        <div className="card p-12 text-center">
          <p className="text-gray-600 text-lg">Bạn chưa có đặt phòng nào</p>
          <p className="text-gray-500 mt-2">Hãy khám phá và đặt trải nghiệm ưa thích của bạn!</p>
        </div>
      ) : (
        <div className="space-y-6">
          {bookings.map((booking) => (
            <div key={booking._id} className="card p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold">{booking.itemName}</h3>
                  <p className="text-gray-600 capitalize">{booking.itemType}</p>
                </div>
                <span
                  className={`px-4 py-1 rounded-full text-sm font-semibold ${
                    booking.status === 'confirmed'
                      ? 'bg-green-100 text-green-800'
                      : booking.status === 'pending'
                      ? 'bg-yellow-100 text-yellow-800'
                      : booking.status === 'cancelled'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  {booking.status}
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <p className="text-sm text-gray-600">Ngày đặt</p>
                  <p className="font-semibold">{format(new Date(booking.bookingDate), 'dd/MM/yyyy')}</p>
                </div>
                {booking.checkIn && (
                  <div>
                    <p className="text-sm text-gray-600">Nhận phòng</p>
                    <p className="font-semibold">{format(new Date(booking.checkIn), 'dd/MM/yyyy')}</p>
                  </div>
                )}
                <div>
                  <p className="text-sm text-gray-600">Số khách</p>
                  <p className="font-semibold">{booking.numberOfGuests}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Tổng tiền</p>
                  <p className="font-semibold text-primary-600">{booking.totalPrice?.toLocaleString('vi-VN')}₫</p>
                </div>
              </div>

              <div className="flex gap-4">
                <button className="btn-secondary">Xem chi tiết</button>
                {booking.status === 'pending' && (
                  <button className="text-red-600 hover:text-red-700">Hủy đặt phòng</button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
