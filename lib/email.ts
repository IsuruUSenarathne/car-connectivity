import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransporter({
  host: process.env.EMAIL_HOST,
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
})

export interface EmailOptions {
  to: string
  subject: string
  text?: string
  html?: string
}

export async function sendEmail(options: EmailOptions) {
  try {
    const result = await transporter.sendMail({
      from: process.env.EMAIL_FROM,
      ...options,
    })
    return { success: true, messageId: result.messageId }
  } catch (error) {
    console.error('Email sending failed:', error)
    return { success: false, error: error.message }
  }
}

export const emailTemplates = {
  welcomeUser: (firstName: string) => ({
    subject: 'Welcome to Automotive Platform!',
    html: `
      <h1>Welcome ${firstName}!</h1>
      <p>Thank you for joining our automotive service platform.</p>
      <p>You can now book appointments with service centers and manage your vehicles.</p>
    `,
  }),

  welcomeServiceCenter: (businessName: string) => ({
    subject: 'Welcome to Automotive Platform - Service Center',
    html: `
      <h1>Welcome ${businessName}!</h1>
      <p>Thank you for joining our platform as a service center.</p>
      <p>Please complete your profile setup to start receiving bookings.</p>
    `,
  }),

  bookingConfirmation: (
    firstName: string,
    businessName: string,
    date: string,
    time: string
  ) => ({
    subject: 'Booking Confirmation',
    html: `
      <h1>Booking Confirmed</h1>
      <p>Hi ${firstName},</p>
      <p>Your appointment with ${businessName} has been confirmed.</p>
      <p><strong>Date:</strong> ${date}</p>
      <p><strong>Time:</strong> ${time}</p>
    `,
  }),

  bookingReminder: (
    firstName: string,
    businessName: string,
    date: string,
    time: string
  ) => ({
    subject: 'Appointment Reminder',
    html: `
      <h1>Appointment Reminder</h1>
      <p>Hi ${firstName},</p>
      <p>This is a reminder for your appointment with ${businessName} tomorrow.</p>
      <p><strong>Date:</strong> ${date}</p>
      <p><strong>Time:</strong> ${time}</p>
    `,
  }),

  maintenanceReminder: (firstName: string, vehicleMake: string, vehicleModel: string) => ({
    subject: 'Maintenance Reminder',
    html: `
      <h1>Maintenance Reminder</h1>
      <p>Hi ${firstName},</p>
      <p>It's time for maintenance on your ${vehicleMake} ${vehicleModel}.</p>
      <p>Book an appointment today to keep your vehicle in top condition.</p>
    `,
  }),

  paymentSuccess: (firstName: string, amount: string) => ({
    subject: 'Payment Confirmation',
    html: `
      <h1>Payment Successful</h1>
      <p>Hi ${firstName},</p>
      <p>Your payment of $${amount} has been processed successfully.</p>
      <p>Thank you for your business!</p>
    `,
  }),

  resetPassword: (firstName: string, resetLink: string) => ({
    subject: 'Reset Your Password',
    html: `
      <h1>Reset Password</h1>
      <p>Hi ${firstName},</p>
      <p>You requested to reset your password. Click the link below:</p>
      <a href="${resetLink}">Reset Password</a>
      <p>This link will expire in 1 hour.</p>
    `,
  }),
}
