/**
 * Seed script: Lấy dữ liệu thực từ OpenStreetMap + dữ liệu khách sạn/nhà hàng Cửa Lò
 * Chạy: node database/seed-cualo.js
 */

const mongoose = require('mongoose');
const https = require('https');
const dotenv = require('dotenv');
dotenv.config();

const User    = require('../models/User');
const Hotel   = require('../models/Hotel');
const Restaurant = require('../models/Restaurant');
const Tour    = require('../models/Tour');
const Service = require('../models/Service');

// ── Helpers ────────────────────────────────────────────────────────────────

function httpsGet(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'CuaLo-Travel-App/1.0' } }, (res) => {
      let data = '';
      res.on('data', c => { data += c; });
      res.on('end', () => {
        try { resolve(JSON.parse(data)); }
        catch (e) { reject(new Error('JSON parse error: ' + e.message)); }
      });
    }).on('error', reject);
  });
}

/**
 * Truy vấn OpenStreetMap Overpass API
 * Bounding box Cửa Lò: south=18.77, west=105.68, north=18.84, east=105.75
 */
async function fetchFromOSM(amenityType) {
  const bbox = '18.77,105.68,18.84,105.75';
  const query = `[out:json][timeout:30];(node["${amenityType}"](${bbox});way["${amenityType}"](${bbox}););out body;>;out skel qt;`;
  const url = `https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`;

  console.log(`🌐 Fetching OSM data: ${amenityType}...`);
  try {
    const result = await httpsGet(url);
    return result.elements || [];
  } catch (err) {
    console.log(`⚠️  OSM fetch failed (${err.message}), dùng dữ liệu fallback`);
    return [];
  }
}

function osmToCoords(el) {
  if (el.type === 'node') return [el.lon, el.lat];
  if (el.center)          return [el.center.lon, el.center.lat];
  return [105.703, 18.800]; // fallback trung tâm Cửa Lò
}

function img(seed) {
  return `https://picsum.photos/seed/${seed}/800/600`;
}

// ── Dữ liệu thực khách sạn Cửa Lò (fallback + bổ sung OSM) ───────────────

