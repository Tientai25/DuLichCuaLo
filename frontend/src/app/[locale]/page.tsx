'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import {
  FaSearch, FaHotel, FaUtensils, FaMapMarkedAlt, FaCar,
  FaStar, FaArrowRight, FaShieldAlt, FaHeadset, FaTag, FaCheckCircle,
} from 'react-icons/fa';
import HotelCard from '@/components/cards/HotelCard';
import RestaurantCard from '@/components/cards/RestaurantCard';
import TourCard from '@/components/cards/TourCard';
import ServiceCard from '@/components/cards/ServiceCard';
import { hotelsAPI, restaurantsAPI, toursAPI, servicesAPI } from '@/lib/api';
import { Hotel, Restaurant, Tour, Service } from '@/types';

const SkeletonCard = () => (
  <div className="card overflow-hidden">
    <div className="skeleton-shimmer h-48 w-full rounded-t-2xl" />
    <div className="p-4 space-y-3">
      <div className="skeleton-shimmer h-4 rounded-full w-3/4" />
      <div className="skeleton-shimmer h-3 rounded-full w-1/2" />
      <div className="skeleton-shimmer h-3 rounded-full w-2/3" />
    </div>
  </div>
);

const SectionHeader = ({ title, link }: { title: string; link: string }) => {
  const t = useTranslations('home');
  return (
    <div className="flex justify-between items-end mb-8">
      <div>
        <h2 className="section-title">{title}</h2>
        <div className="h-1 w-12 bg-gradient-to-r from-primary-500 to-ocean-400 rounded-full mt-2" />
      </div>
      <Link
        href={link}
        className="flex items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors group"
      >
        {t('sections.viewAll')}
        <FaArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
      </Link>
    </div>
  );
};

