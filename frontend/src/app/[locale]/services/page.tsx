'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import ServiceCard from '@/components/cards/ServiceCard';
import { servicesAPI } from '@/lib/api';
import { Service } from '@/types';
import { FaFilter } from 'react-icons/fa';

export default function ServicesPage() {
  const t = useTranslations('services');
  const tc = useTranslations('common');
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    serviceType: '',
    minPrice: '',
    maxPrice: '',
    available: true,
  });

  useEffect(() => {
    loadServices();
  }, [filters]);

  const loadServices = async () => {
    try {
      const params: any = {};
      if (filters.serviceType) params.serviceType = filters.serviceType;
      if (filters.minPrice) params.minPrice = filters.minPrice;
      if (filters.maxPrice) params.maxPrice = filters.maxPrice;
      if (filters.available) params.available = 'true';

      const response = await servicesAPI.getServices(params);
      setServices(response.data.data);
    } catch (error) {
      console.error('Error loading services:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-8">{t('title')}</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters */}
        <div className="lg:col-span-1">
          <div className="card p-6">
            <h2 className="text-xl font-bold mb-4 flex items-center">
              <FaFilter className="mr-2" />
              {t('filters.title')}
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">{t('filters.type')}</label>
                <select
                  value={filters.serviceType}
                  onChange={(e) => setFilters({ ...filters, serviceType: e.target.value })}
                  className="input-field"
                >
                  <option value="">{t('filters.allTypes')}</option>
                  <option value="motorbike">{t('filters.motorbike')}</option>
                  <option value="electric-car">{t('filters.electricCar')}</option>
                  <option value="photographer">{t('filters.photographer')}</option>
                  <option value="equipment">{t('filters.equipment')}</option>
                  <option value="other">{t('filters.other')}</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">{tc('minPrice')} (₫)</label>
                <input
                  type="number"
                  value={filters.minPrice}
                  onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                  className="input-field"
                  placeholder="0"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">{tc('maxPrice')} (₫)</label>
                <input
                  type="number"
                  value={filters.maxPrice}
                  onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                  className="input-field"
                  placeholder="5000000"
                />
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="available"
                  checked={filters.available}
                  onChange={(e) => setFilters({ ...filters, available: e.target.checked })}
                  className="mr-2"
                />
                <label htmlFor="available" className="text-sm font-medium">
                  {t('filters.availableOnly')}
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Services Grid */}
        <div className="lg:col-span-3">
          {loading ? (
            <div className="text-center">{tc('loading')}</div>
          ) : services.length === 0 ? (
            <div className="text-center text-gray-600">
              <p>{t('noResults')}</p>
              <p className="text-sm mt-1">{t('tryAdjusting')}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service) => (
                <ServiceCard key={service._id} service={service} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
