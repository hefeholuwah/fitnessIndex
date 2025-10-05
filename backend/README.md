# Fitness Studio Index - Backend API

A comprehensive Node.js Express backend API for the Fitness Studio Index platform, providing studio management, scoring, rankings, analytics, and user authentication.

## Features

- **Studio Management**: CRUD operations for fitness studios
- **Scoring System**: Comprehensive 0-100 index scoring with weighted factors
- **Rankings**: Dynamic rankings by various categories
- **Search & Filtering**: Advanced search with multiple filters
- **Analytics**: Comprehensive tracking and reporting
- **User Authentication**: JWT-based authentication with role management
- **Admin Panel**: Administrative functions for managing studios and users
- **API Documentation**: Swagger/OpenAPI documentation

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Winston** - Logging
- **Swagger** - API documentation
- **Jest** - Testing

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env
   # Edit .env with your configuration
   ```

4. **Start MongoDB**
   ```bash
   # Using Docker
   docker run -d -p 27017:27017 --name mongodb mongo:latest
   
   # Or install MongoDB locally
   # Follow MongoDB installation guide for your OS
   ```

5. **Seed the database**
   ```bash
   npm run seed
   ```

6. **Start the development server**
   ```bash
   npm run dev
   ```

## Environment Variables

Create a `.env` file in the backend directory with the following variables:

```env
# Server Configuration
NODE_ENV=development
PORT=3001
API_URL=http://localhost:3001/api
FRONTEND_URL=http://localhost:5173

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/fitness-studio-index

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRE=30d

# External API Keys
GOOGLE_PLACES_API_KEY=your-google-places-api-key
YELP_API_KEY=your-yelp-api-key

# Logging Configuration
LOG_LEVEL=info
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update user profile
- `PUT /api/auth/change-password` - Change password

### Studios
- `GET /api/studios` - Get all studios (with filtering)
- `GET /api/studios/:id` - Get studio by ID
- `GET /api/studios/:id/profile` - Get detailed studio profile
- `POST /api/studios` - Create studio (admin only)
- `PUT /api/studios/:id` - Update studio (admin only)
- `DELETE /api/studios/:id` - Delete studio (admin only)

### Rankings
- `GET /api/rankings` - Get rankings by category
- `GET /api/rankings/top/:category` - Get top studios by category
- `GET /api/rankings/compare` - Compare studios
- `GET /api/rankings/categories` - Get ranking categories
- `GET /api/rankings/stats` - Get ranking statistics

### Search
- `POST /api/search` - Advanced search
- `GET /api/search/suggestions` - Get search suggestions
- `GET /api/search/filters` - Get available filters

### Analytics
- `GET /api/analytics/dashboard` - Get dashboard analytics (admin)
- `GET /api/analytics/search-trends` - Get search trends (admin)
- `GET /api/analytics/studio/:id` - Get studio performance (admin)
- `POST /api/analytics/track` - Track custom event

### Admin
- `GET /api/admin/dashboard` - Get admin dashboard
- `GET /api/admin/studios` - Get all studios for admin
- `PATCH /api/admin/studios/:id/status` - Update studio status
- `GET /api/admin/users` - Get all users
- `PATCH /api/admin/users/:id/role` - Update user role

## Scoring System

The API includes a comprehensive scoring system that evaluates studios on 8 weighted factors:

1. **Affordability (20%)** - Price competitiveness and value
2. **Cleanliness (15%)** - Facility maintenance and hygiene
3. **Accessibility (15%)** - Inclusive features and adaptive programs
4. **Trainers (15%)** - Quality and certification of instructors
5. **Classes (15%)** - Variety and quality of fitness programs
6. **Amenities (10%)** - Available facilities and equipment
7. **Location (5%)** - Convenience and accessibility
8. **Reviews (5%)** - Customer satisfaction scores

## Database Schema

### Studio Model
- Basic information (name, description, rating, etc.)
- Location data with geospatial indexing
- Amenities and classes arrays
- Instructor and review data
- Scoring factors and index score
- Analytics data (view count, clicks, etc.)

### User Model
- Authentication data
- User preferences and search history
- Favorite studios and comparison history
- Role-based access control

### Analytics Models
- Search events tracking
- Click events tracking
- Filter usage analytics
- User engagement metrics
- Affiliate click tracking

## API Documentation

Once the server is running, visit `http://localhost:3001/api-docs` for interactive API documentation powered by Swagger.

## Testing

Run the test suite:
```bash
npm test
```

## Deployment

### Using Docker

1. **Build the Docker image**
   ```bash
   docker build -t fitness-studio-api .
   ```

2. **Run the container**
   ```bash
   docker run -p 3001:3001 --env-file .env fitness-studio-api
   ```

### Using PM2

1. **Install PM2**
   ```bash
   npm install -g pm2
   ```

2. **Start the application**
   ```bash
   pm2 start src/server.js --name fitness-api
   ```

3. **Save PM2 configuration**
   ```bash
   pm2 save
   pm2 startup
   ```

## Monitoring and Logging

- **Winston** is used for structured logging
- Logs are written to `logs/` directory
- Error logs are separated from general logs
- Log level can be configured via environment variables

## Security Features

- **Helmet.js** for security headers
- **CORS** configuration for cross-origin requests
- **Rate limiting** to prevent abuse
- **JWT authentication** with secure token handling
- **Input validation** using express-validator
- **Password hashing** using bcryptjs

## Performance Optimizations

- **MongoDB indexing** for efficient queries
- **Compression** middleware for response compression
- **Pagination** for large datasets
- **Geospatial queries** for location-based searches
- **Aggregation pipelines** for analytics

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support, email support@fitnessindex.com or create an issue in the repository.
