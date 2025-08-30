# Automotive Platform API Documentation

## Base URL
```
http://localhost:3000/api
```

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

## Response Format

### Success Response
```json
{
  "data": {...},
  "message": "Success message (optional)"
}
```

### Error Response
```json
{
  "error": "Error message",
  "details": [...] // Optional validation errors
}
```

## Authentication Endpoints

### Register User
```
POST /auth/register
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+1234567890",
  "role": "OWNER", // or "SERVICE_CENTER"
  // For SERVICE_CENTER role:
  "businessName": "My Auto Shop",
  "address": "123 Main St",
  "city": "San Francisco",
  "state": "CA",
  "zipCode": "94102"
}
```

**Response:**
```json
{
  "user": {...},
  "accessToken": "jwt_token",
  "refreshToken": "refresh_token"
}
```

### Login
```
POST /auth/login
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

### Refresh Token
```
POST /auth/refresh
```

**Request Body:**
```json
{
  "refreshToken": "refresh_token"
}
```

### Get Current User
```
GET /auth/me
```
*Requires authentication*

## User Management

### Get User Profile
```
GET /users/profile
```
*Requires authentication*

### Update Profile
```
PUT /users/profile
```
*Requires authentication*

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "phone": "+1234567890",
  "address": "123 Main St",
  "city": "San Francisco"
}
```

### Get User Vehicles
```
GET /users/vehicles
```
*Requires authentication (OWNER only)*

### Create Vehicle
```
POST /users/vehicles
```
*Requires authentication (OWNER only)*

**Request Body:**
```json
{
  "make": "Toyota",
  "model": "Camry",
  "year": 2020,
  "color": "Silver",
  "licensePlate": "ABC123",
  "vin": "1234567890",
  "mileage": 45000
}
```

### Get Vehicle Details
```
GET /users/vehicles/{id}
```
*Requires authentication (OWNER only)*

### Update Vehicle
```
PUT /users/vehicles/{id}
```
*Requires authentication (OWNER only)*

### Delete Vehicle
```
DELETE /users/vehicles/{id}
```
*Requires authentication (OWNER only)*

### Get Dashboard Data
```
GET /users/dashboard
```
*Requires authentication*

Returns different data based on user role (OWNER vs SERVICE_CENTER).

## Service Centers

### Search Service Centers
```
GET /service-centers?latitude=37.7749&longitude=-122.4194&radius=25&services=Oil Change&minRating=4.0&page=1&limit=20
```

**Query Parameters:**
- `latitude` (optional): Latitude for location-based search
- `longitude` (optional): Longitude for location-based search
- `radius` (optional): Search radius in kilometers (default: 50)
- `services` (optional): Comma-separated list of service names
- `minRating` (optional): Minimum rating filter (1-5)
- `city` (optional): City name filter
- `state` (optional): State filter
- `page` (optional): Page number (default: 1)
- `limit` (optional): Results per page (default: 20)

### Get Service Center Details
```
GET /service-centers/{id}
```

### Update Service Center
```
PUT /service-centers/{id}
```
*Requires authentication (SERVICE_CENTER owner only)*

### Get Service Center Services
```
GET /service-centers/{id}/services
```

### Add Service to Center
```
POST /service-centers/{id}/services
```
*Requires authentication (SERVICE_CENTER owner only)*

**Request Body:**
```json
{
  "serviceId": "service-uuid",
  "price": 89.99,
  "estimatedTime": 60,
  "description": "Professional oil change service"
}
```

### Get Availability
```
GET /service-centers/{id}/availability?startDate=2024-01-01&endDate=2024-01-31
```

### Update Availability
```
POST /service-centers/{id}/availability
```
*Requires authentication (SERVICE_CENTER owner only)*

**Request Body:**
```json
{
  "date": "2024-01-15",
  "timeSlots": ["09:00", "10:00", "11:00", "14:00", "15:00"],
  "isBlocked": false,
  "notes": "Normal operating hours"
}
```

## Bookings

### Get User Bookings
```
GET /bookings?status=PENDING&page=1&limit=20
```
*Requires authentication*

**Query Parameters:**
- `status` (optional): Filter by booking status
- `page` (optional): Page number
- `limit` (optional): Results per page

### Create Booking
```
POST /bookings
```
*Requires authentication (OWNER only)*

**Request Body:**
```json
{
  "serviceCenterId": "center-uuid",
  "vehicleId": "vehicle-uuid",
  "serviceIds": ["service1-uuid", "service2-uuid"],
  "scheduledDate": "2024-01-15T00:00:00Z",
  "scheduledTime": "10:00",
  "notes": "Please check brakes carefully"
}
```

### Get Booking Details
```
GET /bookings/{id}
```
*Requires authentication*

