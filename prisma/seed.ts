import { PrismaClient } from '@prisma/client'
import { hashPassword } from '../lib/auth'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seeding...')

  // Create default services
  const services = [
    { name: 'Oil Change', description: 'Complete oil and filter change service', category: 'Maintenance' },
    { name: 'Brake Inspection', description: 'Comprehensive brake system inspection', category: 'Inspection' },
    { name: 'Tire Rotation', description: 'Professional tire rotation service', category: 'Maintenance' },
    { name: 'Engine Diagnostic', description: 'Computer engine diagnostic scan', category: 'Diagnostic' },
    { name: 'Air Filter Replacement', description: 'Engine air filter replacement', category: 'Maintenance' },
    { name: 'Battery Test', description: 'Battery performance testing', category: 'Inspection' },
    { name: 'Transmission Service', description: 'Transmission fluid and filter service', category: 'Maintenance' },
    { name: 'AC Service', description: 'Air conditioning system service', category: 'Repair' },
    { name: 'Wheel Alignment', description: 'Precision wheel alignment service', category: 'Maintenance' },
    { name: 'Coolant Flush', description: 'Complete cooling system flush', category: 'Maintenance' },
    { name: 'Spark Plug Replacement', description: 'Spark plug replacement service', category: 'Maintenance' },
    { name: 'Exhaust Inspection', description: 'Exhaust system inspection', category: 'Inspection' },
    { name: 'Suspension Check', description: 'Suspension system inspection', category: 'Inspection' },
    { name: 'Windshield Wipers', description: 'Windshield wiper blade replacement', category: 'Maintenance' },
    { name: 'Headlight Restoration', description: 'Headlight lens restoration', category: 'Repair' }
  ]

  console.log('Creating services...')
  for (const service of services) {
    await prisma.service.upsert({
      where: { name: service.name },
      update: {},
      create: service
    })
  }

  // Create subscription plans
  const subscriptionPlans = [
    {
      name: 'Basic',
      description: 'Essential automotive services with basic coverage',
      price: 9.99,
      billingCycle: 'monthly',
      features: [
        'Basic maintenance reminders',
        'Service center directory access',
        'Basic customer support',
        '5% discount on services'
      ]
    },
    {
      name: 'Premium',
      description: 'Enhanced automotive services with premium benefits',
      price: 19.99,
      billingCycle: 'monthly',
      features: [
        'Advanced maintenance tracking',
        'Priority booking',
        'Premium customer support',
        '15% discount on services',
        'Emergency roadside assistance',
        'Vehicle history reports'
      ]
    },
    {
      name: 'Pro',
      description: 'Professional automotive services with maximum benefits',
      price: 39.99,
      billingCycle: 'monthly',
      features: [
        'Comprehensive maintenance management',
        'VIP booking priority',
        '24/7 dedicated support',
        '25% discount on services',
        'Premium roadside assistance',
        'Detailed vehicle analytics',
        'Concierge service scheduling',
        'Insurance claim assistance'
      ]
    },
    {
      name: 'Basic Annual',
      description: 'Essential automotive services - Annual plan',
      price: 99.99,
      billingCycle: 'yearly',
      features: [
        'Basic maintenance reminders',
        'Service center directory access',
        'Basic customer support',
        '10% discount on services',
        '2 months free compared to monthly'
      ]
    },
    {
      name: 'Premium Annual',
      description: 'Enhanced automotive services - Annual plan',
      price: 199.99,
      billingCycle: 'yearly',
      features: [
        'Advanced maintenance tracking',
        'Priority booking',
        'Premium customer support',
        '20% discount on services',
        'Emergency roadside assistance',
        'Vehicle history reports',
        '2 months free compared to monthly'
      ]
    }
  ]

  console.log('Creating subscription plans...')
  for (const plan of subscriptionPlans) {
    await prisma.subscriptionPlan.upsert({
      where: { name: plan.name },
      update: {},
      create: plan
    })
  }

  // Create admin user
  const adminPassword = await hashPassword('admin123')
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@automotive-platform.com' },
    update: {},
    create: {
      email: 'admin@automotive-platform.com',
      password: adminPassword,
      firstName: 'Admin',
      lastName: 'User',
      role: 'ADMIN',
      isVerified: true
    }
  })

  // Create sample car owner
  const ownerPassword = await hashPassword('owner123')
  const ownerUser = await prisma.user.upsert({
    where: { email: 'owner@example.com' },
    update: {},
    create: {
      email: 'owner@example.com',
      password: ownerPassword,
      firstName: 'John',
      lastName: 'Doe',
      role: 'OWNER',
      phone: '+1234567890',
      address: '123 Main St',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94102',
      isVerified: true
    }
  })

  // Create sample vehicle for owner
  await prisma.vehicle.upsert({
    where: { vin: 'SAMPLE123456789' },
    update: {},
    create: {
      userId: ownerUser.id,
      make: 'Toyota',
      model: 'Camry',
      year: 2020,
      color: 'Silver',
      licensePlate: 'ABC123',
      vin: 'SAMPLE123456789',
      mileage: 45000
    }
  })

  // Create sample service center
  const centerPassword = await hashPassword('center123')
  const centerUser = await prisma.user.upsert({
    where: { email: 'center@example.com' },
    update: {},
    create: {
      email: 'center@example.com',
      password: centerPassword,
      firstName: 'Mike',
      lastName: 'Wilson',
      role: 'SERVICE_CENTER',
      phone: '+1987654321',
      isVerified: true
    }
  })

  const serviceCenter = await prisma.serviceCenter.upsert({
    where: { userId: centerUser.id },
    update: {},
    create: {
      userId: centerUser.id,
      businessName: 'Premium Auto Service',
      description: 'Full-service automotive repair and maintenance facility',
      address: '456 Service Blvd',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94103',
      latitude: 37.7749,
      longitude: -122.4194,
      phone: '+1987654321',
      email: 'center@example.com',
      website: 'https://premiumautoservice.com',
      licenseNumber: 'ASE123456',
      isVerified: true,
      isActive: true,
      rating: 4.8,
      reviewCount: 25,
      mondayHours: '08:00-18:00',
      tuesdayHours: '08:00-18:00',
      wednesdayHours: '08:00-18:00',
      thursdayHours: '08:00-18:00',
      fridayHours: '08:00-18:00',
      saturdayHours: '09:00-17:00',
      sundayHours: 'closed'
    }
  })

  // Add services to the service center
  const allServices = await prisma.service.findMany()
  console.log('Adding services to service center...')
  
  for (const service of allServices.slice(0, 10)) { // Add first 10 services
    await prisma.serviceCenterService.upsert({
      where: {
        serviceCenterId_serviceId: {
          serviceCenterId: serviceCenter.id,
          serviceId: service.id
        }
      },
      update: {},
      create: {
        serviceCenterId: serviceCenter.id,
        serviceId: service.id,
        price: Math.floor(Math.random() * 200) + 50, // Random price between $50-$250
        estimatedTime: Math.floor(Math.random() * 120) + 30, // Random time between 30-150 minutes
        isAvailable: true,
        description: `Professional ${service.name.toLowerCase()} service`
      }
    })
  }

  // Create sample availability for the next 30 days
  console.log('Creating availability slots...')
  for (let i = 0; i < 30; i++) {
    const date = new Date()
    date.setDate(date.getDate() + i)
    
    // Skip Sundays (center is closed)
    if (date.getDay() === 0) continue

    const timeSlots = date.getDay() === 6 ? 
      ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'] : // Saturday
      ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'] // Weekdays

    await prisma.availability.upsert({
      where: {
        serviceCenterId_date: {
          serviceCenterId: serviceCenter.id,
          date: date
        }
      },
      update: {},
      create: {
        serviceCenterId: serviceCenter.id,
        date: date,
        timeSlots: timeSlots,
        isBlocked: false
      }
    })
  }

  console.log('✅ Database seeding completed successfully!')
  console.log(`
🎉 Sample accounts created:
- Admin: admin@automotive-platform.com / admin123
- Car Owner: owner@example.com / owner123  
- Service Center: center@example.com / center123

📊 Created:
- ${services.length} services
- ${subscriptionPlans.length} subscription plans
- 1 sample vehicle
- 1 service center with 10 services
- 30 days of availability slots
  `)
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
