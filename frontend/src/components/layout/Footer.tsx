import Link from 'next/link';
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube, FaPhone, FaEnvelope, FaMapMarkerAlt, FaArrowRight } from 'react-icons/fa';
import { MdHotel, MdRestaurant, MdTour, MdMiscellaneousServices } from 'react-icons/md';

const quickLinks = [
  { href: '/hotels', label: 'Khách Sạn', icon: MdHotel },
  { href: '/restaurants', label: 'Nhà Hàng', icon: MdRestaurant },
  { href: '/tours', label: 'Tour Du Lịch', icon: MdTour },
  { href: '/services', label: 'Dịch Vụ', icon: MdMiscellaneousServices },
];

const supportLinks = [
  { href: '/about', label: 'Về Chúng Tôi' },
  { href: '/contact', label: 'Liên Hệ' },
  { href: '/faq', label: 'Câu Hỏi Thường Gặp' },
  { href: '/terms', label: 'Điều Khoản Dịch Vụ' },
  { href: '/privacy', label: 'Chính Sách Bảo Mật' },
];

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400">
      {/* Newsletter strip */}
      <div className="bg-gradient-to-r from-primary-700 to-ocean-600">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-white font-bold text-xl mb-1">Nhận ưu đãi độc quyền</h3>
              <p className="text-white/70 text-sm">Đăng ký nhận bản tin để không bỏ lỡ deal hấp dẫn nhất</p>
            </div>
            <div className="flex w-full md:w-auto gap-2">
              <input
                type="email"
                placeholder="Email của bạn..."
                className="flex-1 md:w-72 px-4 py-2.5 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/60 focus:outline-none focus:bg-white/30 text-sm"
              />
              <button className="bg-white text-primary-700 px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-gray-100 transition-colors flex items-center gap-1.5 whitespace-nowrap">
                Đăng ký <FaArrowRight className="text-xs" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="container mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <span className="text-2xl font-extrabold text-white">CuaLo</span>
              <span className="text-2xl font-light text-primary-400">Travel</span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              Nền tảng du lịch hàng đầu tại biển Cửa Lò — Khám phá khách sạn, nhà hàng, tour và dịch vụ tốt nhất Nghệ An.
            </p>
            <div className="flex gap-3">
              {[
                { icon: FaFacebook, href: '#', color: 'hover:bg-[#1877f2]' },
                { icon: FaInstagram, href: '#', color: 'hover:bg-gradient-to-tr hover:from-purple-600 hover:to-orange-400' },
                { icon: FaTwitter, href: '#', color: 'hover:bg-[#1da1f2]' },
                { icon: FaYoutube, href: '#', color: 'hover:bg-[#ff0000]' },
              ].map(({ icon: Icon, href, color }) => (
                <a
                  key={href + Icon.name}
                  href={href}
                  className={`w-9 h-9 rounded-xl bg-gray-800 flex items-center justify-center text-gray-400 hover:text-white transition-all ${color}`}
                >
                  <Icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Khám Phá</h4>
            <ul className="space-y-3">
              {quickLinks.map(({ href, label, icon: Icon }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="flex items-center gap-2.5 text-sm hover:text-white hover:translate-x-1 transition-all group"
                  >
                    <Icon className="text-primary-500 group-hover:text-primary-400 text-base" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Hỗ Trợ</h4>
            <ul className="space-y-3">
              {supportLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm hover:text-white hover:translate-x-1 transition-all flex items-center gap-2"
                  >
                    <FaArrowRight className="text-[10px] text-gray-600 group-hover:text-primary-400" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-sm uppercase tracking-wider">Liên Hệ</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center flex-shrink-0">
                  <FaMapMarkerAlt className="text-primary-400 text-xs" />
                </div>
                <span className="leading-relaxed">Bãi Biển Cửa Lò, Nghệ An, Việt Nam</span>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center flex-shrink-0">
                  <FaPhone className="text-primary-400 text-xs" />
                </div>
                <a href="tel:+84 865 798 099" className="hover:text-white transition-colors">+84 123 456 789</a>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gray-800 flex items-center justify-center flex-shrink-0">
                  <FaEnvelope className="text-primary-400 text-xs" />
                </div>
                <a href="mailto:info@cualotravel.com" className="hover:text-white transition-colors">info@cualotravel.com</a>
              </li>
            </ul>

            {/* Trust badges */}
            <div className="mt-6 flex gap-2">
              {['🔒 Bảo mật SSL', '✅ Đặt chỗ an toàn'].map((badge) => (
                <span key={badge} className="text-xs bg-gray-800 px-2.5 py-1 rounded-lg text-gray-400">{badge}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-gray-600">
          <p>&copy; {new Date().getFullYear()} CuaLo Travel. Bảo lưu mọi quyền.</p>
          <div className="flex gap-4">
            <Link href="/terms" className="hover:text-gray-400 transition-colors">Điều khoản</Link>
            <Link href="/privacy" className="hover:text-gray-400 transition-colors">Bảo mật</Link>
            <Link href="/sitemap" className="hover:text-gray-400 transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

