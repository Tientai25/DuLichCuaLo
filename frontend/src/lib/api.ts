import axios, { InternalAxiosRequestConfig } from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: any) => {
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  sendOtp: (email: string) =>
    api.post('/api/auth/send-otp', { email }),
  register: (data: { name: string; email: string; password: string; otp: string; phone?: string }) =>
    api.post('/api/auth/register', data),
  login: (data: { identifier: string; password: string }) =>
    api.post('/api/auth/login', data),
  getMe: () => api.get('/api/auth/me'),
};

// Hotels API
export const hotelsAPI = {
  getHotels: (params?: any) => api.get('/api/hotels', { params }),
  getHotel: (id: string) => api.get(`/api/hotels/${id}`),
  createHotel: (data: any) => api.post('/api/hotels', data),
  updateHotel: (id: string, data: any) => api.put(`/api/hotels/${id}`, data),
  deleteHotel: (id: string) => api.delete(`/api/hotels/${id}`),
};

// Restaurants API
export const restaurantsAPI = {
  getRestaurants: (params?: any) => api.get('/api/restaurants', { params }),
  getRestaurant: (id: string) => api.get(`/api/restaurants/${id}`),
  createRestaurant: (data: any) => api.post('/api/restaurants', data),
  updateRestaurant: (id: string, data: any) => api.put(`/api/restaurants/${id}`, data),
  deleteRestaurant: (id: string) => api.delete(`/api/restaurants/${id}`),
};

// Tours API
export const toursAPI = {
  getTours: (params?: any) => api.get('/api/tours', { params }),
  getTour: (id: string) => api.get(`/api/tours/${id}`),
  createTour: (data: any) => api.post('/api/tours', data),
  updateTour: (id: string, data: any) => api.put(`/api/tours/${id}`, data),
  deleteTour: (id: string) => api.delete(`/api/tours/${id}`),
};

// Services API
export const servicesAPI = {
  getServices: (params?: any) => api.get('/api/services', { params }),
  getService: (id: string) => api.get(`/api/services/${id}`),
  createService: (data: any) => api.post('/api/services', data),
  updateService: (id: string, data: any) => api.put(`/api/services/${id}`, data),
  deleteService: (id: string) => api.delete(`/api/services/${id}`),
};

// Bookings API
export const bookingsAPI = {
  getBookings: () => api.get('/api/bookings'),
  getBooking: (id: string) => api.get(`/api/bookings/${id}`),
  createBooking: (data: any) => api.post('/api/bookings', data),
  updateBooking: (id: string, data: any) => api.put(`/api/bookings/${id}`, data),
  deleteBooking: (id: string) => api.delete(`/api/bookings/${id}`),
};

// Reviews API
export const reviewsAPI = {
  getReviews: (params?: any) => api.get('/api/reviews', { params }),
  getReview: (id: string) => api.get(`/api/reviews/${id}`),
  createReview: (data: any) => api.post('/api/reviews', data),
  updateReview: (id: string, data: any) => api.put(`/api/reviews/${id}`, data),
  deleteReview: (id: string) => api.delete(`/api/reviews/${id}`),
  approveReview: (id: string) => api.put(`/api/reviews/${id}/approve`),
  likeReview: (id: string) => api.put(`/api/reviews/${id}/like`),
};

// Places API (Geoapify proxy)
export const placesAPI = {
  getNearby: (params?: {
    lat?: number;
    lon?: number;
    type?: 'hotel' | 'restaurant' | 'attraction' | 'all';
    radius?: number;
    limit?: number;
  }) => api.get('/api/places/nearby', { params }),
};

// Users API
export const usersAPI = {
  getProfile: () => api.get('/api/users/profile'),
  updateProfile: (data: any) => api.put('/api/users/profile', data),
  changePassword: (data: { currentPassword: string; newPassword: string }) =>
    api.put('/api/users/change-password', data),
  getFavorites: () => api.get('/api/users/favorites'),
  updateFavorites: (data: { itemType: string; itemId: string; action: 'add' | 'remove' }) =>
    api.put('/api/users/favorites', data),
  getUsers: () => api.get('/api/users'),
  deleteUser: (id: string) => api.delete(`/api/users/${id}`),
};

// Upload API
export const uploadAPI = {
  uploadImage: (file: File) => {
    const formData = new FormData();
    formData.append('image', file);
    return api.post('/api/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
  uploadMultiple: (files: File[]) => {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append('images', file);
    });
    return api.post('/api/upload/multiple', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
  deleteImage: (publicId: string) => api.delete(`/api/upload/${publicId}`),
};

export default api;