export default function HomePage() {
  const t = useTranslations('home');
  const [hotels, setHotels] = useState<Hotel[]>([]);
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [tours, setTours] = useState<Tour[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('hotels');

  useEffect(() => {
    loadFeaturedContent();
  }, []);

  const loadFeaturedContent = async () => {
    try {
      const [hotelsRes, restaurantsRes, toursRes, servicesRes] = await Promise.all([
        hotelsAPI.getHotels({ featured: 'true', limit: 4 }),
        restaurantsAPI.getRestaurants({ popular: 'true', limit: 4 }),
        toursAPI.getTours({ popular: 'true', limit: 4 }),
        servicesAPI.getServices({ limit: 4 }),
      ]);
      setHotels(hotelsRes.data.data);
      setRestaurants(restaurantsRes.data.data);
      setTours(toursRes.data.data);
      setServices(servicesRes.data.data);
    } catch (error) {
      console.error('Error loading content:', error);
    } finally {
      setLoading(false);
    }
  };

  const searchTabs = [
    { key: 'hotels', label: t('quickLinks.hotels'), icon: FaHotel, href: '/hotels' },
    { key: 'restaurants', label: t('quickLinks.restaurants'), icon: FaUtensils, href: '/restaurants' },
    { key: 'tours', label: t('quickLinks.tours'), icon: FaMapMarkedAlt, href: '/tours' },
    { key: 'services', label: t('quickLinks.services'), icon: FaCar, href: '/services' },
  ];

  const activeTabData = searchTabs.find((tab) => tab.key === activeTab);

  return (
    <div className="bg-gray-50">
      {/* ─────────── HERO ─────────── */}
      <section
        className="relative min-h-[620px] flex flex-col items-center justify-center text-white overflow-hidden"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1559827260-dc66d52bef19?q=80&w=2070)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/60" />

        <div className="relative z-10 text-center px-4 w-full max-w-4xl mx-auto animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 text-white text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            ✨ Điểm đến hàng đầu Nghệ An
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-4 leading-tight">
            {t('hero.title')}
          </h1>
          <p className="text-lg md:text-xl text-white/85 mb-10 max-w-xl mx-auto">
            {t('hero.subtitle')}
          </p>

          {/* Search Widget */}
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden max-w-3xl mx-auto">
            {/* Tabs */}
            <div className="flex border-b border-gray-100">
              {searchTabs.map(({ key, label, icon: Icon }) => (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-3 text-sm font-semibold transition-colors border-b-2 ${
                    activeTab === key
                      ? 'border-primary-500 text-primary-600 bg-primary-50'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Icon className="text-sm" />
                  <span className="hidden sm:inline">{label}</span>
                </button>
              ))}
            </div>
            {/* Search bar */}
            <div className="flex gap-3 p-4">
              <div className="flex-1 relative">
                <FaSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('hero.search')}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent"
                />
              </div>
              <Link
                href={`${activeTabData?.href}${searchQuery ? `?q=${encodeURIComponent(searchQuery)}` : ''}`}
                className="bg-gradient-to-r from-primary-500 to-primary-700 text-white px-6 py-3 rounded-xl font-semibold text-sm hover:from-primary-600 hover:to-primary-800 transition-all shadow-md hover:shadow-lg flex items-center gap-2 whitespace-nowrap"
              >
                <FaSearch className="text-xs" />
                Tìm kiếm
              </Link>
            </div>
          </div>
        </div>

        {/* Wave bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" preserveAspectRatio="none" className="w-full h-12 fill-gray-50">
            <path d="M0,60 C360,0 1080,60 1440,0 L1440,60 Z" />
          </svg>
        </div>
      </section>

      {/* ─────────── STATS ─────────── */}
      <section className="py-10 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: '200+', label: 'Khách sạn', color: 'text-primary-600' },
              { value: '150+', label: 'Nhà hàng', color: 'text-orange-500' },
              { value: '80+', label: 'Tour hấp dẫn', color: 'text-green-500' },
              { value: '50K+', label: 'Khách hài lòng', color: 'text-purple-500' },
            ].map(({ value, label, color }) => (
              <div key={label} className="card p-6 text-center">
                <div className={`text-3xl font-extrabold ${color}`}>{value}</div>
                <div className="text-sm text-gray-500 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────── QUICK LINKS ─────────── */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { href: '/hotels', icon: FaHotel, label: t('quickLinks.hotels'), desc: t('quickLinks.hotelsDesc'), gradient: 'from-blue-500 to-primary-600' },
              { href: '/restaurants', icon: FaUtensils, label: t('quickLinks.restaurants'), desc: t('quickLinks.restaurantsDesc'), gradient: 'from-orange-400 to-red-500' },
              { href: '/tours', icon: FaMapMarkedAlt, label: t('quickLinks.tours'), desc: t('quickLinks.toursDesc'), gradient: 'from-green-400 to-teal-600' },
              { href: '/services', icon: FaCar, label: t('quickLinks.services'), desc: t('quickLinks.servicesDesc'), gradient: 'from-purple-400 to-pink-500' },
            ].map(({ href, icon: Icon, label, desc, gradient }) => (
              <Link
                key={href}
                href={href}
                className="group card card-hover p-6 text-center"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-md`}>
                  <Icon className="text-2xl text-white" />
                </div>
                <h3 className="font-bold text-gray-800 mb-1">{label}</h3>
                <p className="text-xs text-gray-500">{desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────── FEATURED HOTELS ─────────── */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <SectionHeader title={t('sections.featuredHotels')} link="/hotels" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
              : hotels.map((hotel) => <HotelCard key={hotel._id} hotel={hotel} />)}
          </div>
        </div>
      </section>

      {/* ─────────── WHY CHOOSE US ─────────── */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title">Tại Sao Chọn CuaLo Travel?</h2>
            <p className="section-subtitle mt-2 max-w-xl mx-auto">Chúng tôi mang đến trải nghiệm du lịch hoàn hảo với dịch vụ tận tâm nhất</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: FaShieldAlt, title: 'Đặt Chỗ An Toàn', desc: 'Thanh toán bảo mật, xác nhận ngay lập tức. Yên tâm 100%', color: 'text-primary-600', bg: 'bg-primary-50' },
              { icon: FaTag, title: 'Giá Tốt Nhất', desc: 'Cam kết giá tốt nhất thị trường, không phí ẩn, hoàn tiền nếu tìm được giá rẻ hơn', color: 'text-orange-500', bg: 'bg-orange-50' },
              { icon: FaHeadset, title: 'Hỗ Trợ 24/7', desc: 'Đội ngũ hỗ trợ luôn sẵn sàng giải đáp mọi thắc mắc của bạn bất cứ lúc nào', color: 'text-green-600', bg: 'bg-green-50' },
            ].map(({ icon: Icon, title, desc, color, bg }) => (
              <div key={title} className="card p-8 text-center group card-hover">
                <div className={`w-16 h-16 ${bg} rounded-2xl flex items-center justify-center mx-auto mb-5`}>
                  <Icon className={`text-2xl ${color}`} />
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-3">{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────── POPULAR RESTAURANTS ─────────── */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <SectionHeader title={t('sections.popularRestaurants')} link="/restaurants" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
              : restaurants.map((r) => <RestaurantCard key={r._id} restaurant={r} />)}
          </div>
        </div>
      </section>

      {/* ─────────── POPULAR TOURS ─────────── */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeader title={t('sections.popularTours')} link="/tours" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
              : tours.map((tour) => <TourCard key={tour._id} tour={tour} />)}
          </div>
        </div>
      </section>

      {/* ─────────── SERVICES ─────────── */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <SectionHeader title={t('sections.availableServices')} link="/services" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {loading
              ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
              : services.map((s) => <ServiceCard key={s._id} service={s} />)}
          </div>
        </div>
      </section>

      {/* ─────────── CTA ─────────── */}
      <section className="relative py-24 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900/90 to-ocean-800/80" />
        <div className="relative z-10 container mx-auto px-4 text-center text-white">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4">{t('cta.title')}</h2>
            <p className="text-lg text-white/80 mb-8">{t('cta.subtitle')}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/register"
                className="bg-white text-primary-700 px-8 py-3.5 rounded-2xl font-bold text-base hover:bg-gray-50 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
              >
                {t('cta.button')}
              </Link>
              <Link
                href="/tours"
                className="border-2 border-white/60 text-white px-8 py-3.5 rounded-2xl font-semibold text-base hover:bg-white/10 transition-all"
              >
                Xem Tour Ngay
              </Link>
            </div>
            <div className="flex items-center justify-center gap-6 mt-10 text-sm text-white/70">
              <span className="flex items-center gap-1.5"><FaCheckCircle className="text-green-400" /> Đặt nhanh</span>
              <span className="flex items-center gap-1.5"><FaCheckCircle className="text-green-400" /> Hủy miễn phí</span>
              <span className="flex items-center gap-1.5"><FaCheckCircle className="text-green-400" /> Giá tốt nhất</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