const HOTELS_FALLBACK = [
  {
    name: 'Khách sạn Sài Gòn - Cửa Lò',
    description: 'Khách sạn 4 sao nổi tiếng nhất Cửa Lò, toạ lạc ngay trên bãi biển. Có hồ bơi ngoài trời, spa, nhà hàng hải sản và phòng view biển.',
    address: 'Khối 6, Nghi Tân, Cửa Lò, Nghệ An',
    location: { type: 'Point', coordinates: [105.7108, 18.8075] },
    distanceFromBeach: 0,
    pricePerNight: 1200000,
    rating: 4.7,
    totalReviews: 412,
    images: [
      { url: img('saigoncualo1'), publicId: 'saigon1' },
      { url: img('saigoncualo2'), publicId: 'saigon2' },
    ],
    amenities: ['WiFi', 'Hồ bơi', 'Nhà hàng', 'Bar', 'Spa', 'Gym', 'Đỗ xe', 'Phòng tắm biển'],
    roomTypes: [
      { name: 'Phòng Superior View Biển', description: 'Phòng nhìn thẳng ra biển', price: 1200000, capacity: 2, available: true },
      { name: 'Phòng Deluxe', description: 'Phòng cao cấp rộng rãi', price: 1800000, capacity: 2, available: true },
      { name: 'Suite Gia Đình', description: 'Suite 2 phòng ngủ cho gia đình', price: 3500000, capacity: 4, available: true },
    ],
    contact: { phone: '0238 3955 999', email: 'saigoncualo@saigontourist.net', website: 'www.saigoncualotourist.com.vn' },
    featured: true,
    active: true,
  },
  {
    name: 'Bãi Lữ Resort',
    description: 'Resort 4 sao ẩn mình trong khu rừng thông yên tĩnh, cách bãi biển Bãi Lữ 200m. Không gian xanh mát, phù hợp nghỉ dưỡng và tổ chức sự kiện.',
    address: 'Bãi Lữ, Nghi Yên, Nghi Lộc, Nghệ An',
    location: { type: 'Point', coordinates: [105.6892, 18.8234] },
    distanceFromBeach: 200,
    pricePerNight: 1500000,
    rating: 4.5,
    totalReviews: 287,
    images: [
      { url: img('bailuresort1'), publicId: 'bailuresort1' },
      { url: img('bailuresort2'), publicId: 'bailuresort2' },
    ],
    amenities: ['WiFi', 'Hồ bơi', 'Nhà hàng', 'Spa', 'Tennis', 'Đỗ xe', 'Dịch vụ xe đưa đón'],
    roomTypes: [
      { name: 'Bungalow View Rừng', description: 'Bungalow độc lập trong rừng thông', price: 1500000, capacity: 2, available: true },
      { name: 'Phòng Deluxe View Biển', description: 'Phòng nhìn ra biển xa', price: 2000000, capacity: 2, available: true },
    ],
    contact: { phone: '0238 3621 888', email: 'info@bailuresort.com.vn', website: 'www.bailuresort.com.vn' },
    featured: true,
    active: true,
  },
  {
    name: 'Golf Hotel Cửa Lò',
    description: 'Khách sạn 3 sao với vị trí đắc địa ngay trung tâm Cửa Lò. Gần biển, gần chợ hải sản và các khu vui chơi. Phòng ốc sạch sẽ, phục vụ tận tình.',
    address: 'Bình Minh, Nghi Tân, Cửa Lò, Nghệ An',
    location: { type: 'Point', coordinates: [105.7052, 18.8018] },
    distanceFromBeach: 80,
    pricePerNight: 650000,
    rating: 4.3,
    totalReviews: 356,
    images: [
      { url: img('golfhotelcualo1'), publicId: 'golf1' },
    ],
    amenities: ['WiFi', 'Nhà hàng', 'Đỗ xe', 'Điều hoà', 'Lễ tân 24/7'],
    roomTypes: [
      { name: 'Phòng Standard', description: 'Phòng tiêu chuẩn 2 người', price: 650000, capacity: 2, available: true },
      { name: 'Phòng Superior', description: 'Phòng cao cấp hơn', price: 850000, capacity: 2, available: true },
    ],
    contact: { phone: '0238 3955 888', email: 'golfhotelcualo@gmail.com' },
    featured: true,
    active: true,
  },
  {
    name: 'Khách sạn Thiên Phú',
    description: 'Khách sạn gia đình với dịch vụ thân thiện, giá tốt. Cách bãi biển 3 phút đi bộ. Cho thuê xe máy, xe đạp khám phá Cửa Lò.',
    address: 'Khối 7, Nghi Tân, Cửa Lò, Nghệ An',
    location: { type: 'Point', coordinates: [105.7063, 18.8030] },
    distanceFromBeach: 120,
    pricePerNight: 400000,
    rating: 4.2,
    totalReviews: 198,
    images: [
      { url: img('thienphu1'), publicId: 'thienphu1' },
    ],
    amenities: ['WiFi', 'Điều hoà', 'Đỗ xe', 'Cho thuê xe máy'],
    roomTypes: [
      { name: 'Phòng Đôi', description: 'Phòng 2 giường đơn', price: 400000, capacity: 2, available: true },
      { name: 'Phòng Gia Đình', description: 'Phòng lớn cho gia đình', price: 600000, capacity: 4, available: true },
    ],
    contact: { phone: '0238 3955 777' },
    featured: false,
    active: true,
  },
  {
    name: 'Phương Đông Hotel',
    description: 'Khách sạn 3 sao view biển, nằm ngay mặt đường Bình Minh. Mọi phòng đều có ban công nhìn ra biển hoặc thành phố.',
    address: '12 Bình Minh, Nghi Tân, Cửa Lò, Nghệ An',
    location: { type: 'Point', coordinates: [105.7089, 18.8052] },
    distanceFromBeach: 30,
    pricePerNight: 800000,
    rating: 4.4,
    totalReviews: 243,
    images: [
      { url: img('phuongdong1'), publicId: 'phuongdong1' },
      { url: img('phuongdong2'), publicId: 'phuongdong2' },
    ],
    amenities: ['WiFi', 'Nhà hàng', 'Đỗ xe', 'Điều hoà', 'Ban công view biển'],
    roomTypes: [
      { name: 'Phòng View Biển', description: 'Ban công nhìn thẳng ra biển', price: 900000, capacity: 2, available: true },
      { name: 'Phòng Thường', description: 'Phòng tiêu chuẩn', price: 700000, capacity: 2, available: true },
    ],
    contact: { phone: '0238 3956 666', email: 'phuongdongcualo@gmail.com' },
    featured: true,
    active: true,
  },
  {
    name: 'Bạch Ngọc Hotel',
    description: 'Khách sạn mini ấm cúng gần chợ Cửa Lò. Phòng sạch, giá rẻ, phù hợp du lịch bụi. Có bãi đỗ xe riêng.',
    address: 'Khối 4, Nghi Hải, Cửa Lò, Nghệ An',
    location: { type: 'Point', coordinates: [105.7041, 18.7998] },
    distanceFromBeach: 200,
    pricePerNight: 280000,
    rating: 4.0,
    totalReviews: 134,
    images: [
      { url: img('bachngoc1'), publicId: 'bachngoc1' },
    ],
    amenities: ['WiFi', 'Điều hoà', 'Đỗ xe'],
    roomTypes: [
      { name: 'Phòng Tiêu Chuẩn', description: 'Phòng sạch giá rẻ', price: 280000, capacity: 2, available: true },
    ],
    contact: { phone: '0238 3954 555' },
    featured: false,
    active: true,
  },
  {
    name: 'Khách sạn Đại Dương (Ocean Hotel)',
    description: 'Khách sạn mới xây với cơ sở vật chất hiện đại. Phòng rộng rãi, thiết kế theo phong cách biển. Có hồ bơi tầng thượng.',
    address: '8 Nguyễn Sỹ Sách, Nghi Tân, Cửa Lò, Nghệ An',
    location: { type: 'Point', coordinates: [105.7075, 18.8042] },
    distanceFromBeach: 60,
    pricePerNight: 1100000,
    rating: 4.6,
    totalReviews: 178,
    images: [
      { url: img('daiduong1'), publicId: 'daiduong1' },
      { url: img('daiduong2'), publicId: 'daiduong2' },
    ],
    amenities: ['WiFi', 'Hồ bơi tầng thượng', 'Nhà hàng', 'Bar', 'Điều hoà', 'Đỗ xe', 'Gym'],
    roomTypes: [
      { name: 'Phòng Deluxe', description: 'Thiết kế biển hiện đại', price: 1100000, capacity: 2, available: true },
      { name: 'Suite Biển', description: 'Suite cao cấp view biển', price: 2200000, capacity: 2, available: true },
    ],
    contact: { phone: '0238 3957 999', email: 'oceanhotelcualo@gmail.com' },
    featured: true,
    active: true,
  },
  {
    name: 'Nhà Nghỉ Minh Trí',
    description: 'Nhà nghỉ bình dân gần bãi biển, phù hợp cho các đoàn khách đông, học sinh sinh viên. Có phòng tập thể và phòng đôi.',
    address: 'Khối 8, Nghi Tân, Cửa Lò, Nghệ An',
    location: { type: 'Point', coordinates: [105.7033, 18.8010] },
    distanceFromBeach: 150,
    pricePerNight: 180000,
    rating: 3.8,
    totalReviews: 89,
    images: [
      { url: img('minhtri1'), publicId: 'minhtri1' },
    ],
    amenities: ['WiFi', 'Điều hoà'],
    roomTypes: [
      { name: 'Phòng Tập Thể (6 người)', description: 'Giường tầng bình dân', price: 180000, capacity: 6, available: true },
      { name: 'Phòng Đôi', description: 'Phòng 2 người', price: 250000, capacity: 2, available: true },
    ],
    contact: { phone: '0238 3954 321' },
    featured: false,
    active: true,
  },
];

