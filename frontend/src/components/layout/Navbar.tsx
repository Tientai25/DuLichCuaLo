'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '@/lib/navigation';
import { FaBars, FaTimes, FaUser, FaHeart, FaCalendarAlt, FaChevronDown, FaPhone, FaMapMarkedAlt } from 'react-icons/fa';
import { MdHotel, MdRestaurant, MdTour, MdMiscellaneousServices } from 'react-icons/md';
import { useAuth } from '@/context/AuthContext';
import LanguageSwitcher from '@/components/LanguageSwitcher';

const navLinks = [
  { key: 'hotels', href: '/hotels', icon: MdHotel },
  { key: 'restaurants', href: '/restaurants', icon: MdRestaurant },
  { key: 'tours', href: '/tours', icon: MdTour },
  { key: 'services', href: '/services', icon: MdMiscellaneousServices },
  { key: 'nearby', href: '/nearby', icon: FaMapMarkedAlt },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();
  const t = useTranslations('nav');
  const pathname = usePathname();

  // Detect if we're on the homepage to use transparent navbar
  const isHomePage = /^\/[a-z]{2}\/?$/.test(pathname) || pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navBg = isHomePage && !scrolled
    ? 'bg-transparent'
    : 'bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100';

  const textColor = isHomePage && !scrolled ? 'text-white' : 'text-gray-700';
  const logoColor = isHomePage && !scrolled ? 'text-white' : 'text-primary-600';
  const logoSub = isHomePage && !scrolled ? 'text-white/80' : 'text-ocean-500';

  return (
    <nav className={`sticky top-0 z-50 transition-all duration-300 ${navBg}`}>
      {/* Top bar */}
      {(!isHomePage || scrolled) && (
        <div className="hidden md:block bg-primary-600 text-white text-xs py-1.5">
          <div className="container mx-auto px-4 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1"><FaPhone className="text-xs" /> +84 123 456 789</span>
              <span>📍 Cửa Lò, Nghệ An, Việt Nam</span>
            </div>
            <span>✨ Đặt phòng 24/7 — Hỗ trợ tận tâm</span>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-1 group">
            <div className={`text-2xl font-extrabold tracking-tight transition-colors duration-300 ${logoColor}`}>
              CuaLo
            </div>
            <div className={`text-2xl font-light tracking-wide transition-colors duration-300 ${logoSub}`}>
              Travel
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ key, href, icon: Icon }) => (
              <Link
                key={key}
                href={href}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-white/20 ${textColor}`}
              >
                <Icon className="text-base" />
                {t(key as any)}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-2">
            <LanguageSwitcher />

            {user ? (
              <>
                <Link
                  href="/favorites"
                  className={`p-2 rounded-lg hover:bg-white/20 transition-all ${textColor}`}
                  title={t('favorites')}
                >
                  <FaHeart className="text-lg" />
                </Link>
                <Link
                  href="/bookings"
                  className={`p-2 rounded-lg hover:bg-white/20 transition-all ${textColor}`}
                  title={t('bookings')}
                >
                  <FaCalendarAlt className="text-lg" />
                </Link>
                <div className="relative group">
                  <button
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl border transition-all duration-200 text-sm font-medium ${
                      isHomePage && !scrolled
                        ? 'border-white/40 text-white hover:bg-white/20'
                        : 'border-gray-200 text-gray-700 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="w-7 h-7 rounded-full overflow-hidden bg-primary-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
                      {user.avatar && !user.avatar.includes('cloudinary.com/demo') ? (
                        <Image src={user.avatar} alt={user.name} width={28} height={28} className="w-full h-full object-cover" />
                      ) : (
                        user.name?.charAt(0).toUpperCase()
                      )}
                    </div>
                    <span className="max-w-[100px] truncate">{user.name}</span>
                    <FaChevronDown className="text-xs opacity-60" />
                  </button>
                  <div className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-1 group-hover:translate-y-0">
                    <div className="px-4 py-2 border-b border-gray-100 mb-1">
                      <p className="text-xs text-gray-500">Đã đăng nhập với</p>
                      <p className="text-sm font-semibold text-gray-800 truncate">{user.email}</p>
                    </div>
                    <Link href="/profile" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary-600 transition-colors">
                      <FaUser className="text-xs" /> {t('profile')}
                    </Link>
                    <Link href="/favorites" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary-600 transition-colors">
                      <FaHeart className="text-xs" /> {t('favorites')}
                    </Link>
                    <Link href="/bookings" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary-600 transition-colors">
                      <FaCalendarAlt className="text-xs" /> {t('bookings')}
                    </Link>
                    {user.role === 'admin' && (
                      <Link href="/admin" className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary-600 transition-colors">
                        ⚙️ {t('admin')}
                      </Link>
                    )}
                    <div className="border-t border-gray-100 mt-1 pt-1">
                      <button
                        onClick={logout}
                        className="flex items-center gap-2 w-full px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors"
                      >
                        🚪 {t('logout')}
                      </button>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isHomePage && !scrolled
                      ? 'text-white hover:bg-white/20'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {t('login')}
                </Link>
                <Link
                  href="/register"
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    isHomePage && !scrolled
                      ? 'bg-white text-primary-600 hover:bg-white/90 shadow-md'
                      : 'bg-primary-600 text-white hover:bg-primary-700 shadow-sm'
                  }`}
                >
                  {t('register')}
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 rounded-lg transition-all ${textColor} hover:bg-white/20`}
          >
            {isOpen ? <FaTimes className="text-xl" /> : <FaBars className="text-xl" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-xl">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map(({ key, href, icon: Icon }) => (
              <Link
                key={key}
                href={href}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors font-medium"
                onClick={() => setIsOpen(false)}
              >
                <Icon className="text-lg text-primary-500" />
                {t(key as any)}
              </Link>
            ))}

            <div className="my-2 border-t border-gray-100 pt-2">
              <LanguageSwitcher />
            </div>

            {user ? (
              <>
                <Link href="/favorites" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors" onClick={() => setIsOpen(false)}>
                  <FaHeart className="text-primary-500" /> {t('favorites')}
                </Link>
                <Link href="/bookings" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors" onClick={() => setIsOpen(false)}>
                  <FaCalendarAlt className="text-primary-500" /> {t('bookings')}
                </Link>
                <Link href="/profile" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors" onClick={() => setIsOpen(false)}>
                  <FaUser className="text-primary-500" /> {t('profile')}
                </Link>
                {user.role === 'admin' && (
                  <Link href="/admin" className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors" onClick={() => setIsOpen(false)}>
                    ⚙️ {t('admin')}
                  </Link>
                )}
                <button
                  onClick={() => { logout(); setIsOpen(false); }}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-colors w-full text-left font-medium"
                >
                  🚪 {t('logout')}
                </button>
              </>
            ) : (
              <div className="flex gap-3 mt-2">
                <Link href="/login" className="flex-1 text-center py-2.5 rounded-xl border border-gray-200 text-gray-700 font-medium hover:bg-gray-50 transition-colors" onClick={() => setIsOpen(false)}>
                  {t('login')}
                </Link>
                <Link href="/register" className="flex-1 text-center py-2.5 rounded-xl bg-primary-600 text-white font-semibold hover:bg-primary-700 transition-colors" onClick={() => setIsOpen(false)}>
                  {t('register')}
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}

