import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Camera, MapPin, ShieldCheck } from 'lucide-react'

const onboardingSteps = [
  {
    icon: '👋',
    title: 'Welcome to Civic Pulse!',
    description: 'The platform that empowers you to report civic issues and build better communities, together.',
  },
  {
    icon: <Camera size={48} className="text-primary-500" />,
    title: 'Photo-First Reporting',
    description: 'To report issues, we need access to your camera. This allows you to quickly capture and upload evidence.',
  },
  {
    icon: <MapPin size={48} className="text-secondary-500" />,
    title: 'Accurate Location',
    description: 'We need your location to tag issues accurately for local authorities. Your precise location is only used for reporting.',
  },
  {
    icon: <ShieldCheck size={48} className="text-success-500" />,
    title: "You're All Set!",
    description: 'Thank you for helping us make your community a better place. Start reporting now!',
  },
]

const OnboardingPage: React.FC = () => {
  const [step, setStep] = useState(0)
  const navigate = useNavigate()

  const handleNext = () => {
    if (step < onboardingSteps.length - 1) {
      setStep(step + 1)
    } else {
      navigate('/')
    }
  }

  const handleSkip = () => {
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-background flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center"
          >
            <div className="text-6xl mb-6">{onboardingSteps[step].icon}</div>
            <h1 className="text-3xl font-bold font-heading text-text-primary mb-4">
              {onboardingSteps[step].title}
            </h1>
            <p className="text-text-secondary text-lg mb-12">
              {onboardingSteps[step].description}
            </p>
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-center space-x-2 mb-12">
          {onboardingSteps.map((_, index) => (
            <div
              key={index}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                step === index ? 'bg-primary-500 scale-125' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>

        <div className="space-y-4">
          <Button onClick={handleNext} size="lg" className="w-full">
            {step === onboardingSteps.length - 1 ? "Let's Get Started" : 'Next'}
          </Button>
          {step < onboardingSteps.length - 1 && (
            <Button onClick={handleSkip} variant="ghost" className="w-full">
              Skip for now
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

export default OnboardingPage
