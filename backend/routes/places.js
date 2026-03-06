const express = require('express');
const router = express.Router();

// Cua Lo center coordinates
const CUALO_LAT = 18.8;
const CUALO_LON = 105.7;

// Geoapify category mapping
const CATEGORY_MAP = {
  hotel: 'accommodation.hotel,accommodation.hostel,accommodation.guest_house,accommodation.motel',
  restaurant: 'catering.restaurant,catering.food_court,catering.fast_food,catering.cafe,catering.seafood',
  attraction: 'tourism.attraction,entertainment,leisure.park,natural.beach,tourism.sights',
  all: 'accommodation.hotel,accommodation.hostel,catering.restaurant,catering.fast_food,catering.cafe,tourism.attraction,natural.beach',
};

// @route   GET /api/places/nearby
// @desc    Get nearby places from Geoapify (proxy to keep API key server-side)
// @access  Public
router.get('/nearby', async (req, res) => {
  try {
    const {
      lat = CUALO_LAT,
      lon = CUALO_LON,
      type = 'all',
      radius = 5000,
      limit = 40,
    } = req.query;

    const apiKey = process.env.GEOAPIFY_API_KEY;
    if (!apiKey) {
      return res.status(500).json({
        success: false,
        message: 'Geoapify API key chưa được cấu hình. Vui lòng thêm GEOAPIFY_API_KEY vào file .env',
      });
    }

    const categories = CATEGORY_MAP[type] || CATEGORY_MAP.all;

    // Validate lat/lon to prevent SSRF
    const parsedLat = parseFloat(lat);
    const parsedLon = parseFloat(lon);
    if (isNaN(parsedLat) || isNaN(parsedLon) || parsedLat < -90 || parsedLat > 90 || parsedLon < -180 || parsedLon > 180) {
      return res.status(400).json({ success: false, message: 'Tọa độ không hợp lệ' });
    }

    const parsedRadius = Math.min(Math.max(parseInt(radius) || 5000, 100), 50000);
    const parsedLimit = Math.min(Math.max(parseInt(limit) || 40, 1), 100);

    const url = `https://api.geoapify.com/v2/places?categories=${encodeURIComponent(categories)}&filter=circle:${parsedLon},${parsedLat},${parsedRadius}&limit=${parsedLimit}&apiKey=${apiKey}`;

    const response = await fetch(url);
    if (!response.ok) {
      const errText = await response.text();
      console.error('Geoapify error:', response.status, errText);
      throw new Error(`Geoapify API lỗi: ${response.status}`);
    }

    const data = await response.json();

    // Normalize GeoJSON features to flat objects
    const places = (data.features || [])
      .filter((f) => f.properties?.name)
      .map((f) => {
        const p = f.properties;
        return {
          id: p.place_id,
          name: p.name,
          address: p.formatted || p.address_line2 || '',
          category: p.categories?.[0] || type,
          lat: f.geometry.coordinates[1],
          lon: f.geometry.coordinates[0],
          phone: p.datasource?.raw?.phone || p.contact?.phone || null,
          website: p.website || p.datasource?.raw?.website || null,
          opening_hours: p.datasource?.raw?.opening_hours || null,
        };
      });

    res.json({ success: true, data: places, total: places.length });
  } catch (error) {
    console.error('Places route error:', error.message);
    res.status(500).json({ success: false, message: 'Lỗi khi lấy dữ liệu địa điểm' });
  }
});

module.exports = router;
