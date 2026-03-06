# Cua Lo Travel - Tourism Platform

![Cua Lo Beach](https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&h=400&fit=crop)

A full-stack tourism web application for Cua Lo beach in Nghe An, Vietnam. Built with Next.js, Express, MongoDB, and modern web technologies.

## 🌟 Features

### User Features
- **Authentication**: Register, login with JWT authentication
- **Hotels**: Browse, filter, and book hotels near Cua Lo beach
- **Restaurants**: Discover seafood restaurants with menus and reviews
- **Tours**: Book guided tours (island tours, fishing trips, cultural tours)
- **Services**: Rent motorbikes, electric cars, equipment, and hire photographers
- **Reviews**: Rate and review hotels, restaurants, tours, and services
- **Favorites**: Save favorite places
- **Bookings**: Manage your bookings
- **Profile**: Update user profile and avatar

### Admin Features
- **Dashboard**: Overview of all bookings, users, and listings
- **Manage Content**: Create, update, and delete hotels, restaurants, tours, and services
- **Approve Reviews**: Moderate user reviews before publishing
- **User Management**: View and manage registered users

### Technical Features
- **Responsive Design**: Mobile-first design with TailwindCSS
- **SEO Optimized**: Server-side rendering with Next.js
- **Image Optimization**: Cloudinary integration for image storage
- **Interactive Maps**: Google Maps API integration (ready to configure)
- **Rating System**: Advanced rating and review system
- **Search & Filter**: Powerful search and filtering capabilities
- **Pagination**: Efficient data loading with pagination

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 (React 18)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **State Management**: React Context API
- **HTTP Client**: Axios
- **UI Components**: Custom components with React Icons
- **Notifications**: React Toastify

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: Helmet, CORS, Rate Limiting
- **File Upload**: Multer + Cloudinary
- **Validation**: Express Validator

### DevOps
- **Containerization**: Docker & Docker Compose
- **Process Management**: Nodemon (development)
- **Version Control**: Git

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher)
- **MongoDB** (v7.0 or higher)
- **npm** or **yarn**
- **Docker & Docker Compose** (optional, for containerized deployment)

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
cd DuLichCuaLo
```

### 2. Environment Configuration

Create a `.env` file in the root directory using the provided template:

```bash
cp .env.example .env
```

Edit `.env` and add your configuration:

```env
# Backend Configuration
PORT=5000
NODE_ENV=development

# MongoDB
MONGODB_URI=mongodb://localhost:27017/cualo-travel

# JWT Secret (change this!)
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d

# Cloudinary Configuration (sign up at cloudinary.com)
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Google Maps API (get key from Google Cloud Console)
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key

# URLs
FRONTEND_URL=http://localhost:3000
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### 3. Install Dependencies

