'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { FaHotel, FaUtensils, FaMapMarkedAlt, FaCar, FaUsers, FaStar } from 'react-icons/fa';
import { hotelsAPI, restaurantsAPI, toursAPI, servicesAPI, bookingsAPI, usersAPI } from '@/lib/api';

export default function AdminDashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState({
    hotels: 0,
    restaurants: 0,
    tours: 0,
    services: 0,
    bookings: 0,
    users: 0,
  });
  const [dataLoading, setDataLoading] = useState(true);

  useEffect(() => {
    if (!loading) {
      if (!user || user.role !== 'admin') {
        router.push('/');
      } else {
        loadStats();
      }
    }
  }, [user, loading, router]);

  const loadStats = async () => {
    try {
      const [hotels, restaurants, tours, services, bookings, users] = await Promise.all([
        hotelsAPI.getHotels({ limit: 1000 }),
        restaurantsAPI.getRestaurants({ limit: 1000 }),
        toursAPI.getTours({ limit: 1000 }),
        servicesAPI.getServices({ limit: 1000 }),
        bookingsAPI.getBookings(),
        usersAPI.getUsers(),
      ]);

      setStats({
        hotels: hotels.data.total || hotels.data.data.length,
        restaurants: restaurants.data.total || restaurants.data.data.length,
        tours: tours.data.total || tours.data.data.length,
        services: services.data.total || services.data.data.length,
        bookings: bookings.data.data.length,
        users: users.data.data.length,
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setDataLoading(false);
    }
  };

  if (loading || dataLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8">Admin Dashboard</h1>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">Hotels</p>
                <p className="text-3xl font-bold">{stats.hotels}</p>
              </div>
              <FaHotel className="text-4xl text-primary-600" />
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">Restaurants</p>
                <p className="text-3xl font-bold">{stats.restaurants}</p>
              </div>
              <FaUtensils className="text-4xl text-ocean-600" />
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">Tours</p>
                <p className="text-3xl font-bold">{stats.tours}</p>
              </div>
              <FaMapMarkedAlt className="text-4xl text-primary-600" />
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">Services</p>
                <p className="text-3xl font-bold">{stats.services}</p>
              </div>
              <FaCar className="text-4xl text-ocean-600" />
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">Total Bookings</p>
                <p className="text-3xl font-bold">{stats.bookings}</p>
              </div>
              <FaStar className="text-4xl text-yellow-500" />
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 mb-1">Registered Users</p>
                <p className="text-3xl font-bold">{stats.users}</p>
              </div>
              <FaUsers className="text-4xl text-primary-600" />
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card p-6">
          <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className="btn-primary">Add Hotel</button>
            <button className="btn-primary">Add Restaurant</button>
            <button className="btn-primary">Add Tour</button>
            <button className="btn-primary">Add Service</button>
          </div>
        </div>

        {/* Info */}
        <div className="mt-8 card p-6">
          <h2 className="text-xl font-bold mb-4">Admin Features</h2>
          <ul className="space-y-2 text-gray-700">
            <li>✅ View all hotels, restaurants, tours, and services</li>
            <li>✅ Create, update, and delete content</li>
            <li>✅ Manage user bookings</li>
            <li>✅ Approve or reject reviews</li>
            <li>✅ View user analytics</li>
          </ul>
          <p className="mt-4 text-sm text-gray-600">
            This is a simplified admin dashboard. In production, you would implement full CRUD operations
            for each resource type, advanced filtering, and detailed analytics.
          </p>
        </div>
      </div>
    </div>
  );
}
