import React, { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { motion } from 'framer-motion'
import { Camera, UploadCloud, X } from 'lucide-react'
import { SkeletonLoader } from '@/components/ui/SkeletonLoader'

interface ImageUploadProps {
  onImageSelect: (file: File) => void
  isUploading: boolean
}

export const ImageUpload: React.FC<ImageUploadProps> = ({ onImageSelect, isUploading }) => {
  const [preview, setPreview] = useState<string | null>(null)

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles && acceptedFiles.length > 0) {
      const file = acceptedFiles[0]
      setPreview(URL.createObjectURL(file))
      onImageSelect(file)
    }
  }, [onImageSelect])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    multiple: false,
  })

  const removeImage = () => {
    setPreview(null)
    // You might want to call a function passed via props to clear the file in the parent component
  }

  return (
    <div>
      <h2 className="font-bold text-xl mb-4">Step 1: Upload a Photo</h2>
      <div
        {...getRootProps()}
        className={`w-full h-64 rounded-2xl border-2 border-dashed flex items-center justify-center text-center cursor-pointer transition-all duration-300
          ${isDragActive ? 'border-primary-500 bg-primary-50' : 'border-gray-300 bg-gray-50'}`}
      >
        <input {...getInputProps()} />
        {isUploading ? (
          <div className="w-full h-full p-4">
            <SkeletonLoader className="w-full h-full" />
            <p className="mt-2 font-semibold text-text-secondary">Uploading...</p>
          </div>
        ) : preview ? (
          <div className="relative w-full h-full p-2">
            <img src={preview} alt="Preview" className="w-full h-full object-contain rounded-xl" />
            <button
              onClick={(e) => { e.stopPropagation(); removeImage(); }}
              className="absolute top-2 right-2 bg-white rounded-full p-1 shadow-md"
            >
              <X size={16} />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center text-text-secondary">
            <UploadCloud size={48} className="mb-4" />
            <p className="font-semibold">Drag & drop an image, or click to select</p>
            <p className="text-sm mt-2">PNG, JPG, WEBP up to 5MB</p>
          </div>
        )}
      </div>
    </div>
  )
}
