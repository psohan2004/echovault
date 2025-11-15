
import AWS from 'aws-sdk'
import { nanoid } from 'nanoid'
import { writeFile } from 'fs/promises'
import { join } from 'path'

// Check if AWS credentials are provided and not placeholder values
const hasAwsCredentials = process.env.AWS_ACCESS_KEY_ID && 
  process.env.AWS_SECRET_ACCESS_KEY && 
  process.env.AWS_ACCESS_KEY_ID !== "your-aws-access-key-id" &&
  process.env.AWS_SECRET_ACCESS_KEY !== "your-aws-secret-access-key" &&
  process.env.AWS_ACCESS_KEY_ID !== "ASIAWRCFZRKUYEDOXO7R" &&
  process.env.AWS_SECRET_ACCESS_KEY !== "zEzXwVhM/aqLdmmCmxIrX/Eh2SGz/l+spd0EI4sB"

// Configure AWS S3 only if credentials are provided
const s3 = hasAwsCredentials ? new AWS.S3({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION || 'us-east-1'
}) : null

const BUCKET_NAME = process.env.AWS_S3_BUCKET_NAME || 'digital-time-capsule'

export interface S3UploadResult {
  url: string
  key: string
  blurUrl?: string
}

export async function uploadFileToS3(
  file: Buffer,
  fileName: string,
  contentType: string
): Promise<S3UploadResult> {
  const fileId = nanoid()
  const fileExtension = fileName.split('.').pop()
  const filename = `${fileId}.${fileExtension}`

  // If AWS credentials are not provided, fallback to local storage
  if (!hasAwsCredentials || !s3) {
    return await uploadToLocalStorage(file, filename, contentType, fileId)
  }

  const key = `uploads/${filename}`

  const uploadParams = {
    Bucket: BUCKET_NAME,
    Key: key,
    Body: file,
    ContentType: contentType,
    ACL: 'public-read'
  }

  try {
    const result = await s3.upload(uploadParams).promise()
    
    // Generate blur preview for images
    let blurUrl = undefined
    if (contentType.startsWith('image/')) {
      blurUrl = await generateBlurPreview(file, contentType, fileId)
    }

    return {
      url: result.Location,
      key: result.Key,
      blurUrl
    }
  } catch (error) {
    console.error('Error uploading to S3:', error)
    throw new Error('Failed to upload file to S3')
  }
}

async function uploadToLocalStorage(
  file: Buffer,
  filename: string,
  contentType: string,
  fileId: string
): Promise<S3UploadResult> {
  try {
    // Save file to public/uploads directory
    const uploadsDir = join(process.cwd(), 'public', 'uploads')
    const filepath = join(uploadsDir, filename)

    // Create uploads directory if it doesn't exist
    try {
      await writeFile(filepath, file)
    } catch (error) {
      // If directory doesn't exist, create it
      const fs = require('fs')
      if (!fs.existsSync(uploadsDir)) {
        fs.mkdirSync(uploadsDir, { recursive: true })
      }
      await writeFile(filepath, file)
    }

    // Return file URL
    const fileUrl = `/uploads/${filename}`

    // Generate blur URL for images (simple implementation)
    let blurUrl = undefined
    if (contentType.startsWith('image/')) {
      blurUrl = fileUrl // In production, you'd generate a proper blurred version
    }

    return {
      url: fileUrl,
      key: filename,
      blurUrl
    }
  } catch (error) {
    console.error('Error uploading to local storage:', error)
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    console.error('Error details:', {
      name: error instanceof Error ? error.name : 'Unknown',
      message: errorMessage,
      stack: error instanceof Error ? error.stack : 'No stack trace'
    })
    throw new Error(`Failed to upload file to local storage: ${errorMessage}`)
  }
}

async function generateBlurPreview(
  originalFile: Buffer,
  contentType: string,
  fileId: string
): Promise<string> {
  try {
    // For now, we'll return the original URL with a blur parameter
    // In production, you'd want to use a service like Sharp to generate actual blur previews
    
    if (!hasAwsCredentials || !s3) {
      // Fallback for local storage - just return empty string for now
      // In production, you'd generate actual blur previews locally
      return ''
    }
    
    const blurKey = `blur/${fileId}.webp`
    
    // Simple implementation - in production, you'd resize and blur the image
    const blurParams = {
      Bucket: BUCKET_NAME,
      Key: blurKey,
      Body: originalFile,
      ContentType: 'image/webp',
      ACL: 'public-read'
    }

    const result = await s3.upload(blurParams).promise()
    return result.Location
  } catch (error) {
    console.error('Error generating blur preview:', error)
    return ''
  }
}

export async function deleteFileFromS3(key: string): Promise<void> {
  if (!hasAwsCredentials || !s3) {
    // For local storage, delete from uploads directory
    try {
      const fs = require('fs')
      const filepath = join(process.cwd(), 'public', 'uploads', key)
      if (fs.existsSync(filepath)) {
        fs.unlinkSync(filepath)
      }
    } catch (error) {
      console.error('Error deleting from local storage:', error)
      throw new Error('Failed to delete file from local storage')
    }
    return
  }

  const deleteParams = {
    Bucket: BUCKET_NAME,
    Key: key
  }

  try {
    await s3.deleteObject(deleteParams).promise()
  } catch (error) {
    console.error('Error deleting from S3:', error)
    throw new Error('Failed to delete file from S3')
  }
}

export function getSignedUrl(key: string, expiresIn: number = 3600): string {
  if (!hasAwsCredentials || !s3) {
    // For local storage, just return the public URL
    return `/uploads/${key}`
  }

  return s3.getSignedUrl('getObject', {
    Bucket: BUCKET_NAME,
    Key: key,
    Expires: expiresIn
  })
}