// ── Dữ liệu thực nhà hàng Cửa Lò ─────────────────────────────────────────

const RESTAURANTS_FALLBACK = [
  {
    name: 'Nhà hàng Hải sản 9 Loan',
    description: 'Nhà hàng hải sản nổi tiếng nhất Cửa Lò với hơn 20 năm hoạt động. Hải sản tươi sống ngay tại bàn: tôm hùm, cua bể, sò điệp, bạch tuộc.',
    address: 'Khối 2, Nghi Hải, Cửa Lò, Nghệ An',
    location: { type: 'Point', coordinates: [105.7022, 18.7985] },
    cuisine: ['seafood', 'vietnamese'],
    priceRange: '$$$',
    rating: 4.8,
    totalReviews: 523,
    images: [
      { url: img('9loan1'), publicId: '9loan1' },
      { url: img('9loan2'), publicId: '9loan2' },
    ],
    menu: [
      { name: 'Tôm Hùm Nướng Bơ Tỏi', description: 'Tôm hùm tươi nướng bơ tỏi thơm lừng', price: 850000, category: 'seafood' },
      { name: 'Cua Bể Hấp Bia', description: 'Cua bể tươi hấp bia Heineken', price: 650000, category: 'seafood' },
      { name: 'Bạch Tuộc Nướng Sa Tế', description: 'Bạch tuộc tươi nướng sa tế cay', price: 280000, category: 'seafood' },
      { name: 'Sò Điệp Nướng Mỡ Hành', description: 'Sò điệp tươi nướng mỡ hành phô mai', price: 180000, category: 'seafood' },
    ],
    openingHours: { monday:{open:'09:00',close:'22:00'}, tuesday:{open:'09:00',close:'22:00'}, wednesday:{open:'09:00',close:'22:00'}, thursday:{open:'09:00',close:'22:00'}, friday:{open:'09:00',close:'23:00'}, saturday:{open:'09:00',close:'23:00'}, sunday:{open:'09:00',close:'22:00'} },
    contact: { phone: '0238 3953 901', facebook: 'facebook.com/nhahang9loan' },
    features: ['parking', 'air-conditioning', 'wifi', 'sea-view'],
    popular: true,
    active: true,
  },
  {
    name: 'Nhà hàng Tân Cảng Cửa Lò',
    description: 'Nhà hàng hải sản tươi sống ngay cảng cá Cửa Lò. Giá bình dân, khẩu phần lớn. Nổi tiếng với mực hấp gừng và cá nướng than hoa.',
    address: 'Cảng Cửa Lò, Nghi Hải, Cửa Lò, Nghệ An',
    location: { type: 'Point', coordinates: [105.7005, 18.7970] },
    cuisine: ['seafood', 'vietnamese'],
    priceRange: '$$',
    rating: 4.5,
    totalReviews: 389,
    images: [
      { url: img('tancang1'), publicId: 'tancang1' },
    ],
    menu: [
      { name: 'Mực Hấp Gừng', description: 'Mực tươi hấp gừng chấm gừng', price: 220000, category: 'seafood' },
      { name: 'Cá Nướng Than Hoa', description: 'Cá tươi nướng than, ăn kèm rau thơm', price: 185000, category: 'seafood' },
      { name: 'Canh Chua Hải Sản', description: 'Canh chua nấu với cà chua và dứa', price: 120000, category: 'main' },
    ],
    openingHours: { monday:{open:'08:00',close:'21:00'}, tuesday:{open:'08:00',close:'21:00'}, wednesday:{open:'08:00',close:'21:00'}, thursday:{open:'08:00',close:'21:00'}, friday:{open:'08:00',close:'22:00'}, saturday:{open:'08:00',close:'22:00'}, sunday:{open:'08:00',close:'21:00'} },
    contact: { phone: '0238 3953 456' },
    features: ['parking', 'wifi'],
    popular: true,
    active: true,
  },
  {
    name: 'Nhà hàng Sóng Biển',
    description: 'Nhà hàng view biển lãng mạn, không gian rộng, phù hợp tiệc cưới và sự kiện. Chuyên hải sản cao cấp và các món Á-Âu.',
    address: '25 Bình Minh, Nghi Tân, Cửa Lò, Nghệ An',
    location: { type: 'Point', coordinates: [105.7098, 18.8060] },
    cuisine: ['seafood', 'vietnamese', 'international'],
    priceRange: '$$$',
    rating: 4.6,
    totalReviews: 267,
    images: [
      { url: img('songbien1'), publicId: 'songbien1' },
      { url: img('songbien2'), publicId: 'songbien2' },
    ],
    menu: [
      { name: 'Lẩu Hải Sản Thái', description: 'Lẩu chua cay thập cẩm hải sản', price: 480000, category: 'seafood' },
      { name: 'Tôm Sú Chiên Muối', description: 'Tôm sú chiên giòn muối ớt', price: 320000, category: 'seafood' },
      { name: 'Cơm Hải Sản Hấp', description: 'Cơm nồi đất hải sản đặc trưng Cửa Lò', price: 150000, category: 'main' },
    ],
    openingHours: { monday:{open:'10:00',close:'22:00'}, tuesday:{open:'10:00',close:'22:00'}, wednesday:{open:'10:00',close:'22:00'}, thursday:{open:'10:00',close:'22:00'}, friday:{open:'10:00',close:'23:00'}, saturday:{open:'10:00',close:'23:00'}, sunday:{open:'10:00',close:'22:00'} },
    contact: { phone: '0238 3956 789', email: 'nhahangSongBien@gmail.com' },
    features: ['sea-view', 'parking', 'air-conditioning', 'wifi', 'event-hall'],
    popular: true,
    active: true,
  },
  {
    name: 'Quán Chú Canh - Hải Sản Bình Dân',
    description: 'Quán hải sản bình dân nổi tiếng với dân địa phương. Không gian đơn giản nhưng đồ ăn cực ngon, giá hợp lý. Không thể bỏ qua con hà nướng ở đây.',
    address: 'Khối 5, Nghi Tân, Cửa Lò, Nghệ An',
    location: { type: 'Point', coordinates: [105.7048, 18.8008] },
    cuisine: ['seafood', 'vietnamese'],
    priceRange: '$',
    rating: 4.7,
    totalReviews: 445,
    images: [
      { url: img('chucanh1'), publicId: 'chucanh1' },
    ],
    menu: [
      { name: 'Hà Nướng Mỡ Hành', description: 'Đặc sản Cửa Lò - Hà biển nướng thơm', price: 85000, category: 'seafood' },
      { name: 'Ghẹ Luộc', description: 'Ghẹ biển luộc chấm muối chanh', price: 180000, category: 'seafood' },
      { name: 'Bánh Mì Hải Sản', description: 'Bánh mì kẹp hải sản đặc biệt', price: 35000, category: 'main' },
    ],
    openingHours: { monday:{open:'07:00',close:'21:00'}, tuesday:{open:'07:00',close:'21:00'}, wednesday:{open:'07:00',close:'21:00'}, thursday:{open:'07:00',close:'21:00'}, friday:{open:'07:00',close:'22:00'}, saturday:{open:'07:00',close:'22:00'}, sunday:{open:'07:00',close:'21:00'} },
    contact: { phone: '0905 123 456' },
    features: ['parking'],
    popular: true,
    active: true,
  },
  {
    name: 'Good Morning Vietnam - Cửa Lò',
    description: 'Quán cà phê và đồ ăn sáng phong cách châu Âu ngay mặt biển. Bánh mì, cà phê trứng, sinh tố trái cây tươi. View biển tuyệt đẹp buổi sáng.',
    address: '5 Bình Minh, Nghi Tân, Cửa Lò, Nghệ An',
    location: { type: 'Point', coordinates: [105.7080, 18.8035] },
    cuisine: ['vietnamese', 'international'],
    priceRange: '$$',
    rating: 4.4,
    totalReviews: 312,
    images: [
      { url: img('goodmorning1'), publicId: 'goodmorning1' },
    ],
    menu: [
      { name: 'Cà Phê Trứng Cửa Lò', description: 'Cà phê trứng đặc trưng, thêm gió biển', price: 45000, category: 'drinks' },
      { name: 'Bánh Mì Ốp La', description: 'Bánh mì trứng ốp la kiểu Hội An', price: 35000, category: 'main' },
      { name: 'Sinh Tố Hoa Quả Biển', description: 'Hoa quả tươi xay mịn', price: 55000, category: 'drinks' },
    ],
    openingHours: { monday:{open:'06:00',close:'20:00'}, tuesday:{open:'06:00',close:'20:00'}, wednesday:{open:'06:00',close:'20:00'}, thursday:{open:'06:00',close:'20:00'}, friday:{open:'06:00',close:'21:00'}, saturday:{open:'06:00',close:'21:00'}, sunday:{open:'06:00',close:'20:00'} },
    contact: { phone: '0905 234 567', facebook: 'facebook.com/goodmorningvietnamcualo' },
    features: ['sea-view', 'wifi', 'air-conditioning'],
    popular: true,
    active: true,
  },
  {
    name: 'Nhà hàng Galaxy Cửa Lò',
    description: 'Nhà hàng sang trọng trong khu du lịch Cửa Lò. Phục vụ tiệc cưới, hội nghị và ẩm thực theo set menu cao cấp. Sức chứa 500 khách.',
    address: 'Khu Du Lịch Cửa Lò, Nghi Tân, Nghệ An',
    location: { type: 'Point', coordinates: [105.7065, 18.8048] },
    cuisine: ['vietnamese', 'international', 'seafood'],
    priceRange: '$$$$',
    rating: 4.5,
    totalReviews: 198,
    images: [
      { url: img('galaxy1'), publicId: 'galaxy1' },
      { url: img('galaxy2'), publicId: 'galaxy2' },
    ],
    menu: [
      { name: 'Set Menu Hải Sản Cao Cấp', description: '8 món hải sản đặc sắc', price: 1200000, category: 'seafood' },
      { name: 'Bò Bít Tết Sốt Tiêu Đen', description: 'Bò ngoại nhập nướng Medium', price: 380000, category: 'main' },
    ],
    openingHours: { monday:{open:'10:00',close:'22:00'}, tuesday:{open:'10:00',close:'22:00'}, wednesday:{open:'10:00',close:'22:00'}, thursday:{open:'10:00',close:'22:00'}, friday:{open:'10:00',close:'23:00'}, saturday:{open:'10:00',close:'23:00'}, sunday:{open:'10:00',close:'22:00'} },
    contact: { phone: '0238 3958 888', email: 'info@galaxycualo.com' },
    features: ['sea-view', 'parking', 'air-conditioning', 'wifi', 'event-hall'],
    popular: false,
    active: true,
  },
  {
    name: 'Bún Bò Cô Lan - Đặc Sản Xứ Nghệ',
    description: 'Quán bún bò Vinh nức tiếng, nước dùng trong vắt đậm đà, thịt bò thái mỏng tươi ngon. Mở từ 5 sáng, không bao giờ vắng khách.',
    address: 'Chợ Cửa Lò, Nghi Hải, Cửa Lò, Nghệ An',
    location: { type: 'Point', coordinates: [105.7030, 18.7992] },
    cuisine: ['vietnamese'],
    priceRange: '$',
    rating: 4.6,
    totalReviews: 567,
    images: [
      { url: img('bunbocolan1'), publicId: 'bunbo1' },
    ],
    menu: [
      { name: 'Bún Bò Vinh', description: 'Bún bò đặc trưng xứ Nghệ, nước trong', price: 40000, category: 'main' },
      { name: 'Bánh Canh Cua', description: 'Bánh canh cua béo ngậy', price: 45000, category: 'main' },
    ],
    openingHours: { monday:{open:'05:00',close:'12:00'}, tuesday:{open:'05:00',close:'12:00'}, wednesday:{open:'05:00',close:'12:00'}, thursday:{open:'05:00',close:'12:00'}, friday:{open:'05:00',close:'12:00'}, saturday:{open:'05:00',close:'13:00'}, sunday:{open:'05:00',close:'13:00'} },
    contact: { phone: '0905 345 678' },
    features: ['parking'],
    popular: true,
    active: true,
  },
];

