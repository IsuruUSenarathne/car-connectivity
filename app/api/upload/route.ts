import { NextRequest, NextResponse } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import { existsSync } from 'fs'
import path from 'path'
import { db } from '@/lib/db'
import { withAuth } from '@/lib/middleware'

const UPLOAD_DIR = './uploads'
const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB

// CREATE upload directory if it doesn't exist
async function ensureUploadDir() {
  if (!existsSync(UPLOAD_DIR)) {
    await mkdir(UPLOAD_DIR, { recursive: true })
  }
}

const uploadHandler = withAuth(async (req) => {
  try {
    await ensureUploadDir()

    const formData = await req.formData()
    const file = formData.get('file') as File
    const entityType = formData.get('entityType') as string
    const entityId = formData.get('entityId') as string

    if (!file) {
      return NextResponse.json(
        { error: 'No file uploaded' },
        { status: 400 }
      )
    }

    if (!entityType || !entityId) {
      return NextResponse.json(
        { error: 'Entity type and ID are required' },
        { status: 400 }
      )
    }

    // Validate file size
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: 'File size exceeds 5MB limit' },
        { status: 400 }
      )
    }

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp']
    if (!allowedTypes.includes(file.type)) {
      return NextResponse.json(
        { error: 'Only JPEG, PNG, and WebP images are allowed' },
        { status: 400 }
      )
    }

    // Verify entity ownership/access
    let hasAccess = false

    switch (entityType) {
      case 'user':
        hasAccess = entityId === req.user!.userId
        break
      case 'vehicle':
        const vehicle = await db.vehicle.findFirst({
          where: { id: entityId, userId: req.user!.userId }
        })
        hasAccess = !!vehicle
        break
      case 'service_center':
        const serviceCenter = await db.serviceCenter.findFirst({
          where: { id: entityId, userId: req.user!.userId }
        })
        hasAccess = !!serviceCenter
        break
      case 'review':
        const review = await db.review.findFirst({
          where: { id: entityId, userId: req.user!.userId }
        })
        hasAccess = !!review
        break
      default:
        hasAccess = false
    }

    if (!hasAccess) {
      return NextResponse.json(
        { error: 'Access denied' },
        { status: 403 }
      )
    }

    // Generate unique filename
    const timestamp = Date.now()
    const extension = path.extname(file.name)
    const filename = `${entityType}_${entityId}_${timestamp}${extension}`
    const filePath = path.join(UPLOAD_DIR, filename)

    // Save file
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    await writeFile(filePath, buffer)

    // Save file record to database
    const fileRecord = await db.file.create({
      data: {
        filename,
        originalName: file.name,
        mimeType: file.type,
        size: file.size,
        path: filePath,
        entityType,
        entityId
      }
    })

    // Update entity with image URL based on entity type
    const publicUrl = `/uploads/${filename}`

    switch (entityType) {
      case 'user':
        await db.user.update({
          where: { id: entityId },
          data: { avatar: publicUrl }
        })
        break
      case 'vehicle':
        const existingVehicle = await db.vehicle.findUnique({
          where: { id: entityId }
        })
        if (existingVehicle) {
          await db.vehicle.update({
            where: { id: entityId },
            data: { 
              images: [...(existingVehicle.images || []), publicUrl]
            }
          })
        }
        break
      case 'service_center':
        const existingCenter = await db.serviceCenter.findUnique({
          where: { id: entityId }
        })
        if (existingCenter) {
          await db.serviceCenter.update({
            where: { id: entityId },
            data: { 
              images: [...(existingCenter.images || []), publicUrl]
            }
          })
        }
        break
      case 'review':
        const existingReview = await db.review.findUnique({
          where: { id: entityId }
        })
        if (existingReview) {
          await db.review.update({
            where: { id: entityId },
            data: { 
              images: [...(existingReview.images || []), publicUrl]
            }
          })
        }
        break
    }

    return NextResponse.json({
      file: {
        id: fileRecord.id,
        url: publicUrl,
        filename: fileRecord.filename,
        originalName: fileRecord.originalName,
        size: fileRecord.size
      }
    }, { status: 201 })

  } catch (error: any) {
    console.error('Upload error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
})

export const POST = uploadHandler
