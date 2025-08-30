# Automotive Service Platform

A comprehensive full-stack automotive service platform built with Next.js 15, connecting car owners with service centers through intelligent booking, subscription management, and real-time notifications.

## 🚀 Features

### Core Functionality
- **Dual Authentication System** - JWT-based auth for car owners and service centers
- **Location-Based Service Discovery** - Find nearby service centers with radius search
- **Smart Booking System** - Multi-step appointment scheduling with conflict prevention
- **Subscription Management** - Tiered plans with automated billing and benefits
- **Payment Processing** - Secure payment handling with transaction history
- **Review & Rating System** - User reviews with moderation and spam prevention
- **Real-Time Notifications** - In-app and email notifications for booking updates
- **Vehicle Management** - Complete vehicle profiles with maintenance history

### Business Logic
- **Role-Based Access Control** - Granular permissions for owners, service centers, and admins
- **Booking Conflict Prevention** - Automatic scheduling conflict detection
- **Maintenance Reminders** - Intelligent alerts based on vehicle data and service history
- **Dynamic Pricing** - Service centers can set custom pricing for services
- **Subscription Benefits** - Automatic discount application and premium features
- **Review Moderation** - Content filtering and spam detection

## 🛠 Technology Stack

### Frontend
- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Radix UI** for component primitives
- **React Hook Form** with Zod validation
- **Lucide React** for icons

### Backend
- **Next.js API Routes** for serverless functions
- **Prisma ORM** with PostgreSQL
- **JWT Authentication** with refresh tokens
- **Nodemailer** for email services
- **Multer** for file uploads
- **bcryptjs** for password hashing

### Database
- **PostgreSQL** as primary database
- **14 optimized tables** with proper indexing
- **ACID transactions** for data consistency
- **Automated migrations** with Prisma

## 📁 Project Structure

```
automotive-platform/
├── app/                      # Next.js App Router
│   ├── api/                 # Backend API routes
│   │   ├── auth/           # Authentication endpoints
│   │   ├── users/          # User management
│   │   ├── service-centers/ # Service center APIs
│   │   ├── bookings/       # Booking system
│   │   ├── payments/       # Payment processing
│   │   ├── reviews/        # Review system
│   │   ├── notifications/  # Notification APIs
│   │   ├── subscriptions/  # Subscription management
│   │   ├── upload/         # File upload
│   │   └── admin/          # Admin endpoints
│   ├── auth/               # Authentication pages
│   ├── dashboard/          # Dashboard pages
│   ├── services/           # Service center directory
│   ├── book/               # Booking flow
│   ├── payment/            # Payment pages
│   └── subscription/       # Subscription management
├── components/              # Reusable React components
├── lib/                    # Utility libraries
│   ├── auth.ts            # JWT authentication
│   ├── db.ts              # Database connection
│   ├── email.ts           # Email templates
│   ├── middleware.ts      # API middleware
│   ├── validations.ts     # Zod schemas
│   └── maintenance.ts     # Background jobs
├── prisma/                 # Database schema and migrations
│   ├── schema.prisma      # Database schema
│   └── seed.ts            # Sample data
└── uploads/               # File storage directory
```

## 🗄 Database Schema

### Core Tables
- **Users** - Authentication and profile data with role-based fields
- **ServiceCenters** - Business profiles with location data and services
- **Vehicles** - User vehicles with maintenance tracking
- **Bookings** - Appointment system with status tracking
- **Services** - Service catalog with categories
- **ServiceCenterServices** - Pricing and availability per center

### Business Tables
- **SubscriptionPlans** - Tiered service plans
- **UserSubscriptions** - Active subscriptions with billing
- **Payments** - Transaction records and history
- **Reviews** - Rating system with moderation
- **Notifications** - Real-time alerts and emails
- **Availability** - Service center scheduling
- **MaintenanceHistory** - Vehicle service records
- **Files** - Image and document storage

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- PostgreSQL 12+
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd automotive-platform
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp env.example .env
```

Edit `.env` with your configuration:
```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/automotive_platform"

# JWT
JWT_SECRET="your-super-secret-jwt-key"
JWT_REFRESH_SECRET="your-super-secret-refresh-key"

