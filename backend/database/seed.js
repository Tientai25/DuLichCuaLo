const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

dotenv.config();

// Models
const User = require('../models/User');
const Hotel = require('../models/Hotel');
const Restaurant = require('../models/Restaurant');
const Tour = require('../models/Tour');
const Service = require('../models/Service');

// Cua Lo coordinates: approximately 18.8°N, 105.7°E
const CUALO_CENTER = [105.7, 18.8];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/cualo-travel');
    console.log('✅ Database connected');

    // Clear existing data
    await User.deleteMany({});
    await Hotel.deleteMany({});
    await Restaurant.deleteMany({});
    await Tour.deleteMany({});
    await Service.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create admin user
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@cualotravel.com',
      password: 'admin123',
      role: 'admin',
    });

    // Create test user
    const user = await User.create({
      name: 'Test User',
      email: 'user@example.com',
      password: 'user123',
      role: 'user',
    });

    console.log('👤 Created users');

    // Seed Hotels
    const hotels = await Hotel.insertMany([
      {
        name: 'Cua Lo Beach Resort & Spa',
        description: 'Luxury beachfront resort with stunning ocean views, world-class amenities, and exceptional service. Perfect for families and couples seeking a premium beach getaway.',
        address: '1 Cua Lo Beach Road, Cua Lo, Nghe An',
        location: { type: 'Point', coordinates: [105.701, 18.801] },
        distanceFromBeach: 0,
        pricePerNight: 150,
        rating: 4.8,
        totalReviews: 245,
        images: [
          { url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945', publicId: 'hotel1' },
          { url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b', publicId: 'hotel1-2' },
        ],
        amenities: ['WiFi', 'Pool', 'Restaurant', 'Bar', 'Spa', 'Gym', 'Parking', 'Room Service'],
        roomTypes: [
          { name: 'Deluxe Ocean View', description: 'Spacious room with ocean view', price: 150, capacity: 2, available: true },
          { name: 'Family Suite', description: 'Two-bedroom suite for families', price: 250, capacity: 4, available: true },
        ],
        contact: { phone: '+84 238 123 4567', email: 'info@cualoresort.com', website: 'www.cualoresort.com' },
        featured: true,
        active: true,
        createdBy: admin._id,
      },
      {
        name: 'Seaside Paradise Hotel',
        description: 'Modern hotel just steps from the beach. Comfortable rooms, friendly staff, and great value for money.',
        address: '15 Cua Lo Street, Cua Lo, Nghe An',
        location: { type: 'Point', coordinates: [105.702, 18.802] },
        distanceFromBeach: 50,
        pricePerNight: 80,
        rating: 4.5,
        totalReviews: 189,
        images: [
          { url: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4', publicId: 'hotel2' },
        ],
        amenities: ['WiFi', 'Restaurant', 'Parking', 'Air Conditioning'],
        roomTypes: [
          { name: 'Standard Room', description: 'Comfortable standard room', price: 80, capacity: 2, available: true },
        ],
        contact: { phone: '+84 238 123 4568', email: 'contact@seasideparadise.com' },
        featured: true,
        active: true,
        createdBy: admin._id,
      },
      {
        name: 'Ocean Breeze Hotel',
        description: 'Budget-friendly hotel with clean rooms and excellent location near the beach and restaurants.',
        address: '28 Nguyen Du Street, Cua Lo, Nghe An',
        location: { type: 'Point', coordinates: [105.703, 18.799] },
        distanceFromBeach: 100,
        pricePerNight: 45,
        rating: 4.2,
        totalReviews: 156,
        images: [
          { url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d', publicId: 'hotel3' },
        ],
        amenities: ['WiFi', 'Air Conditioning', 'Parking'],
        roomTypes: [
          { name: 'Economy Room', description: 'Basic clean room', price: 45, capacity: 2, available: true },
        ],
        contact: { phone: '+84 238 123 4569', email: 'info@oceanbreeze.com' },
        featured: false,
        active: true,
        createdBy: admin._id,
      },
      {
        name: 'Sunrise Beach Hotel',
        description: 'Charming beachfront hotel with beautiful sunrise views and authentic Vietnamese hospitality.',
        address: '42 Cua Lo Beach, Cua Lo, Nghe An',
        location: { type: 'Point', coordinates: [105.704, 18.803] },
        distanceFromBeach: 20,
        pricePerNight: 95,
        rating: 4.6,
        totalReviews: 203,
        images: [
          { url: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb', publicId: 'hotel4' },
        ],
        amenities: ['WiFi', 'Restaurant', 'Bar', 'Beach Access', 'Parking'],
        roomTypes: [
          { name: 'Sea View Room', description: 'Room with direct sea view', price: 95, capacity: 2, available: true },
        ],
        contact: { phone: '+84 238 123 4570', email: 'hello@sunrisebeach.com' },
        featured: true,
        active: true,
        createdBy: admin._id,
      },
      {
        name: 'Golden Sands Hotel',
        description: 'Family-friendly hotel with spacious rooms and easy beach access. Great for long stays.',
        address: '56 Le Loi Street, Cua Lo, Nghe An',
        location: { type: 'Point', coordinates: [105.699, 18.798] },
        distanceFromBeach: 150,
        pricePerNight: 65,
        rating: 4.3,
        totalReviews: 178,
        images: [
          { url: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa', publicId: 'hotel5' },
        ],
        amenities: ['WiFi', 'Restaurant', 'Pool', 'Parking', 'Kids Play Area'],
        roomTypes: [
          { name: 'Family Room', description: 'Large room for families', price: 65, capacity: 4, available: true },
        ],
        contact: { phone: '+84 238 123 4571', email: 'info@goldensands.com' },
        featured: false,
        active: true,
        createdBy: admin._id,
      },
    ]);

    console.log('🏨 Created hotels');

    // Seed Restaurants
    const restaurants = await Restaurant.insertMany([
      {
        name: 'Hai San Bien Xanh (Blue Ocean Seafood)',
        description: 'Premium seafood restaurant with fresh catch daily. Specializes in grilled seafood, crab, and lobster. Famous for its beachfront dining experience.',
        address: '8 Cua Lo Beach, Cua Lo, Nghe An',
        location: { type: 'Point', coordinates: [105.701, 18.800] },
        cuisine: ['seafood', 'vietnamese'],
        priceRange: '$$$',
        rating: 4.7,
        totalReviews: 312,
        images: [
          { url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de', publicId: 'rest1' },
        ],
        menu: [
          { name: 'Grilled Lobster', description: 'Fresh lobster grilled with garlic butter', price: 35, category: 'seafood' },
          { name: 'Steamed Crab', description: 'Local crab steamed with lemongrass', price: 25, category: 'seafood' },
        ],
        openingHours: {
          monday: { open: '10:00', close: '22:00' },
          tuesday: { open: '10:00', close: '22:00' },
          wednesday: { open: '10:00', close: '22:00' },
          thursday: { open: '10:00', close: '22:00' },
          friday: { open: '10:00', close: '23:00' },
          saturday: { open: '10:00', close: '23:00' },
          sunday: { open: '10:00', close: '22:00' },
        },
        contact: { phone: '+84 238 234 5678', facebook: 'facebook.com/blueoceancualo' },
        features: ['sea-view', 'parking', 'air-conditioning', 'wifi'],
        popular: true,
        active: true,
        createdBy: admin._id,
      },
      {
        name: 'Quan Ngon Cua Lo',
        description: 'Local favorite serving authentic Nghe An cuisine and fresh seafood at reasonable prices.',
        address: '22 Nguyen Du Street, Cua Lo, Nghe An',
        location: { type: 'Point', coordinates: [105.702, 18.801] },
        cuisine: ['seafood', 'vietnamese'],
        priceRange: '$$',
        rating: 4.5,
        totalReviews: 287,
        images: [
          { url: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1', publicId: 'rest2' },
        ],
        menu: [
          { name: 'Grilled Squid', description: 'Fresh squid with chili and lime', price: 12, category: 'seafood' },
          { name: 'Fried Rice with Seafood', description: 'Special fried rice with mixed seafood', price: 8, category: 'main' },
        ],
        openingHours: {
          monday: { open: '09:00', close: '22:00' },
          tuesday: { open: '09:00', close: '22:00' },
          wednesday: { open: '09:00', close: '22:00' },
          thursday: { open: '09:00', close: '22:00' },
          friday: { open: '09:00', close: '23:00' },
          saturday: { open: '09:00', close: '23:00' },
          sunday: { open: '09:00', close: '22:00' },
        },
        contact: { phone: '+84 238 234 5679' },
        features: ['parking', 'wifi'],
        popular: true,
        active: true,
        createdBy: admin._id,
      },
      {
        name: 'Nha Hang Tom Hum (Lobster House)',
        description: 'Upscale seafood restaurant known for its lobster dishes and elegant atmosphere.',
        address: '35 Cua Lo Beach Road, Cua Lo, Nghe An',
        location: { type: 'Point', coordinates: [105.700, 18.799] },
        cuisine: ['seafood'],
        priceRange: '$$$$',
        rating: 4.8,
        totalReviews: 198,
        images: [
          { url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4', publicId: 'rest3' },
        ],
        menu: [
          { name: 'Lobster Thermidor', description: 'Classic French-style lobster', price: 45, category: 'seafood' },
        ],
        openingHours: {
          monday: { open: '11:00', close: '22:00' },
          tuesday: { open: '11:00', close: '22:00' },
          wednesday: { open: '11:00', close: '22:00' },
          thursday: { open: '11:00', close: '22:00' },
          friday: { open: '11:00', close: '23:00' },
          saturday: { open: '11:00', close: '23:00' },
          sunday: { open: '11:00', close: '22:00' },
        },
        contact: { phone: '+84 238 234 5680', email: 'info@lobsterhouse.com' },
        features: ['sea-view', 'parking', 'air-conditioning', 'wifi'],
        popular: true,
        active: true,
        createdBy: admin._id,
      },
      {
        name: 'Banh Xeo Cua Lo',
        description: 'Famous for Vietnamese pancakes (banh xeo) and other local specialties. Family-run restaurant with home-cooked flavors.',
        address: '18 Le Loi Street, Cua Lo, Nghe An',
        location: { type: 'Point', coordinates: [105.698, 18.797] },
        cuisine: ['vietnamese'],
        priceRange: '$',
        rating: 4.4,
        totalReviews: 234,
        images: [
          { url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836', publicId: 'rest4' },
        ],
        menu: [
          { name: 'Banh Xeo', description: 'Crispy Vietnamese pancake', price: 5, category: 'main' },
          { name: 'Spring Rolls', description: 'Fresh spring rolls', price: 4, category: 'appetizer' },
        ],
        openingHours: {
          monday: { open: '08:00', close: '21:00' },
          tuesday: { open: '08:00', close: '21:00' },
          wednesday: { open: '08:00', close: '21:00' },
          thursday: { open: '08:00', close: '21:00' },
          friday: { open: '08:00', close: '21:00' },
          saturday: { open: '08:00', close: '21:00' },
          sunday: { open: '08:00', close: '21:00' },
        },
        contact: { phone: '+84 238 234 5681' },
        features: ['parking'],
        popular: true,
        active: true,
        createdBy: admin._id,
      },
      {
        name: 'Sunset BBQ Beach',
        description: 'Beachfront BBQ restaurant perfect for sunset dining. DIY grilling experience with fresh seafood.',
        address: '50 Cua Lo Beach, Cua Lo, Nghe An',
        location: { type: 'Point', coordinates: [105.703, 18.802] },
        cuisine: ['seafood', 'bbq'],
        priceRange: '$$',
        rating: 4.6,
        totalReviews: 267,
        images: [
          { url: 'https://images.unsplash.com/photo-1544025162-d76694265947', publicId: 'rest5' },
        ],
        menu: [
          { name: 'BBQ Seafood Platter', description: 'Mixed seafood for grilling', price: 30, category: 'seafood' },
        ],
        openingHours: {
          monday: { open: '16:00', close: '22:00' },
          tuesday: { open: '16:00', close: '22:00' },
          wednesday: { open: '16:00', close: '22:00' },
          thursday: { open: '16:00', close: '22:00' },
          friday: { open: '16:00', close: '23:00' },
          saturday: { open: '16:00', close: '23:00' },
          sunday: { open: '16:00', close: '22:00' },
        },
        contact: { phone: '+84 238 234 5682' },
        features: ['sea-view', 'parking'],
        popular: true,
        active: true,
        createdBy: admin._id,
      },
    ]);

    console.log('🍽️  Created restaurants');

    // Seed Tours
    const tours = await Tour.insertMany([
      {
        name: 'Hon Ngu Island Discovery Tour',
        description: 'Full-day tour to the beautiful Hon Ngu Island. Explore pristine beaches, go snorkeling in crystal-clear waters, and enjoy a seafood lunch on the beach. Perfect for nature lovers and adventure seekers.',
        shortDescription: 'Full-day island tour with snorkeling and beach activities',
        tourType: 'island',
        duration: { value: 8, unit: 'hours' },
        price: 45,
        groupSize: { min: 4, max: 20 },
        rating: 4.8,
        totalReviews: 156,
        images: [
          { url: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19', publicId: 'tour1' },
        ],
        itinerary: [
          { time: '08:00', activity: 'Pick up from hotel', location: 'Your hotel' },
          { time: '09:00', activity: 'Depart to Hon Ngu Island by boat', location: 'Cua Lo Port' },
          { time: '10:00', activity: 'Snorkeling and swimming', location: 'Hon Ngu Island' },
          { time: '12:00', activity: 'Seafood lunch on beach', location: 'Island beach' },
          { time: '14:00', activity: 'Beach activities and exploration', location: 'Island' },
          { time: '16:00', activity: 'Return to mainland', location: 'Cua Lo' },
        ],
        included: ['Boat transfer', 'Snorkeling equipment', 'Lunch', 'Tour guide', 'Insurance'],
        excluded: ['Personal expenses', 'Tips', 'Additional drinks'],
        meetingPoint: {
          address: 'Cua Lo Port, Cua Lo, Nghe An',
          location: { type: 'Point', coordinates: [105.700, 18.795] },
        },
        contact: { phone: '+84 238 345 6789', email: 'tours@cualotravel.com' },
        popular: true,
        active: true,
        createdBy: admin._id,
      },
      {
        name: 'Night Squid Fishing Experience',
        description: 'Unique night fishing experience. Learn traditional squid fishing techniques from local fishermen, enjoy fresh seafood dinner on the boat.',
        shortDescription: 'Traditional night squid fishing with local fishermen',
        tourType: 'fishing',
        duration: { value: 4, unit: 'hours' },
        price: 35,
        groupSize: { min: 2, max: 12 },
        rating: 4.6,
        totalReviews: 89,
        images: [
          { url: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5', publicId: 'tour2' },
        ],
        itinerary: [
          { time: '18:00', activity: 'Meet at harbor', location: 'Cua Lo Harbor' },
          { time: '18:30', activity: 'Depart for fishing grounds', location: 'Offshore' },
          { time: '19:00', activity: 'Squid fishing begins', location: 'Fishing area' },
          { time: '21:00', activity: 'Fresh seafood dinner on boat', location: 'On boat' },
          { time: '22:00', activity: 'Return to harbor', location: 'Cua Lo' },
        ],
        included: ['Boat rental', 'Fishing equipment', 'Dinner', 'Guide', 'Life jackets'],
        excluded: ['Transport to harbor', 'Personal items'],
        meetingPoint: {
          address: 'Cua Lo Fishing Harbor, Cua Lo, Nghe An',
          location: { type: 'Point', coordinates: [105.698, 18.793] },
        },
        contact: { phone: '+84 238 345 6790', email: 'fishing@cualotravel.com' },
        popular: true,
        active: true,
        createdBy: admin._id,
      },
      {
        name: 'Cua Lo Cultural Heritage Tour',
        description: 'Discover the rich history and culture of Cua Lo and surrounding areas. Visit ancient temples, local markets, and traditional villages.',
        shortDescription: 'Cultural tour of temples, markets, and villages',
        tourType: 'cultural',
        duration: { value: 6, unit: 'hours' },
        price: 30,
        groupSize: { min: 4, max: 15 },
        rating: 4.5,
        totalReviews: 67,
        images: [
          { url: 'https://images.unsplash.com/photo-1528127269322-539801943592', publicId: 'tour3' },
        ],
        itinerary: [
          { time: '08:00', activity: 'Hotel pickup', location: 'Your hotel' },
          { time: '09:00', activity: 'Visit ancient temple', location: 'Local temple' },
          { time: '10:30', activity: 'Traditional fish sauce factory tour', location: 'Factory' },
          { time: '12:00', activity: 'Lunch at local restaurant', location: 'Traditional restaurant' },
          { time: '13:30', activity: 'Visit fishing village', location: 'Fishing village' },
          { time: '15:00', activity: 'Return to hotel', location: 'Cua Lo' },
        ],
        included: ['Transport', 'Entry fees', 'Lunch', 'Guide'],
        excluded: ['Personal shopping', 'Tips'],
        meetingPoint: {
          address: 'Hotel lobby pickup',
          location: { type: 'Point', coordinates: CUALO_CENTER },
        },
        contact: { phone: '+84 238 345 6791', email: 'culture@cualotravel.com' },
        popular: false,
        active: true,
        createdBy: admin._id,
      },
      {
        name: 'Sunrise Beach Yoga & Wellness',
        description: 'Start your day with beach yoga session followed by healthy breakfast and meditation by the ocean.',
        shortDescription: 'Morning yoga and wellness session on the beach',
        tourType: 'adventure',
        duration: { value: 3, unit: 'hours' },
        price: 25,
        groupSize: { min: 1, max: 20 },
        rating: 4.9,
        totalReviews: 143,
        images: [
          { url: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773', publicId: 'tour4' },
        ],
        itinerary: [
          { time: '05:30', activity: 'Meet at beach', location: 'Cua Lo Beach' },
          { time: '05:45', activity: 'Sunrise yoga session', location: 'Beach' },
          { time: '07:00', activity: 'Meditation and breathing exercises', location: 'Beach' },
          { time: '07:30', activity: 'Healthy breakfast', location: 'Beachfront cafe' },
        ],
        included: ['Yoga mat', 'Instructor', 'Breakfast', 'Fresh juice'],
        excluded: ['Transport'],
        meetingPoint: {
          address: 'Cua Lo Main Beach, near flagpole',
          location: { type: 'Point', coordinates: [105.701, 18.801] },
        },
        contact: { phone: '+84 238 345 6792', email: 'wellness@cualotravel.com' },
        popular: true,
        active: true,
        createdBy: admin._id,
      },
      {
        name: 'Cua Lo Food Tour',
        description: 'Culinary adventure through Cua Lo. Sample the best local seafood, street food, and traditional dishes.',
        shortDescription: 'Foodie tour sampling local specialties and seafood',
        tourType: 'food',
        duration: { value: 4, unit: 'hours' },
        price: 40,
        groupSize: { min: 2, max: 10 },
        rating: 4.7,
        totalReviews: 112,
        images: [
          { url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0', publicId: 'tour5' },
        ],
        itinerary: [
          { time: '17:00', activity: 'Meet at central market', location: 'Cua Lo Market' },
          { time: '17:15', activity: 'Street food tasting', location: 'Market area' },
          { time: '18:30', activity: 'Seafood restaurant dinner', location: 'Local restaurant' },
          { time: '20:00', activity: 'Dessert and coffee', location: 'Beach cafe' },
        ],
        included: ['Food tastings', 'Drinks', 'Guide'],
        excluded: ['Additional food purchases', 'Transport'],
        meetingPoint: {
          address: 'Cua Lo Central Market entrance',
          location: { type: 'Point', coordinates: [105.699, 18.798] },
        },
        contact: { phone: '+84 238 345 6793', email: 'food@cualotravel.com' },
        popular: true,
        active: true,
        createdBy: admin._id,
      },
    ]);

    console.log('🗺️  Created tours');

    // Seed Services
    const services = await Service.insertMany([
      {
        name: 'Honda Wave Motorbike Rental',
        description: 'Reliable Honda Wave motorbike rental. Perfect for exploring Cua Lo and surrounding areas at your own pace.',
        serviceType: 'motorbike',
        price: { amount: 8, unit: 'day' },
        images: [
          { url: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39', publicId: 'service1' },
        ],
        specifications: [
          { key: 'Model', value: 'Honda Wave' },
          { key: 'Engine', value: '110cc' },
          { key: 'Fuel', value: 'Gasoline' },
          { key: 'Condition', value: 'Excellent' },
        ],
        location: { type: 'Point', coordinates: [105.700, 18.800] },
        address: '12 Cua Lo Street, Cua Lo, Nghe An',
        rating: 4.5,
        totalReviews: 89,
        availability: true,
        quantity: 15,
        contact: { phone: '+84 238 456 7890', email: 'rental@cualo.com' },
        deposit: { required: true, amount: 50 },
        terms: ['Valid driving license required', 'Helmet provided', 'Full tank on pickup', 'Return with full tank'],
        popular: true,
        active: true,
        createdBy: admin._id,
      },
      {
        name: 'Electric Car Rental (4-seater)',
        description: 'Eco-friendly electric car rental perfect for families. Quiet, clean, and easy to drive around Cua Lo.',
        serviceType: 'electric-car',
        price: { amount: 30, unit: 'day' },
        images: [
          { url: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7', publicId: 'service2' },
        ],
        specifications: [
          { key: 'Seats', value: '4' },
          { key: 'Type', value: 'Electric' },
          { key: 'Range', value: '60km per charge' },
          { key: 'Max Speed', value: '40 km/h' },
        ],
        location: { type: 'Point', coordinates: [105.701, 18.799] },
        address: '25 Nguyen Du Street, Cua Lo, Nghe An',
        rating: 4.6,
        totalReviews: 67,
        availability: true,
        quantity: 8,
        contact: { phone: '+84 238 456 7891', email: 'ecar@cualo.com' },
        deposit: { required: true, amount: 100 },
        terms: ['No license required', 'Charged before pickup', 'Can be recharged at hotel'],
        popular: true,
        active: true,
        createdBy: admin._id,
      },
      {
        name: 'Professional Beach Photographer',
        description: 'Capture your Cua Lo memories with a professional photographer. 2-hour session includes edited photos.',
        serviceType: 'photographer',
        price: { amount: 80, unit: 'session' },
        images: [
          { url: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e', publicId: 'service3' },
        ],
        specifications: [
          { key: 'Duration', value: '2 hours' },
          { key: 'Photos', value: '50+ edited photos' },
          { key: 'Delivery', value: '3 days via digital link' },
          { key: 'Equipment', value: 'Professional DSLR' },
        ],
        rating: 4.9,
        totalReviews: 124,
        availability: true,
        quantity: 3,
        contact: { phone: '+84 238 456 7892', email: 'photo@cualo.com' },
        deposit: { required: false },
        terms: ['Book 24 hours in advance', 'Sunrise/sunset slots popular', 'Rain cancellation policy available'],
        popular: true,
        active: true,
        createdBy: admin._id,
      },
      {
        name: 'Snorkeling Equipment Rental',
        description: 'Complete snorkeling gear rental including mask, snorkel, fins, and life vest. Perfect for island tours.',
        serviceType: 'equipment',
        price: { amount: 5, unit: 'day' },
        images: [
          { url: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19', publicId: 'service4' },
        ],
        specifications: [
          { key: 'Includes', value: 'Mask, snorkel, fins, vest' },
          { key: 'Sizes', value: 'All sizes available' },
          { key: 'Condition', value: 'Sanitized after each use' },
        ],
        location: { type: 'Point', coordinates: [105.700, 18.795] },
        address: 'Cua Lo Beach, near main entrance',
        rating: 4.4,
        totalReviews: 93,
        availability: true,
        quantity: 50,
        contact: { phone: '+84 238 456 7893' },
        deposit: { required: true, amount: 20 },
        terms: ['Check equipment before leaving', 'Report any damage immediately', 'Return by 6 PM same day'],
        popular: false,
        active: true,
        createdBy: admin._id,
      },
      {
        name: 'Beach Umbrella & Chair Rental',
        description: 'Relax on the beach in comfort. Umbrella and two beach chairs for a full day.',
        serviceType: 'equipment',
        price: { amount: 10, unit: 'day' },
        images: [
          { url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e', publicId: 'service5' },
        ],
        specifications: [
          { key: 'Includes', value: '1 umbrella, 2 chairs' },
          { key: 'Setup', value: 'We set up for you' },
          { key: 'Location', value: 'Choose your spot' },
        ],
        location: { type: 'Point', coordinates: [105.701, 18.801] },
        address: 'Cua Lo Beach, central area',
        rating: 4.3,
        totalReviews: 156,
        availability: true,
        quantity: 100,
        contact: { phone: '+84 238 456 7894' },
        deposit: { required: false },
        terms: ['Available 8 AM - 6 PM', 'Subject to weather', 'Prime spots first-come first-served'],
        popular: false,
        active: true,
        createdBy: admin._id,
      },
    ]);

    console.log('🚗 Created services');

    console.log('\n✅ Database seeded successfully!');
    console.log('\n📌 Login credentials:');
    console.log('   Admin: admin@cualotravel.com / admin123');
    console.log('   User:  user@example.com / user123\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