### Update Booking
```
PUT /bookings/{id}
```
*Requires authentication*

**Request Body:**
```json
{
  "status": "CONFIRMED",
  "scheduledDate": "2024-01-16T00:00:00Z",
  "scheduledTime": "11:00",
  "notes": "Updated appointment time"
}
```

### Cancel Booking
```
DELETE /bookings/{id}
```
*Requires authentication*

## Payments

### Get Payment History
```
GET /payments?page=1&limit=20
```
*Requires authentication*

### Process Payment
```
POST /payments
```
*Requires authentication*

**Request Body:**
```json
{
  "amount": 150.00,
  "paymentMethod": "card",
  "bookingId": "booking-uuid", // optional
  "userSubscriptionId": "subscription-uuid" // optional
}
```

## Subscriptions

### Get Subscription Plans
```
GET /subscriptions/plans
```

### Get User Subscription
```
GET /subscriptions
```
*Requires authentication*

### Create Subscription
```
POST /subscriptions
```
*Requires authentication (OWNER only)*

**Request Body:**
```json
{
  "subscriptionPlanId": "plan-uuid",
  "paymentMethod": "card"
}
```

### Cancel Subscription
```
POST /subscriptions/{id}/cancel
```
*Requires authentication*

## Reviews

### Get Reviews
```
GET /reviews?serviceCenterId=center-uuid&page=1&limit=20
```

### Create Review
```
POST /reviews
```
*Requires authentication (OWNER only)*

**Request Body:**
```json
{
  "serviceCenterId": "center-uuid",
  "bookingId": "booking-uuid",
  "rating": 5,
  "comment": "Excellent service!"
}
```

### Update Review
```
PUT /reviews/{id}
```
*Requires authentication (review author only)*

### Delete Review
```
DELETE /reviews/{id}
```
*Requires authentication (review author only)*

### Moderate Review
```
POST /reviews/{id}/moderate
```
*Requires authentication (ADMIN only)*

**Request Body:**
```json
{
  "isApproved": true,
  "moderatorNotes": "Review meets guidelines"
}
```

## Notifications

### Get Notifications
```
GET /notifications?unreadOnly=true&page=1&limit=20
```
*Requires authentication*

### Mark Notification as Read
```
POST /notifications/{id}/read
```
*Requires authentication*

### Mark All as Read
```
POST /notifications/mark-all-read
```
*Requires authentication*

## File Upload

### Upload File
```
POST /upload
```
*Requires authentication*

**Form Data:**
- `file`: File to upload (max 5MB, images only)
- `entityType`: "user", "vehicle", "service_center", or "review"
- `entityId`: UUID of the entity

**Response:**
```json
{
  "file": {
    "id": "file-uuid",
    "url": "/uploads/filename.jpg",
    "filename": "generated_filename.jpg",
    "originalName": "original.jpg",
    "size": 1024000
  }
}
```

## Services

### Get All Services
```
GET /services?category=Maintenance
```

**Query Parameters:**
- `category` (optional): Filter by service category

### Create Service
```
POST /services
```
*Requires authentication (ADMIN only)*

**Request Body:**
```json
{
  "name": "Oil Change",
  "description": "Complete oil and filter change",
  "category": "Maintenance"
}
```

## Admin Endpoints

### Get All Users
```
GET /admin/users?role=OWNER&search=john&page=1&limit=20
```
*Requires authentication (ADMIN only)*

### Get Platform Statistics
```
GET /admin/stats
```
*Requires authentication (ADMIN only)*

**Response:**
```json
{
  "overview": {
    "totalUsers": 1250,
    "totalOwners": 1000,
    "totalServiceCenters": 250,
    "totalBookings": 5000,
    "totalRevenue": 125000.00,
    "completedBookings": 4500,
    "pendingBookings": 150,
    "activeSubscriptions": 300,
    "totalReviews": 2500,
    "averageRating": 4.2
  },
  "monthlyGrowth": [...],
  "recentActivity": [...]
}
```

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `429` - Too Many Requests
- `500` - Internal Server Error

## Rate Limiting

Most endpoints are rate limited to 100 requests per 15-minute window per IP address. Authentication endpoints have stricter limits:

- Registration: 5 requests per 15 minutes
- Login: 10 requests per 15 minutes
- Password Reset: 3 requests per 15 minutes

## Pagination

Paginated endpoints return:
```json
{
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "totalPages": 8,
    "hasNext": true,
    "hasPrev": false
  }
}
```

## Error Handling

### Validation Errors
```json
{
  "error": "Invalid input data",
  "details": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ]
}
```

### Authentication Errors
```json
{
  "error": "Invalid token"
}
```

### Authorization Errors
```json
{
  "error": "Insufficient permissions"
}
```
