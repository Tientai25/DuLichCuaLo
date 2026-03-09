'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { useAuth } from '@/context/AuthContext';
import { usersAPI, hotelsAPI, restaurantsAPI, toursAPI, servicesAPI } from '@/lib/api';
import HotelCard from '@/components/cards/HotelCard';
import RestaurantCard from '@/components/cards/RestaurantCard';
import TourCard from '@/components/cards/TourCard';
import ServiceCard from '@/components/cards/ServiceCard';
import { FaHeart } from 'react-icons/fa';

export default function FavoritesPage() {
  const t = useTranslations('favorites');
  const tc = useTranslations('common');
  const { user } = useAuth();
  const [favorites, setFavorites] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadFavorites();
    }
  }, [user]);

  const loadFavorites = async () => {
    try {
      const response = await usersAPI.getFavorites();
      const favs = response.data.data;

      // Load details for each favorite
      const detailedFavs = await Promise.all(
        favs.map(async (fav: any) => {
          try {
            let details;
            switch (fav.itemType) {
              case 'hotel':
                details = await hotelsAPI.getHotel(fav.itemId);
                break;
              case 'restaurant':
                details = await restaurantsAPI.getRestaurant(fav.itemId);
                break;
              case 'tour':
                details = await toursAPI.getTour(fav.itemId);
                break;
              case 'service':
                details = await servicesAPI.getService(fav.itemId);
                break;
            }
            return { ...fav, details: details?.data.data };
          } catch (error) {
            return null;
          }
        })
      );

      setFavorites(detailedFavs.filter((f) => f !== null));
    } catch (error) {
      console.error('Error loading favorites:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <FaHeart className="text-6xl text-gray-300 mx-auto mb-4" />
        <p className="text-xl">{t('loginRequired')}</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <p>{tc('loading')}</p>
      </div>
    );
  }

  // Group favorites by type
  const hotels = favorites.filter((f) => f.itemType === 'hotel');
  const restaurants = favorites.filter((f) => f.itemType === 'restaurant');
  const tours = favorites.filter((f) => f.itemType === 'tour');
  const services = favorites.filter((f) => f.itemType === 'service');

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8 flex items-center">
        <FaHeart className="text-red-500 mr-3" />
        {t('title')}
      </h1>

      {favorites.length === 0 ? (
        <div className="card p-12 text-center">
          <FaHeart className="text-6xl text-gray-300 mx-auto mb-4" />
          <p className="text-gray-600 text-lg">{t('empty')}</p>
          <p className="text-gray-500 mt-2">{t('emptySub')}</p>
        </div>
      ) : (
        <div className="space-y-12">
          {hotels.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold mb-6">{t('hotels')} ({hotels.length})</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {hotels.map((fav) => (
                  <HotelCard key={fav.itemId} hotel={fav.details} />
                ))}
              </div>
            </div>
          )}

          {restaurants.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold mb-6">{t('restaurants')} ({restaurants.length})</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {restaurants.map((fav) => (
                  <RestaurantCard key={fav.itemId} restaurant={fav.details} />
                ))}
              </div>
            </div>
          )}

          {tours.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold mb-6">{t('tours')} ({tours.length})</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tours.map((fav) => (
                  <TourCard key={fav.itemId} tour={fav.details} />
                ))}
              </div>
            </div>
          )}

          {services.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold mb-6">{t('services')} ({services.length})</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((fav) => (
                  <ServiceCard key={fav.itemId} service={fav.details} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