# Email (Gmail example)
EMAIL_HOST="smtp.gmail.com"
EMAIL_PORT=587
EMAIL_USER="your-email@gmail.com"
EMAIL_PASSWORD="your-app-password"
EMAIL_FROM="noreply@automotive-platform.com"
```

4. **Set up the database**
```bash
# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Seed with sample data
npm run db:seed
```

5. **Start development server**
```bash
npm run dev
```

Visit `http://localhost:3000` to see the application.

## 📝 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh JWT token
- `POST /api/auth/reset-password` - Password reset
- `GET /api/auth/me` - Get current user

### Service Center Endpoints
- `GET /api/service-centers` - Search service centers with location/filters
- `GET /api/service-centers/[id]` - Get service center details
- `PUT /api/service-centers/[id]` - Update service center (owner only)
- `GET /api/service-centers/[id]/availability` - Get availability
- `POST /api/service-centers/[id]/availability` - Update availability

### Booking Endpoints
- `GET /api/bookings` - Get user bookings
- `POST /api/bookings` - Create new booking
- `GET /api/bookings/[id]` - Get booking details
- `PUT /api/bookings/[id]` - Update booking status
- `DELETE /api/bookings/[id]` - Cancel booking

### Payment Endpoints
- `GET /api/payments` - Get payment history
- `POST /api/payments` - Process payment
- `GET /api/subscriptions` - Get user subscription
- `POST /api/subscriptions` - Create subscription

## 🔧 Configuration

### Email Setup
Configure SMTP settings in your `.env` file. For Gmail:
1. Enable 2-factor authentication
2. Generate an app password
3. Use the app password in `EMAIL_PASSWORD`

### File Upload
Files are stored locally in the `uploads/` directory. For production:
1. Configure cloud storage (AWS S3, Cloudinary)
2. Update upload handlers in `app/api/upload/route.ts`
3. Modify file serving in `app/api/static/uploads/[...path]/route.ts`

### Payment Integration
The current implementation simulates payments. For production:
1. Sign up for Stripe
2. Add Stripe keys to `.env`
3. Implement Stripe webhook handlers
4. Update payment processing logic

## 🏗 Sample Data

The seed script creates:
- **3 sample accounts** (admin, car owner, service center)
- **15 automotive services** across different categories
- **5 subscription plans** (monthly/yearly options)
- **1 sample vehicle** with maintenance history
- **1 service center** with 10 available services
- **30 days** of availability slots

### Test Accounts
- **Admin**: admin@automotive-platform.com / admin123
- **Car Owner**: owner@example.com / owner123
- **Service Center**: center@example.com / center123

## 🔒 Security Features

### Authentication & Authorization
- JWT tokens with refresh mechanism
- Role-based access control (RBAC)
- Password hashing with bcrypt
- Rate limiting on sensitive endpoints

### Data Protection
- Input validation with Zod schemas
- SQL injection prevention with Prisma
- File upload restrictions and validation
- CORS configuration

### API Security
- Request rate limiting
- Authentication middleware
- Input sanitization
- Error handling without data leakage

## 📊 Monitoring & Maintenance

### Background Jobs
Implement cron jobs or use services like Vercel Cron for:
- `checkMaintenanceReminders()` - Daily vehicle maintenance alerts
- `checkBookingReminders()` - Appointment reminders 24h before
- `processSubscriptionRenewals()` - Automated subscription billing

### Database Maintenance
- Regular backups
- Index optimization
- Query performance monitoring
- Data archival for old records

## 🚀 Deployment

### Environment Setup
1. Set up PostgreSQL database (AWS RDS, Supabase, etc.)
2. Configure environment variables
3. Set up email service (SendGrid, AWS SES)
4. Configure file storage (AWS S3, Cloudinary)

### Vercel Deployment
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod

# Set environment variables
vercel env add DATABASE_URL
vercel env add JWT_SECRET
# ... add all environment variables
```

### Docker Deployment
```bash
# Build image
docker build -t automotive-platform .

# Run container
docker run -p 3000:3000 automotive-platform
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [Radix UI](https://radix-ui.com/)
- Database ORM by [Prisma](https://prisma.io/)
- Styling with [Tailwind CSS](https://tailwindcss.com/)

---

**Happy coding! 🚗✨**