// ── Biến đổi dữ liệu OSM sang schema ────────────────────────────────────────

function osmElementToHotel(el, adminId) {
  const tags = el.tags || {};
  const coords = osmToCoords(el);
  const name = tags.name || tags['name:vi'] || tags['name:en'] || 'Khách sạn không tên';
  return {
    name,
    description: `Khách sạn tại Cửa Lò. ${tags.description || ''}`.trim(),
    address: [tags['addr:housenumber'], tags['addr:street'], 'Cửa Lò, Nghệ An'].filter(Boolean).join(', ') || 'Cửa Lò, Nghệ An',
    location: { type: 'Point', coordinates: coords },
    distanceFromBeach: 100,
    pricePerNight: 500000,
    rating: parseFloat(tags.rating) || 4.0,
    totalReviews: 0,
    images: [{ url: img(name.replace(/\s/g, '')), publicId: `osm_hotel_${el.id}` }],
    amenities: ['WiFi', 'Điều hoà'],
    roomTypes: [{ name: 'Phòng Tiêu Chuẩn', description: 'Phòng tiêu chuẩn', price: 500000, capacity: 2, available: true }],
    contact: { phone: tags.phone || tags['contact:phone'] || '' },
    featured: false,
    active: true,
    createdBy: adminId,
  };
}

