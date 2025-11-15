
'use client'

import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { 
  Upload, 
  X, 
  File, 
  Image, 
  Video, 
  Music, 
  FileText,
  Loader2,
  CheckCircle,
  AlertCircle
} from 'lucide-react'
import { validateFileType, getFileTypeFromMimeType } from '@/lib/utils'

interface FileUploadProps {
  onFilesUploaded: (files: any[]) => void
  uploadedFiles: any[]
}

export function FileUpload({ onFilesUploaded, uploadedFiles }: FileUploadProps) {
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [error, setError] = useState('')

  const uploadFile = async (file: File) => {
    const formData = new FormData()
    formData.append('file', file)

    const response = await fetch('/api/upload', {
      method: 'POST',
      body: formData
    })

    if (!response.ok) {
      const data = await response.json()
      throw new Error(data.error || 'Upload failed')
    }

    return response.json()
  }

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    setUploading(true)
    setError('')
    setUploadProgress(0)

    try {
      const validFiles = acceptedFiles.filter(file => {
        if (!validateFileType(file)) {
          setError(`File type ${file.type} not supported`)
          return false
        }
        return true
      })

      if (validFiles.length === 0) {
        setUploading(false)
        return
      }

      const newFiles = []
      
      for (let i = 0; i < validFiles.length; i++) {
        const file = validFiles[i]
        
        try {
          const uploadResult = await uploadFile(file)
          newFiles.push({
            ...uploadResult,
            originalFile: file
          })
          
          setUploadProgress(((i + 1) / validFiles.length) * 100)
        } catch (err: any) {
          setError(`Failed to upload ${file.name}: ${err.message}`)
          break
        }
      }

      if (newFiles.length > 0) {
        onFilesUploaded([...uploadedFiles, ...newFiles])
      }
    } catch (err: any) {
      setError(err.message || 'Upload failed')
    } finally {
      setUploading(false)
      setUploadProgress(0)
    }
  }, [uploadedFiles, onFilesUploaded])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.webp'],
      'video/*': ['.mp4', '.mov', '.avi'],
      'audio/*': ['.mp3', '.wav', '.m4a'],
      'text/plain': ['.txt'],
      'application/pdf': ['.pdf']
    },
    maxSize: 10 * 1024 * 1024, // 10MB
    disabled: uploading
  })

  const removeFile = (index: number) => {
    const newFiles = uploadedFiles.filter((_, i) => i !== index)
    onFilesUploaded(newFiles)
  }

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'IMAGE':
        return <Image className="h-5 w-5 text-blue-500" />
      case 'VIDEO':
        return <Video className="h-5 w-5 text-green-500" />
      case 'AUDIO':
        return <Music className="h-5 w-5 text-purple-500" />
      case 'TEXT':
        return <FileText className="h-5 w-5 text-orange-500" />
      case 'DOCUMENT':
        return <File className="h-5 w-5 text-red-500" />
      default:
        return <File className="h-5 w-5 text-gray-500" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Upload Area */}
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all duration-200 ${
          isDragActive
            ? 'border-primary bg-primary/10'
            : 'border-border hover:border-primary/50 hover:bg-muted/50'
        } ${uploading ? 'pointer-events-none opacity-50' : ''}`}
      >
        <input {...getInputProps()} />
        
        {uploading ? (
          <div className="space-y-4">
            <Loader2 className="h-12 w-12 text-primary mx-auto animate-spin" />
            <div>
              <p className="text-lg font-semibold">Uploading files...</p>
              <Progress value={uploadProgress} className="w-full max-w-xs mx-auto mt-2" />
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <Upload className="h-12 w-12 text-muted-foreground mx-auto" />
            <div>
              <p className="text-lg font-semibold">
                {isDragActive ? 'Drop files here' : 'Drag & drop files here'}
              </p>
              <p className="text-muted-foreground">
                or click to select files
              </p>
            </div>
            <div className="text-xs text-muted-foreground">
              Supported: Images, Videos, Audio, Text, PDF (Max 10MB each)
            </div>
          </div>
        )}
      </div>

      {/* Error Display */}
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Uploaded Files */}
      {uploadedFiles.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Uploaded Files</h3>
            <div className="text-sm text-muted-foreground">
              {uploadedFiles.length} file{uploadedFiles.length !== 1 ? 's' : ''}
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {uploadedFiles.map((file, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center space-x-3 p-4 bg-card border rounded-lg"
              >
                <div className="flex-shrink-0">
                  {getFileIcon(file.type)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{file.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {file.type} • {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
                
                <div className="flex items-center space-x-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeFile(index)}
                    className="h-8 w-8"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
