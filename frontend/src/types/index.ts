export interface User {
  _id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'user' | 'admin';
  phone?: string;
  address?: string;
  bio?: string;
  favorites?: any[];
}

export interface Hotel {
  _id: string;
  name: string;
  description: string;
  address: string;
  location: {
    type: string;
    coordinates: number[];
  };
  distanceFromBeach: number;
  pricePerNight: number;
  rating: number;
  totalReviews: number;
  images: { url: string; publicId: string }[];
  amenities: string[];
  roomTypes: RoomType[];
  contact: Contact;
  featured: boolean;
  active: boolean;
}

export interface RoomType {
  name: string;
  description: string;
  price: number;
  capacity: number;
  available: boolean;
}

export interface Restaurant {
  _id: string;
  name: string;
  description: string;
  address: string;
  location: {
    type: string;
    coordinates: number[];
  };
  cuisine: string[];
  priceRange: '$' | '$$' | '$$$' | '$$$$';
  rating: number;
  totalReviews: number;
  images: { url: string; publicId: string }[];
  menu: MenuItem[];
  openingHours: OpeningHours;
  contact: Contact;
  features: string[];
  popular: boolean;
  active: boolean;
}

export interface MenuItem {
  name: string;
  description: string;
  price: number;
  image?: string;
  category: string;
}

export interface OpeningHours {
  monday: { open: string; close: string };
  tuesday: { open: string; close: string };
  wednesday: { open: string; close: string };
  thursday: { open: string; close: string };
  friday: { open: string; close: string };
  saturday: { open: string; close: string };
  sunday: { open: string; close: string };
}

export interface Tour {
  _id: string;
  name: string;
  description: string;
  shortDescription: string;
  tourType: 'island' | 'fishing' | 'cultural' | 'adventure' | 'sightseeing' | 'food';
  duration: {
    value: number;
    unit: 'hours' | 'days';
  };
  price: number;
  groupSize: {
    min: number;
    max: number;
  };
  rating: number;
  totalReviews: number;
  images: { url: string; publicId: string }[];
  itinerary: Itinerary[];
  included: string[];
  excluded: string[];
  meetingPoint: {
    address: string;
    location: {
      type: string;
      coordinates: number[];
    };
  };
  contact: Contact;
  popular: boolean;
  active: boolean;
}

export interface Itinerary {
  time: string;
  activity: string;
  location: string;
}

export interface Service {
  _id: string;
  name: string;
  description: string;
  serviceType: 'motorbike' | 'electric-car' | 'photographer' | 'equipment' | 'other';
  price: {
    amount: number;
    unit: 'hour' | 'day' | 'session' | 'item';
  };
  images: { url: string; publicId: string }[];
  specifications: { key: string; value: string }[];
  location?: {
    type: string;
    coordinates: number[];
  };
  address?: string;
  rating: number;
  totalReviews: number;
  availability: boolean;
  quantity: number;
  contact: Contact;
  deposit: {
    required: boolean;
    amount?: number;
  };
  terms: string[];
  popular: boolean;
  active: boolean;
}

export interface Contact {
  phone?: string;
  email?: string;
  website?: string;
  facebook?: string;
}

// Geoapify Places
export interface Place {
  id: string;
  name: string;
  address: string;
  category: string;
  lat: number;
  lon: number;
  phone?: string | null;
  website?: string | null;
  opening_hours?: string | null;
}

export interface Booking {
  _id: string;
  user: string | User;
  itemType: 'hotel' | 'tour' | 'service';
  itemId: string;
  itemName: string;
  bookingDate: Date;
  checkIn?: Date;
  checkOut?: Date;
  numberOfGuests: number;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  paymentStatus: 'pending' | 'paid' | 'refunded';
  customerDetails: {
    name: string;
    email: string;
    phone: string;
    notes?: string;
  };
  specialRequests?: string;
  createdAt: Date;
}

export interface Review {
  _id: string;
  user: User;
  itemType: 'hotel' | 'restaurant' | 'tour' | 'service';
  itemId: string;
  rating: number;
  title?: string;
  comment: string;
  images: { url: string; publicId: string }[];
  likes: string[];
  approved: boolean;
  createdAt: Date;
}