function osmElementToRestaurant(el, adminId) {
  const tags = el.tags || {};
  const coords = osmToCoords(el);
  const name = tags.name || tags['name:vi'] || 'Nhà hàng không tên';
  return {
    name,
    description: `Nhà hàng tại Cửa Lò. ${tags.description || ''}`.trim(),
    address: [tags['addr:housenumber'], tags['addr:street'], 'Cửa Lò, Nghệ An'].filter(Boolean).join(', ') || 'Cửa Lò, Nghệ An',
    location: { type: 'Point', coordinates: coords },
    cuisine: ['seafood', 'vietnamese'],
    priceRange: '$$',
    rating: parseFloat(tags.rating) || 4.0,
    totalReviews: 0,
    images: [{ url: img(name.replace(/\s/g, '')), publicId: `osm_rest_${el.id}` }],
    menu: [],
    openingHours: {
      monday:{open:'09:00',close:'21:00'}, tuesday:{open:'09:00',close:'21:00'},
      wednesday:{open:'09:00',close:'21:00'}, thursday:{open:'09:00',close:'21:00'},
      friday:{open:'09:00',close:'22:00'}, saturday:{open:'09:00',close:'22:00'},
      sunday:{open:'09:00',close:'21:00'},
    },
    contact: { phone: tags.phone || tags['contact:phone'] || '' },
    features: ['parking'],
    popular: false,
    active: true,
    createdBy: adminId,
  };
}

