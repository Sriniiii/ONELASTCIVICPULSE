import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card } from '@/components/ui/Card'
import { Camera, MapPin, FileText, ArrowLeft, Send, Loader2 } from 'lucide-react'
import { ImageUpload } from '@/components/report/ImageUpload'
import { uploadIssueImage, classifyImage, createIssue } from '@/services/issueService'
import { useAuth } from '@/hooks/useAuth'
import toast from 'react-hot-toast'
import { Enums } from '@/types/database.types'

const steps = [
  { id: 'photo', title: 'Capture Photo', icon: <Camera /> },
  { id: 'details', title: 'Add Details', icon: <FileText /> },
  { id: 'location', title: 'Confirm Location', icon: <MapPin /> },
  { id: 'submit', title: 'Review & Submit', icon: <Send /> },
]

type IssueFormData = {
  title: string
  description: string
  category: Enums<'issue_category'> | ''
  priority: Enums<'issue_priority'> | ''
  location: { lat: number, lng: number, address: string }
  imageFile: File | null
  imageUrl: string
}

const ReportIssuePage: React.FC = () => {
  const [step, setStep] = useState(0)
  const [isProcessing, setIsProcessing] = useState(false)
  const [formData, setFormData] = useState<IssueFormData>({
    title: '',
    description: '',
    category: '',
    priority: '',
    location: { lat: 28.4595, lng: 77.0266, address: 'Gurugram, Haryana, India' },
    imageFile: null,
    imageUrl: '',
  })
  const { user } = useAuth()
  const navigate = useNavigate()

  const handleImageSelect = async (file: File) => {
    if (!user) {
      toast.error('You must be logged in to upload an image.')
      return
    }
    setFormData(prev => ({ ...prev, imageFile: file }))
    setIsProcessing(true)
    const { data: uploadData, error: uploadError } = await uploadIssueImage(file, user.id)
    if (uploadError || !uploadData) {
      setIsProcessing(false)
      return
    }
    setFormData(prev => ({ ...prev, imageUrl: uploadData.publicUrl }))

    toast.promise(
      classifyImage(uploadData.publicUrl).then(({ data: classifyData, error: classifyError }) => {
        if (classifyError || !classifyData) {
          throw new Error('AI classification failed.')
        }
        if (classifyData.category && isValidCategory(classifyData.category)) {
          setFormData(prev => ({ ...prev, category: classifyData.category }))
          toast.success(`AI suggested category: ${classifyData.category}`)
        }
      }),
      {
        loading: 'Analyzing image with AI...',
        success: 'AI analysis complete!',
        error: 'Could not analyze image.',
      }
    ).finally(() => {
      setIsProcessing(false)
      handleNext()
    })
  }

  const handleFormChange = (field: keyof IssueFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleNext = () => setStep(s => Math.min(s + 1, steps.length - 1))
  const handleBack = () => setStep(s => Math.max(s - 1, 0))

  const handleSubmit = async () => {
    if (!user) {
      toast.error('You must be logged in to report an issue.')
      return
    }
    if (!formData.title || !formData.category || !formData.priority || !formData.imageUrl) {
      toast.error('Please fill all required fields.')
      return
    }

    setIsProcessing(true)
    const { error } = await createIssue({
      title: formData.title,
      description: formData.description,
      category: formData.category,
      priority: formData.priority,
      image_urls: [formData.imageUrl],
      reporter_id: user.id,
      // location will be a PostGIS point. For now, sending as JSON.
      location: `POINT(${formData.location.lng} ${formData.location.lat})` as any,
    })
    setIsProcessing(false)

    if (!error) {
      navigate('/issues')
    }
  }

  const isValidCategory = (value: string): value is Enums<'issue_category'> => {
    return ['Pothole', 'Garbage', 'Streetlight', 'Water Supply', 'Other'].includes(value)
  }

  return (
    <div className="page-padding">
      <h1 className="text-3xl font-bold font-heading text-text-primary mb-2">Report a New Issue</h1>
      <p className="text-text-secondary mb-6">Follow the steps to submit your report.</p>
      
      <div className="flex items-center mb-8">
        {steps.map((s, index) => (
          <React.Fragment key={s.id}>
            <div className="flex flex-col items-center w-24">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${step >= index ? 'bg-primary-500 border-primary-600 text-white' : 'bg-gray-200 border-gray-300'}`}>
                {isProcessing && step === index ? <Loader2 className="animate-spin" /> : s.icon}
              </div>
              <p className={`mt-2 text-xs font-bold text-center ${step >= index ? 'text-primary-700' : 'text-text-secondary'}`}>{s.title}</p>
            </div>
            {index < steps.length - 1 && (
              <div className={`flex-1 h-1 mx-2 transition-all ${step > index ? 'bg-primary-500' : 'bg-gray-200'}`} />
            )}
          </React.Fragment>
        ))}
      </div>

      <Card className="p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            {step === 0 && <ImageUpload onImageSelect={handleImageSelect} isUploading={isProcessing} />}
            {step === 1 && <DetailsStep formData={formData} onChange={handleFormChange} />}
            {step === 2 && <LocationStep formData={formData} onChange={handleFormChange} />}
            {step === 3 && <SubmitStep formData={formData} />}
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-between mt-8">
          <Button variant="outline" onClick={handleBack} disabled={step === 0 || isProcessing}>
            <ArrowLeft size={16} className="mr-2" /> Back
          </Button>
          {step === steps.length - 1 ? (
            <Button onClick={handleSubmit} isLoading={isProcessing}>
              Submit Report
            </Button>
          ) : (
            <Button onClick={handleNext} disabled={isProcessing || (step === 0 && !formData.imageUrl)}>
              Next
            </Button>
          )}
        </div>
      </Card>
    </div>
  )
}

const DetailsStep: React.FC<{formData: IssueFormData, onChange: (f: keyof IssueFormData, v: any) => void}> = ({ formData, onChange }) => {
  const categories: Enums<'issue_category'>[] = ['Pothole', 'Garbage', 'Streetlight', 'Water Supply', 'Other']
  const priorities: Enums<'issue_priority'>[] = ['Low', 'Medium', 'High']
  return (
    <div>
      <h2 className="font-bold text-xl mb-4">Step 2: Add Details</h2>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">Category</label>
          <div className="flex flex-wrap gap-2">
            {categories.map(c => (
              <Button key={c} variant={formData.category === c ? 'primary' : 'ghost'} onClick={() => onChange('category', c)}>{c}</Button>
            ))}
          </div>
        </div>
        <Input label="Title" placeholder="e.g., Large pothole causing traffic" value={formData.title} onChange={e => onChange('title', e.target.value)} required />
        <Input as="textarea" label="Description" placeholder="Provide more details..." className="h-24" value={formData.description} onChange={e => onChange('description', e.target.value)} />
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">Priority</label>
          <div className="flex flex-wrap gap-2">
            {priorities.map(p => (
              <Button key={p} variant={formData.priority === p ? 'primary' : 'ghost'} onClick={() => onChange('priority', p)}>{p}</Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

const LocationStep: React.FC<{formData: IssueFormData, onChange: (f: keyof IssueFormData, v: any) => void}> = ({ formData, onChange }) => (
  <div>
    <h2 className="font-bold text-xl mb-4">Step 3: Confirm Location</h2>
    <div className="w-full h-64 bg-gray-100 rounded-2xl border-2 border-gray-300 flex items-center justify-center">
      <p>Map placeholder to adjust location</p>
    </div>
    <Input className="mt-4" value={formData.location.address} onChange={e => onChange('location', {...formData.location, address: e.target.value})} />
  </div>
)

const SubmitStep: React.FC<{formData: IssueFormData}> = ({ formData }) => (
  <div>
    <h2 className="font-bold text-xl mb-4">Step 4: Review & Submit</h2>
    <div className="space-y-4">
      <img src={formData.imageUrl} alt="Issue" className="rounded-xl max-h-48" />
      <p><strong>Title:</strong> {formData.title}</p>
      <p><strong>Category:</strong> {formData.category}</p>
      <p><strong>Priority:</strong> {formData.priority}</p>
      <p><strong>Location:</strong> {formData.location.address}</p>
      <p><strong>Description:</strong> {formData.description}</p>
    </div>
  </div>
)

export default ReportIssuePage