```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 4. Seed the Database

Populate the database with sample data:

```bash
cd backend
npm run seed
```

This will create:
- 2 users (admin and regular user)
- 5 hotels
- 5 restaurants
- 5 tours
- 5 services

**Default Login Credentials:**
- **Admin**: `admin@cualotravel.com` / `admin123`
- **User**: `user@example.com` / `user123`

### 5. Run the Application

#### Option A: Run Both (Recommended for Development)

From the root directory:

```bash
npm run dev
```

This starts both backend (port 5000) and frontend (port 3000) concurrently.

#### Option B: Run Separately

**Backend:**
```bash
cd backend
npm run dev
```

**Frontend:**
```bash
cd frontend
npm run dev
```

### 6. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/health

## 🐳 Docker Deployment

### Using Docker Compose (Recommended)

1. Ensure Docker and Docker Compose are installed
2. Create `.env` file with your configuration
3. Run:

```bash
docker-compose up -d
```

This will start:
- MongoDB container
- Backend API container
- Frontend container

To stop:

```bash
docker-compose down
```

To view logs:

```bash
docker-compose logs -f
```

### Building Individual Containers

**Backend:**
```bash
cd backend
docker build -t cualo-backend .
docker run -p 5000:5000 --env-file ../.env cualo-backend
```

**Frontend:**
```bash
cd frontend
docker build -t cualo-frontend .
docker run -p 3000:3000 cualo-frontend
```

## 📁 Project Structure

```
DuLichCuaLo/
├── backend/                  # Express.js backend
│   ├── database/            # Database utilities
│   │   └── seed.js         # Seed script
│   ├── middleware/          # Custom middleware
│   │   └── auth.js         # Authentication middleware
│   ├── models/              # Mongoose models
│   │   ├── User.js
│   │   ├── Hotel.js
│   │   ├── Restaurant.js
│   │   ├── Tour.js
│   │   ├── Service.js
│   │   ├── Booking.js
│   │   └── Review.js
│   ├── routes/              # API routes
│   │   ├── auth.js
│   │   ├── hotels.js
│   │   ├── restaurants.js
│   │   ├── tours.js
│   │   ├── services.js
│   │   ├── bookings.js
│   │   ├── reviews.js
│   │   ├── users.js
│   │   └── upload.js
│   ├── server.js            # Express server
│   ├── package.json
│   └── Dockerfile
│
├── frontend/                 # Next.js frontend
│   ├── src/
│   │   ├── app/             # Next.js 14 App Router
│   │   │   ├── layout.tsx  # Root layout
│   │   │   ├── page.tsx    # Home page
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   ├── hotels/
│   │   │   ├── restaurants/
│   │   │   ├── tours/
│   │   │   └── services/
│   │   ├── components/      # React components
│   │   │   ├── layout/
│   │   │   │   ├── Navbar.tsx
│   │   │   │   └── Footer.tsx
│   │   │   └── cards/
│   │   │       ├── HotelCard.tsx
│   │   │       ├── RestaurantCard.tsx
│   │   │       ├── TourCard.tsx
│   │   │       └── ServiceCard.tsx
│   │   ├── context/         # React Context
│   │   │   └── AuthContext.tsx
│   │   ├── lib/             # Utilities
│   │   │   └── api.ts      # API client
│   │   ├── types/           # TypeScript types
│   │   │   └── index.ts
│   │   └── styles/          # Global styles
│   │       └── globals.css
│   ├── public/              # Static files
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.js
│   └── Dockerfile
│
├── docker-compose.yml        # Docker Compose configuration
├── .env.example             # Environment variables template
├── .gitignore
├── package.json             # Root package.json
└── README.md                # This file
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Hotels
- `GET /api/hotels` - Get all hotels (with filters)
- `GET /api/hotels/:id` - Get single hotel
- `POST /api/hotels` - Create hotel (admin only)
- `PUT /api/hotels/:id` - Update hotel (admin only)
- `DELETE /api/hotels/:id` - Delete hotel (admin only)

### Restaurants
- `GET /api/restaurants` - Get all restaurants
- `GET /api/restaurants/:id` - Get single restaurant
- `POST /api/restaurants` - Create restaurant (admin only)
- `PUT /api/restaurants/:id` - Update restaurant (admin only)
- `DELETE /api/restaurants/:id` - Delete restaurant (admin only)

### Tours
- `GET /api/tours` - Get all tours
- `GET /api/tours/:id` - Get single tour
- `POST /api/tours` - Create tour (admin only)
- `PUT /api/tours/:id` - Update tour (admin only)
- `DELETE /api/tours/:id` - Delete tour (admin only)

### Services
- `GET /api/services` - Get all services
- `GET /api/services/:id` - Get single service
- `POST /api/services` - Create service (admin only)
- `PUT /api/services/:id` - Update service (admin only)
- `DELETE /api/services/:id` - Delete service (admin only)

### Bookings
- `GET /api/bookings` - Get user bookings (protected)
- `GET /api/bookings/:id` - Get single booking (protected)
- `POST /api/bookings` - Create booking (protected)
- `PUT /api/bookings/:id` - Update booking (protected)
- `DELETE /api/bookings/:id` - Cancel booking (protected)