// ── Main seed ────────────────────────────────────────────────────────────────

const seedData = async () => {
  try {
    console.log('🔗 Kết nối MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/cualo-travel');
    console.log('✅ Kết nối thành công\n');

    // Xoá dữ liệu cũ
    await Promise.all([
      User.deleteMany({}),
      Hotel.deleteMany({}),
      Restaurant.deleteMany({}),
      Tour.deleteMany({}),
      Service.deleteMany({}),
    ]);
    console.log('🗑️  Đã xoá dữ liệu cũ\n');

    // Tạo users
    const [admin, user] = await Promise.all([
      User.create({ name: 'Admin Cửa Lò', email: 'admin@cualotravel.com', password: 'admin123', role: 'admin' }),
      User.create({ name: 'Người dùng test', email: 'user@cualotravel.com', password: 'user123', role: 'user' }),
    ]);
    console.log('👤 Đã tạo users (admin / user)\n');

    // ── Lấy dữ liệu từ OpenStreetMap ──
    const [osmHotels, osmRestaurants] = await Promise.all([
      fetchFromOSM('tourism=hotel'),
      fetchFromOSM('amenity=restaurant'),
    ]);

    console.log(`📍 OSM tìm thấy: ${osmHotels.length} khách sạn, ${osmRestaurants.length} nhà hàng\n`);

    // OSM nodes có tên → biến đổi và thêm vào
    const osmHotelDocs = osmHotels
      .filter(el => el.tags && el.tags.name)
      .map(el => osmElementToHotel(el, admin._id));

    const osmRestaurantDocs = osmRestaurants
      .filter(el => el.tags && el.tags.name)
      .map(el => osmElementToRestaurant(el, admin._id));

    // Gộp fallback + OSM (tránh trùng tên)
    const existingHotelNames = new Set(HOTELS_FALLBACK.map(h => h.name.toLowerCase()));
    const newOsmHotels = osmHotelDocs.filter(h => !existingHotelNames.has(h.name.toLowerCase()));

    const existingRestNames = new Set(RESTAURANTS_FALLBACK.map(r => r.name.toLowerCase()));
    const newOsmRestaurants = osmRestaurantDocs.filter(r => !existingRestNames.has(r.name.toLowerCase()));

    const allHotels = [
      ...HOTELS_FALLBACK.map(h => ({ ...h, createdBy: admin._id })),
      ...newOsmHotels,
    ];

    const allRestaurants = [
      ...RESTAURANTS_FALLBACK.map(r => ({ ...r, createdBy: admin._id })),
      ...newOsmRestaurants,
    ];

    const hotels = await Hotel.insertMany(allHotels);
    console.log(`🏨 Đã seed ${hotels.length} khách sạn (${HOTELS_FALLBACK.length} thực tế + ${newOsmHotels.length} từ OSM)`);

    const restaurants = await Restaurant.insertMany(allRestaurants);
    console.log(`🍽️  Đã seed ${restaurants.length} nhà hàng (${RESTAURANTS_FALLBACK.length} thực tế + ${newOsmRestaurants.length} từ OSM)`);

    // Seed Tours mẫu
    await Tour.insertMany([
      {
        name: 'Tour Khám Phá Cửa Lò 1 Ngày',
        description: 'Tham quan toàn cảnh Cửa Lò: bãi biển, chợ hải sản, đảo Ngư, nhà thờ Nghi Lộc. Hướng dẫn viên địa phương nhiệt tình.',
        tourType: 'sightseeing',
        duration: { value: 1, unit: 'days' },
        price: 350000,
        groupSize: { min: 2, max: 20 },
        meetingPoint: { address: 'Quảng trường Cửa Lò, Nghi Tân' },
        included: ['Hướng dẫn viên', 'Xe đưa đón', 'Bữa trưa hải sản'],
        excluded: ['Đồ uống cá nhân', 'Lưu niệm'],
        itinerary: [
          { time: '07:30', activity: 'Tập trung điểm xuất phát', location: 'Quảng trường Cửa Lò' },
          { time: '08:00', activity: 'Tham quan Chợ Hải Sản Cửa Lò', location: 'Chợ Hải Sản' },
          { time: '10:00', activity: 'Tắm biển và vui chơi', location: 'Bãi biển Cửa Lò' },
          { time: '12:00', activity: 'Ăn trưa hải sản', location: 'Nhà hàng địa phương' },
          { time: '14:00', activity: 'Thăm Đảo Ngư xe điện', location: 'Đảo Ngư' },
          { time: '17:00', activity: 'Kết thúc tour', location: 'Quảng trường Cửa Lò' },
        ],
        contact: { phone: '0238 3955 000' },
        rating: 4.7, totalReviews: 123, popular: true, active: true, createdBy: admin._id,
      },
      {
        name: 'Tour Câu Cá & Lặn Biển Đảo Ngư',
        description: 'Trải nghiệm câu cá trên thuyền gỗ truyền thống và lặn biển ngắm san hô quanh đảo Ngư. Bao gồm dụng cụ đầy đủ.',
        tourType: 'fishing',
        duration: { value: 8, unit: 'hours' },
        price: 550000,
        groupSize: { min: 2, max: 12 },
        meetingPoint: { address: 'Cảng Cá Cửa Lò, Nghi Hải', location: { type: 'Point', coordinates: [105.701, 18.797] } },
        included: ['Thuyền + thuyền trưởng', 'Dụng cụ câu cá', 'Đồ lặn cơ bản', 'Bữa trưa trên thuyền'],
        excluded: ['Đồ uống có cồn'],
        itinerary: [
          { time: '06:00', activity: 'Ra khơi từ cảng Cửa Lò', location: 'Cảng Cửa Lò' },
          { time: '07:00', activity: 'Câu cá tại ngư trường', location: 'Biển Đảo Ngư' },
          { time: '10:00', activity: 'Lặn ngắm san hô', location: 'Đảo Ngư' },
          { time: '12:00', activity: 'Nướng cá & ăn trưa trên thuyền', location: 'Trên thuyền' },
          { time: '14:00', activity: 'Về cảng', location: 'Cảng Cửa Lò' },
        ],
        contact: { phone: '0905 987 654' },
        rating: 4.9, totalReviews: 87, popular: true, active: true, createdBy: admin._id,
      },
      {
        name: 'Tour Quê Hương Bác Hồ - Kim Liên',
        description: 'Tham quan làng Kim Liên - quê hương Chủ tịch Hồ Chí Minh, đền thờ, bảo tàng lịch sử tại Nam Đàn, Nghệ An.',
        tourType: 'cultural',
        duration: { value: 1, unit: 'days' },
        price: 420000,
        groupSize: { min: 5, max: 40 },
        meetingPoint: { address: 'Điểm xuất phát: Cửa Lò, Nghệ An' },
        included: ['Xe du lịch', 'Hướng dẫn viên lịch sử', 'Vé tham quan', 'Bữa trưa'],
        excluded: ['Mua sắm cá nhân'],
        itinerary: [
          { time: '07:00', activity: 'Khởi hành từ Cửa Lò', location: 'Cửa Lò' },
          { time: '09:00', activity: 'Tham quan Làng Sen - Kim Liên', location: 'Kim Liên, Nam Đàn' },
          { time: '11:30', activity: 'Ăn trưa đặc sản xứ Nghệ', location: 'Nhà hàng Nam Đàn' },
          { time: '13:30', activity: 'Thăm Khu di tích lịch sử', location: 'Nam Đàn' },
          { time: '16:30', activity: 'Trở về Cửa Lò', location: 'Cửa Lò' },
        ],
        contact: { phone: '0238 3955 111' },
        rating: 4.5, totalReviews: 201, popular: false, active: true, createdBy: admin._id,
      },
    ]);
    console.log('🗺️  Đã seed 3 tours');

    // Seed Services mẫu
    await Service.insertMany([
      {
        name: 'Cho Thuê Xe Máy Khám Phá Cửa Lò',
        description: 'Cho thuê xe máy số tự lái (Wave, Vario) để khám phá Cửa Lò và vùng phụ cận. Bao gồm mũ bảo hiểm và bản đồ.',
        serviceType: 'motorbike',
        price: { amount: 120000, unit: 'day' },
        address: 'Khối 5, Nghi Tân, Cửa Lò, Nghệ An',
        location: { type: 'Point', coordinates: [105.703, 18.800] },
        specifications: [
          { key: 'Loại xe', value: 'Honda Wave / Yamaha Vario' },
          { key: 'Yêu cầu', value: 'GPLX + CCCD bản gốc' },
          { key: 'Số lượng', value: '10 xe' },
        ],
        quantity: 10,
        contact: { phone: '0905 111 222' },
        rating: 4.5, totalReviews: 78, popular: false, active: true, createdBy: admin._id,
      },
      {
        name: 'Xe Điện Tham Quan Cửa Lò',
        description: 'Xe điện có hướng dẫn viên đưa đón tham quan các điểm du lịch trong khu vực Cửa Lò, đảo Ngư, bãi biển.',
        serviceType: 'electric-car',
        price: { amount: 80000, unit: 'hour' },
        address: 'Quảng trường Cửa Lò, Nghi Tân',
        location: { type: 'Point', coordinates: [105.704, 18.801] },
        specifications: [
          { key: 'Sức chứa', value: '6-8 người' },
          { key: 'Phục vụ', value: '7:00 - 21:00 hàng ngày' },
        ],
        quantity: 5,
        contact: { phone: '0905 222 333' },
        rating: 4.6, totalReviews: 112, popular: true, active: true, createdBy: admin._id,
      },
    ]);
    console.log('🛎️  Đã seed 2 services\n');

    console.log('═══════════════════════════════════════');
    console.log('✅ SEED HOÀN TẤT!');
    console.log('═══════════════════════════════════════');
    console.log(`📊 Tổng dữ liệu:`);
    console.log(`   🏨 Khách sạn: ${hotels.length}`);
    console.log(`   🍽️  Nhà hàng : ${restaurants.length}`);
    console.log(`   🗺️  Tours    : 3`);
    console.log(`   🛎️  Services : 2`);
    console.log('───────────────────────────────────────');
    console.log('👤 Tài khoản:');
    console.log('   Admin: admin@cualotravel.com / admin123');
    console.log('   User : user@cualotravel.com  / user123');
    console.log('═══════════════════════════════════════\n');

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed thất bại:', err.message);
    process.exit(1);
  }
};

seedData();
