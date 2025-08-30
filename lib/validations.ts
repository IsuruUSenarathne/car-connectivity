import { z } from 'zod'
import { UserRole, BookingStatus } from '@prisma/client'

// Auth schemas
export const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  phone: z.string().optional(),
  role: z.nativeEnum(UserRole),
  // Service center specific fields
  businessName: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  zipCode: z.string().optional(),
  licenseNumber: z.string().optional(),
})

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
})

export const resetPasswordSchema = z.object({
  email: z.string().email(),
})

export const changePasswordSchema = z.object({
  currentPassword: z.string(),
  newPassword: z.string().min(8),
})

// User schemas
export const updateProfileSchema = z.object({
  firstName: z.string().min(1).optional(),
  lastName: z.string().min(1).optional(),
  phone: z.string().optional(),
  dateOfBirth: z.string().datetime().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  zipCode: z.string().optional(),
})

// Vehicle schemas
export const createVehicleSchema = z.object({
  make: z.string().min(1),
  model: z.string().min(1),
  year: z.number().int().min(1900).max(new Date().getFullYear() + 2),
  color: z.string().optional(),
  licensePlate: z.string().optional(),
  vin: z.string().optional(),
  mileage: z.number().int().min(0).optional(),
  notes: z.string().optional(),
})

export const updateVehicleSchema = createVehicleSchema.partial()

// Service Center schemas
export const updateServiceCenterSchema = z.object({
  businessName: z.string().min(1).optional(),
  description: z.string().optional(),
  address: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  zipCode: z.string().optional(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  phone: z.string().optional(),
  email: z.string().email().optional(),
  website: z.string().url().optional(),
  mondayHours: z.string().optional(),
  tuesdayHours: z.string().optional(),
  wednesdayHours: z.string().optional(),
  thursdayHours: z.string().optional(),
  fridayHours: z.string().optional(),
  saturdayHours: z.string().optional(),
  sundayHours: z.string().optional(),
})

export const serviceCenterSearchSchema = z.object({
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  radius: z.number().min(1).max(100).optional(), // km
  services: z.array(z.string()).optional(),
  minRating: z.number().min(1).max(5).optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  page: z.number().int().min(1).optional(),
  limit: z.number().int().min(1).max(50).optional(),
})

// Booking schemas
export const createBookingSchema = z.object({
  serviceCenterId: z.string().uuid(),
  vehicleId: z.string().uuid(),
  serviceIds: z.array(z.string().uuid()).min(1),
  scheduledDate: z.string().datetime(),
  scheduledTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/),
  notes: z.string().optional(),
})

export const updateBookingSchema = z.object({
  status: z.nativeEnum(BookingStatus).optional(),
  scheduledDate: z.string().datetime().optional(),
  scheduledTime: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/).optional(),
  notes: z.string().optional(),
  cancellationReason: z.string().optional(),
})

// Review schemas
export const createReviewSchema = z.object({
  serviceCenterId: z.string().uuid(),
  bookingId: z.string().uuid(),
  rating: z.number().int().min(1).max(5),
  comment: z.string().optional(),
})

export const updateReviewSchema = z.object({
  rating: z.number().int().min(1).max(5).optional(),
  comment: z.string().optional(),
})

// Payment schemas
export const createPaymentSchema = z.object({
  amount: z.number().positive(),
  paymentMethod: z.string(),
  bookingId: z.string().uuid().optional(),
  userSubscriptionId: z.string().uuid().optional(),
})

// Subscription schemas
export const createSubscriptionSchema = z.object({
  subscriptionPlanId: z.string().uuid(),
  paymentMethod: z.string(),
})

// Service schemas
export const createServiceSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  category: z.string().min(1),
})

export const updateServiceSchema = createServiceSchema.partial()

// Service Center Service schemas
export const createServiceCenterServiceSchema = z.object({
  serviceId: z.string().uuid(),
  price: z.number().positive(),
  estimatedTime: z.number().int().positive(),
  description: z.string().optional(),
})

export const updateServiceCenterServiceSchema = createServiceCenterServiceSchema.partial()

// Notification schemas
export const createNotificationSchema = z.object({
  userId: z.string().uuid(),
  type: z.string(),
  title: z.string().min(1),
  message: z.string().min(1),
  metadata: z.record(z.any()).optional(),
})

// File upload schema
export const fileUploadSchema = z.object({
  entityType: z.enum(['user', 'vehicle', 'service_center', 'review']),
  entityId: z.string().uuid(),
})