### Reviews
- `GET /api/reviews` - Get reviews (with filters)
- `POST /api/reviews` - Create review (protected)
- `PUT /api/reviews/:id` - Update review (protected)
- `DELETE /api/reviews/:id` - Delete review (protected)
- `PUT /api/reviews/:id/approve` - Approve review (admin only)
- `PUT /api/reviews/:id/like` - Like review (protected)

### Users
- `GET /api/users/profile` - Get user profile (protected)
- `PUT /api/users/profile` - Update profile (protected)
- `GET /api/users/favorites` - Get favorites (protected)
- `PUT /api/users/favorites` - Add/remove favorite (protected)

### Upload
- `POST /api/upload` - Upload single image (protected)
- `POST /api/upload/multiple` - Upload multiple images (protected)
- `DELETE /api/upload/:publicId` - Delete image (protected)

## 🎨 UI Components

The application includes pre-built, reusable components:

- **Navbar**: Responsive navigation with user menu
- **Footer**: Site links and contact information
- **HotelCard**: Hotel listing card with image, rating, price
- **RestaurantCard**: Restaurant card with cuisine and price range
- **TourCard**: Tour card with duration and group size
- **ServiceCard**: Service rental card with pricing

## 🔒 Security Features

- JWT authentication with secure token storage
- Password hashing with bcrypt
- Protected API routes
- CORS configuration
- Rate limiting to prevent abuse
- Helmet for security headers
- Input validation and sanitization

## 🌐 Third-Party Services

### Cloudinary (Image Storage)
1. Sign up at [cloudinary.com](https://cloudinary.com)
2. Get your Cloud Name, API Key, and API Secret
3. Add to `.env` file

### Google Maps API
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Enable Maps JavaScript API
3. Create API key
4. Add to `.env` file

## 📱 Mobile Responsiveness

The application is fully responsive and works on:
- 📱 Mobile phones (320px+)
- 📱 Tablets (768px+)
- 💻 Laptops (1024px+)
- 🖥️ Desktops (1280px+)

## 🧪 Testing

### Manual Testing
1. Register a new user account
2. Login and browse hotels, restaurants, tours
3. Add items to favorites
4. Create a booking
5. Leave a review
6. Test admin features with admin account

### API Testing
Use tools like Postman or curl:

```bash
# Health check
curl http://localhost:5000/health

# Get hotels
curl http://localhost:5000/api/hotels

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"user123"}'
```

## 🚀 Production Deployment

### Environment Variables
Ensure all production environment variables are set:
- Change `JWT_SECRET` to a strong random string
- Set `NODE_ENV=production`
- Use production MongoDB URI
- Configure CORS for production frontend URL

### Build Frontend
```bash
cd frontend
npm run build
```

### Start Production Servers
```bash
# Backend
cd backend
npm start

# Frontend
cd frontend
npm start
```

### Recommended Hosting Platforms
- **Frontend**: Vercel, Netlify, AWS Amplify
- **Backend**: Heroku, Railway, DigitalOcean, AWS EC2
- **Database**: MongoDB Atlas, AWS DocumentDB

## 🐛 Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check connection string in `.env`

### Port Already in Use
- Kill process: `lsof -ti:5000 | xargs kill` (Mac/Linux)
- Or change port in `.env`

### Cloudinary Upload Fails
- Verify credentials in `.env`
- Check internet connection
- Ensure image file is valid

### Frontend Can't Reach Backend
- Verify `NEXT_PUBLIC_API_URL` in `.env`
- Check if backend is running
- Check CORS configuration

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👥 Authors

Developed for Cua Lo Travel tourism platform.

## 🙏 Acknowledgments

- Images from Unsplash
- Icons from React Icons
- UI inspiration from Airbnb and Booking.com

## 📧 Support

For support, email support@cualotravel.com or create an issue in the repository.

---

**Happy Coding! 🚀🏖️**
