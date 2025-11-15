
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Switch } from '@/components/ui/switch'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { 
  ArrowLeft, 
  ArrowRight, 
  Upload, 
  Calendar,
  Settings,
  Eye,
  Send,
  Clock,
  X,
  Plus,
  FileText,
  Image,
  Video,
  Music,
  FileIcon,
  CheckCircle,
  Loader2
} from 'lucide-react'
import { ThemeSelector } from '@/components/theme-selector'
import { FileUpload } from '@/components/file-upload'
import { CapsuleTheme, CapsuleFormData } from '@/lib/types'
import { themeConfigs } from '@/lib/theme-config'

const steps = [
  { id: 1, title: 'Theme & Info', description: 'Choose theme and basic details' },
  { id: 2, title: 'Upload Media', description: 'Add photos, videos, and files' },
  { id: 3, title: 'Add Messages', description: 'Write personal notes' },
  { id: 4, title: 'Schedule', description: 'Set unlock date and time' },
  { id: 5, title: 'Settings', description: 'Configure privacy and sharing' },
  { id: 6, title: 'Review', description: 'Confirm and create' }
]

export function CreateCapsuleClient() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [uploadedFiles, setUploadedFiles] = useState<any[]>([])
  const [textNotes, setTextNotes] = useState<string[]>([''])
  
  const [formData, setFormData] = useState<CapsuleFormData>({
    title: '',
    description: '',
    theme: CapsuleTheme.PERSONAL_GROWTH,
    unlockDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year from now
    isPublic: false,
    files: [],
    textNotes: ['']
  })

  const updateFormData = (updates: Partial<CapsuleFormData>) => {
    setFormData(prev => ({ ...prev, ...updates }))
  }

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleFileUpload = (files: any[]) => {
    setUploadedFiles(files)
    updateFormData({ files })
  }

  const addTextNote = () => {
    const newNotes = [...textNotes, '']
    setTextNotes(newNotes)
    updateFormData({ textNotes: newNotes })
  }

  const updateTextNote = (index: number, value: string) => {
    const newNotes = [...textNotes]
    newNotes[index] = value
    setTextNotes(newNotes)
    updateFormData({ textNotes: newNotes })
  }

  const removeTextNote = (index: number) => {
    if (textNotes.length > 1) {
      const newNotes = textNotes.filter((_, i) => i !== index)
      setTextNotes(newNotes)
      updateFormData({ textNotes: newNotes })
    }
  }

  const handleSubmit = async () => {
    setLoading(true)
    setError('')

    try {
      // Prepare media data
      const mediaData = [
        ...uploadedFiles.map(file => ({
          type: file.type,
          url: file.url,
          blurUrl: file.blurUrl,
          title: file.name,
          description: ''
        })),
        ...textNotes.filter(note => note.trim()).map(note => ({
          type: 'TEXT',
          url: '',
          blurUrl: null,
          title: 'Personal Note',
          description: note.trim()
        }))
      ]

      const response = await fetch('/api/capsules', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
          theme: formData.theme,
          unlockDate: formData.unlockDate,
          isPublic: formData.isPublic,
          media: mediaData
        })
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Failed to create capsule')
      }

      const { capsule } = await response.json()
      router.push(`/capsule/${capsule.id}`)
    } catch (err: any) {
      setError(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.title.trim().length > 0
      case 2:
        return true // Optional step
      case 3:
        return true // Optional step
      case 4:
        return formData.unlockDate > new Date()
      case 5:
        return true // Optional step
      case 6:
        return true
      default:
        return false
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-3xl font-bold mb-2">Create Time Capsule</h1>
              <p className="text-muted-foreground">
                Preserve your memories for the future
              </p>
            </motion.div>
          </div>

          {/* Progress */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <span className="text-sm text-muted-foreground">
                Step {currentStep} of {steps.length}
              </span>
              <span className="text-sm font-medium">
                {Math.round((currentStep / steps.length) * 100)}% Complete
              </span>
            </div>
            <Progress value={(currentStep / steps.length) * 100} className="h-2" />
            
            {/* Step indicators */}
            <div className="flex justify-between mt-4">
              {steps.map((step) => (
                <div
                  key={step.id}
                  className={`text-center flex-1 ${
                    step.id === currentStep ? 'text-primary' : 
                    step.id < currentStep ? 'text-green-500' : 'text-muted-foreground'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full mx-auto mb-2 flex items-center justify-center text-sm font-medium ${
                    step.id === currentStep ? 'bg-primary text-primary-foreground' :
                    step.id < currentStep ? 'bg-green-500 text-white' : 'bg-muted'
                  }`}>
                    {step.id < currentStep ? <CheckCircle className="h-4 w-4" /> : step.id}
                  </div>
                  <div className="text-xs font-medium">{step.title}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Step Content */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <span>{steps[currentStep - 1].title}</span>
                <Badge variant="outline">{currentStep}/{steps.length}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Step 1: Theme & Info */}
                  {currentStep === 1 && (
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <Label htmlFor="title">Capsule Title *</Label>
                        <Input
                          id="title"
                          placeholder="Give your time capsule a meaningful title"
                          value={formData.title}
                          onChange={(e) => updateFormData({ title: e.target.value })}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea
                          id="description"
                          placeholder="Describe what this capsule represents..."
                          value={formData.description}
                          onChange={(e) => updateFormData({ description: e.target.value })}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Choose Theme</Label>
                        <ThemeSelector
                          selectedTheme={formData.theme}
                          onThemeChange={(theme) => updateFormData({ theme })}
                        />
                      </div>
                    </div>
                  )}

                  {/* Step 2: Upload Media */}
                  {currentStep === 2 && (
                    <div className="space-y-6">
                      <div className="text-center">
                        <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <h3 className="text-lg font-semibold mb-2">Upload Your Media</h3>
                        <p className="text-muted-foreground">
                          Add photos, videos, audio files, or documents to your capsule
                        </p>
                      </div>
                      
                      <FileUpload
                        onFilesUploaded={handleFileUpload}
                        uploadedFiles={uploadedFiles}
                      />
                      
                      {uploadedFiles.length > 0 && (
                        <div className="mt-6">
                          <h4 className="font-semibold mb-3">Uploaded Files ({uploadedFiles.length})</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {uploadedFiles.map((file, index) => (
                              <div key={index} className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
                                <div className="flex-shrink-0">
                                  {file.type === 'IMAGE' && <Image className="h-8 w-8 text-blue-500" />}
                                  {file.type === 'VIDEO' && <Video className="h-8 w-8 text-green-500" />}
                                  {file.type === 'AUDIO' && <Music className="h-8 w-8 text-purple-500" />}
                                  {file.type === 'TEXT' && <FileText className="h-8 w-8 text-orange-500" />}
                                  {file.type === 'DOCUMENT' && <FileIcon className="h-8 w-8 text-red-500" />}
                                </div>
                                <div className="flex-1">
                                  <p className="text-sm font-medium">{file.name}</p>
                                  <p className="text-xs text-muted-foreground">
                                    {(file.size / 1024 / 1024).toFixed(2)} MB
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Step 3: Add Messages */}
                  {currentStep === 3 && (
                    <div className="space-y-6">
                      <div className="text-center">
                        <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <h3 className="text-lg font-semibold mb-2">Personal Messages</h3>
                        <p className="text-muted-foreground">
                          Write notes to your future self or loved ones
                        </p>
                      </div>
                      
                      <div className="space-y-4">
                        {textNotes.map((note, index) => (
                          <div key={index} className="relative">
                            <div className="flex items-start space-x-2">
                              <div className="flex-1">
                                <Label htmlFor={`note-${index}`}>
                                  Message {index + 1}
                                </Label>
                                <Textarea
                                  id={`note-${index}`}
                                  placeholder="Write your message here..."
                                  value={note}
                                  onChange={(e) => updateTextNote(index, e.target.value)}
                                  className="min-h-24"
                                />
                              </div>
                              {textNotes.length > 1 && (
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => removeTextNote(index)}
                                  className="mt-6"
                                >
                                  <X className="h-4 w-4" />
                                </Button>
                              )}
                            </div>
                          </div>
                        ))}
                        
                        <Button
                          variant="outline"
                          onClick={addTextNote}
                          className="w-full"
                        >
                          <Plus className="h-4 w-4 mr-2" />
                          Add Another Message
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Step 4: Schedule */}
                  {currentStep === 4 && (
                    <div className="space-y-6">
                      <div className="text-center">
                        <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <h3 className="text-lg font-semibold mb-2">Set Unlock Date</h3>
                        <p className="text-muted-foreground">
                          Choose when your time capsule will be unlocked
                        </p>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="unlockDate">Unlock Date & Time</Label>
                          <Input
                            id="unlockDate"
                            type="datetime-local"
                            value={new Date(formData.unlockDate.getTime() - formData.unlockDate.getTimezoneOffset() * 60000).toISOString().slice(0, 16)}
                            onChange={(e) => {
                              // Create date from local input and store as intended local time
                              const localDateTime = new Date(e.target.value)
                              updateFormData({ unlockDate: localDateTime })
                            }}
                            min={new Date(new Date().getTime() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16)}
                          />
                        </div>
                        
                        <div className="bg-muted p-4 rounded-lg">
                          <div className="flex items-center space-x-2 mb-2">
                            <Clock className="h-5 w-5 text-primary" />
                            <span className="font-medium">Preview Information</span>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            Your capsule will show a blurred preview 5 days before the unlock date.
                            This builds anticipation while keeping the content secret.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 5: Settings */}
                  {currentStep === 5 && (
                    <div className="space-y-6">
                      <div className="text-center">
                        <Settings className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <h3 className="text-lg font-semibold mb-2">Privacy & Sharing</h3>
                        <p className="text-muted-foreground">
                          Configure who can access your time capsule
                        </p>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="space-y-1">
                            <div className="font-medium">Public Access</div>
                            <div className="text-sm text-muted-foreground">
                              Allow anyone with the access code to view this capsule
                            </div>
                          </div>
                          <Switch
                            checked={formData.isPublic}
                            onCheckedChange={(checked) => updateFormData({ isPublic: checked })}
                          />
                        </div>
                        
                        <div className="bg-muted p-4 rounded-lg">
                          <div className="flex items-center space-x-2 mb-2">
                            <Eye className="h-5 w-5 text-primary" />
                            <span className="font-medium">Access Information</span>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {formData.isPublic ? (
                              'Your capsule will be accessible to anyone with the unique access code. Perfect for sharing with friends and family.'
                            ) : (
                              'Your capsule will be private and only accessible to you when logged in.'
                            )}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 6: Review */}
                  {currentStep === 6 && (
                    <div className="space-y-6">
                      <div className="text-center">
                        <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold mb-2">Review Your Capsule</h3>
                        <p className="text-muted-foreground">
                          Confirm your settings before creating
                        </p>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="p-4 bg-muted rounded-lg">
                            <h4 className="font-semibold mb-2">Basic Info</h4>
                            <div className="space-y-1 text-sm">
                              <div><strong>Title:</strong> {formData.title}</div>
                              <div><strong>Theme:</strong> {themeConfigs[formData.theme].name}</div>
                              <div><strong>Unlock Date:</strong> {formData.unlockDate.toLocaleDateString()}</div>
                            </div>
                          </div>
                          
                          <div className="p-4 bg-muted rounded-lg">
                            <h4 className="font-semibold mb-2">Content</h4>
                            <div className="space-y-1 text-sm">
                              <div><strong>Files:</strong> {uploadedFiles.length} uploaded</div>
                              <div><strong>Messages:</strong> {textNotes.filter(note => note.trim()).length} notes</div>
                              <div><strong>Access:</strong> {formData.isPublic ? 'Public' : 'Private'}</div>
                            </div>
                          </div>
                        </div>
                        
                        {formData.description && (
                          <div className="p-4 bg-muted rounded-lg">
                            <h4 className="font-semibold mb-2">Description</h4>
                            <p className="text-sm">{formData.description}</p>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </CardContent>
          </Card>

          {/* Error Display */}
          {error && (
            <Alert variant="destructive" className="mb-6">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Navigation */}
          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 1}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Previous
            </Button>
            
            {currentStep < steps.length ? (
              <Button
                onClick={nextStep}
                disabled={!canProceed()}
              >
                Next
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={loading || !canProceed()}
                className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4 mr-2" />
                    Create Capsule
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
